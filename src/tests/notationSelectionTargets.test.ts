import { expect, it } from 'vitest';
import { memberTargets, sourceHits, isSelectionKey } from '@/engines/notation/selectionTargets';
import { createRepresentationLayoutPublisher } from '@/engines/notation/scoreGeometry';
import { syncLayoutInput, notationSyncNotes } from './fixtures/notationTablatureSync';

const identity = createRepresentationLayoutPublisher().begin(syncLayoutInput);
const members = notationSyncNotes();
const box = (x: number) => ({ getX: () => x, getY: () => 4, getW: () => 12, getH: () => 8 });

it('uses member index for coincident unisons and returns a stable choice without collapsing identities', () => {
  const [upper, lower, unison] = members;
  const ids = [unison!.id, upper!.id, lower!.id];
  const targets = memberTargets(identity, 0, 0, 'chord', 0, ids, [box(20), box(1), box(20)]);
  expect(targets.map(t => t.sourceIds[0])).toEqual(ids);
  expect(sourceHits(targets, 24, 8)).toEqual(['unison', 'lower']);
  expect(sourceHits(targets, 7, 8)).toEqual(['upper']);
  expect(sourceHits(targets, 17, 8)).toEqual([]);
});

it('preserves one source ID for tied fragments across systems and declines incomplete ink', () => {
  const ids = ['tied'];
  const first = memberTargets(identity, 2, 0, 'a', 1, ids, [box(5)]);
  const second = memberTargets(identity, 3, 1, 'b', 1, ids, [box(5)]);
  expect([...first, ...second].map(t => [t.fragmentId, t.systemIndex, ...t.sourceIds])).toEqual([['a', 0, 'tied'], ['b', 1, 'tied']]);
  expect(memberTargets(identity, 2, 0, 'missing', 0, ids, [])).toEqual([]);
  expect(isSelectionKey('Enter')).toBe(true);
  expect(isSelectionKey(' ')).toBe(true);
  expect(isSelectionKey('Tab')).toBe(false);
});
