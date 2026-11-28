import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { prepareScoreResult } from '@/core/notation/score';
import { INSTRUMENT_TUNINGS } from '@/core/notation/tunings';
import { notationEngine } from '@/engines/notation/NotationEngine';
import { tablatureEngine } from '@/engines/notation/TablatureEngine';
import {
  createRepresentationLayoutPublisher,
  createRepresentationLayoutView,
  createScoreCursorMap,
} from '@/engines/notation/scoreGeometry';
import { syncFixtureCases, syncLayoutInput } from './fixtures/notationTablatureSync';

const { notes, lengthBeats, meter } = syncFixtureCases.G;

describe('renderer timing layouts', () => {
  beforeEach(() => {
    const warn = console.warn;
    vi.spyOn(console, 'warn').mockImplementation((...args) => {
      if (args[0] !== 'Element: No context for txtCanvas. Returning empty text metrics.')
        warn(...args);
    });
  });
  afterEach(() => vi.restoreAllMocks());

  function layouts() {
    const score = prepareScoreResult(notes, lengthBeats, meter);
    const standard = createRepresentationLayoutPublisher().begin(syncLayoutInput);
    const tab = createRepresentationLayoutPublisher().begin({
      ...syncLayoutInput,
      representation: 'tablature',
    });
    const options = { score, timeSignature: meter };
    return {
      standard,
      tab,
      score,
      staffLayout: notationEngine.layoutStandard(options, undefined, standard).timingLayout!,
      tabLayout: tablatureEngine.layoutTablature(
        { ...options, notes, tuning: Object.values(INSTRUMENT_TUNINGS)[0]! },
        undefined,
        tab,
      ).timingLayout!,
      piano: notationEngine.layoutPiano({ ...options, availableWidth: 350 }, 1).snapshot,
    };
  }

  it('maps exact, approximate, empty and GhostNote intervals from the same score', () => {
    const { standard, tab, score, staffLayout, tabLayout, piano } = layouts();
    const staff = createRepresentationLayoutView(staffLayout, standard)!;
    const fret = createRepresentationLayoutView(tabLayout, tab)!;
    const grand = createScoreCursorMap(piano);
    expect(score.diagnostics.some((d) => d.code === 'timing-approximation')).toBe(true);
    for (const beat of [0, 1, 2.1, 3, 4.25, 9, 12, 13.5]) {
      for (const position of [staff.locate(beat), fret.locate(beat), grand(beat)]) {
        expect(position?.sourceBeat).toBe(beat);
      }
    }
    expect(tabLayout.measures[1]?.anchors.length).toBeGreaterThanOrEqual(3);
    expect(staff.locate(9)?.systemIndex).not.toBe(grand(9)?.systemIndex);
    expect(staffLayout.measures[0]).not.toBe(tabLayout.measures[0]);
    expect(staffLayout.identity.owner).not.toBe(tabLayout.identity.owner);
    expect(staff.locate(14)?.sourceBeat).toBe(13.5);
    expect(fret.locate(14)?.sourceBeat).toBe(13.5);
  });

  it('handles independent ownership, missing geometry, and monotone current intervals', () => {
    const { standard, tab, staffLayout, tabLayout } = layouts();
    expect(createRepresentationLayoutView(staffLayout, tab)).toBeNull();
    const sparse = { ...tabLayout, measures: tabLayout.measures.filter((m) => m.index !== 1) };
    const view = createRepresentationLayoutView(sparse, tab)!;
    expect(view.locate(5)).toBeNull();
    expect(view.locate(9)?.measureIndex).toBe(2);
    const xs = Array.from({ length: 32 }, (_, i) => view.locate(i / 8)?.x);
    expect(xs.every((x) => x !== undefined)).toBe(true);
    expect(xs).toEqual([...xs].sort((a, b) => a! - b!));
    expect(createRepresentationLayoutView(staffLayout, { ...standard, revision: 8 })).toBeNull();
  });
});
