import { describe, expect, it } from 'vitest';
import {
  createRepresentationLayoutPublisher,
  createRepresentationLayoutView,
} from '@/engines/notation/scoreGeometry';
import { sparseNotationLayout, syncLayoutInput } from './fixtures/notationTablatureSync';

describe('representation layout ownership', () => {
  it('rejects another mount, track, preparation request, or representation at the same revision', () => {
    const publisher = createRepresentationLayoutPublisher();
    const identity = publisher.begin(syncLayoutInput);
    const remount = createRepresentationLayoutPublisher().begin(syncLayoutInput);
    expect(remount.revision).toBe(identity.revision);
    for (const stale of [
      remount,
      { ...identity, trackId: 'other' },
      {
        ...identity,
        preparationRequestId: 7,
      },
      { ...identity, representation: 'tablature' as const },
    ]) {
      expect(publisher.publish(sparseNotationLayout(stale))).toBe(false);
    }
    const valid = sparseNotationLayout(identity);
    expect(publisher.publish(valid)).toBe(true);
    expect(publisher.read()).toBe(valid);
    publisher.invalidate();
    expect(publisher.read()).toBeUndefined();
    expect(publisher.publish(valid)).toBe(false);
  });

  it('invalidates pending work on replacement and requires matching snapshot revision', () => {
    const publisher = createRepresentationLayoutPublisher();
    const first = publisher.begin(syncLayoutInput);
    const second = publisher.begin(syncLayoutInput);
    expect(publisher.publish(sparseNotationLayout(first))).toBe(false);
    expect(publisher.publish({ ...sparseNotationLayout(second), version: first.revision })).toBe(
      false,
    );
    expect(publisher.publish(sparseNotationLayout(second))).toBe(true);
  });

  it('validates local timing and hit metadata independently', () => {
    const identity = createRepresentationLayoutPublisher().begin(syncLayoutInput);
    const layout = sparseNotationLayout(identity);
    const invalidTime = {
      ...layout,
      measures: [{ ...layout.measures[0]!, sourceAnchors: [] }, layout.measures[1]!],
    };
    const view = createRepresentationLayoutView(invalidTime, identity)!;
    expect(view.locate(1)).toBeNull();
    expect(view.locate(9)?.measureIndex).toBe(7);
    expect(view.interactionTargets).toHaveLength(1);
    const badHit = { ...layout.interactionTargets[0]!, sourceIds: ['upper', 'upper'] };
    const timingOnly = createRepresentationLayoutView(
      { ...layout, interactionTargets: [badHit] },
      identity,
    )!;
    expect(timingOnly.locate(1)?.measureIndex).toBe(2);
    expect(timingOnly.interactionTargets).toEqual([]);
    expect(createRepresentationLayoutView(layout, { ...identity, revision: 9 })).toBeNull();
  });
});
