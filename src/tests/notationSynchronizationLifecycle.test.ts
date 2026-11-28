import { expect, it } from 'vitest';
import {
  createRepresentationLayoutPublisher,
  createRepresentationLayoutView,
} from '@/engines/notation/scoreGeometry';
import { createScorePreparationSession } from '@/features/notation/scorePreparationSession';
import {
  notationSyncNotes,
  sparseNotationLayout,
  syncLayoutInput,
} from './fixtures/notationTablatureSync';

it('binds independent renderer mounts to one preparation and discards canceled source work', () => {
  const scheduled = new Map<number, () => void>();
  let ticket = 0;
  const session = createScorePreparationSession({
    schedule: (work) => {
      scheduled.set(++ticket, work);
      return ticket;
    },
    cancel: (id) => {
      scheduled.delete(id);
    },
  });
  const input = {
    trackId: syncLayoutInput.trackId,
    notes: notationSyncNotes(),
    timeSignature: [4, 4] as const,
    lengthBeats: 13.5,
  };
  const first = session.request(input);
  const oldWork = scheduled.get(ticket)!;
  const staff = createRepresentationLayoutPublisher();
  const firstOwner = staff.begin({ ...syncLayoutInput, preparationRequestId: first });
  const next = session.request({ ...input, lengthBeats: 16 });
  const latest = staff.begin({ ...syncLayoutInput, preparationRequestId: next });
  const remount = createRepresentationLayoutPublisher();
  const remounted = remount.begin({ ...syncLayoutInput, preparationRequestId: next });

  oldWork();
  expect(scheduled.size).toBe(1);
  expect(session.isCurrent(first)).toBe(false);
  expect(session.getSnapshot()).toMatchObject({ status: 'preparing', requestId: next });
  expect(staff.publish(sparseNotationLayout(firstOwner))).toBe(false);
  expect(staff.publish(sparseNotationLayout(remounted))).toBe(false);
  expect(staff.publish(sparseNotationLayout(latest))).toBe(true);
  expect(remount.publish(sparseNotationLayout(remounted))).toBe(true);
  const view = createRepresentationLayoutView(staff.read()!, latest)!;
  expect(view.locate(6)).toBeNull();
  expect(view.interactionTargets[0]?.sourceIds).toEqual(['upper', 'lower']);
});
