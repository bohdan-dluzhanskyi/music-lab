import { expect, it } from 'vitest';
import { nearestReveal, chooseReveal } from '@/features/notation/StaffNotation/scoreRevealCoordinator';

it('finds the nearest common destination and keeps local horizontal offsets independent', () => {
  const standard = { view: 'standard' as const, vertical: [10, 40] as const, horizontal: 12 };
  const tablature = { view: 'tablature' as const, vertical: [30, 50] as const, horizontal: null };
  expect(chooseReveal([standard, tablature], 'tablature', 0)).toEqual({ top: 30, targets: [standard, tablature] });
  expect(chooseReveal([standard, tablature], 'standard', 35).top).toBe(35);
});

it('uses explicit priority in a conflict and the sole valid target when priority is unavailable', () => {
  const standard = { view: 'standard' as const, vertical: [0, 10] as const, horizontal: null };
  const tablature = { view: 'tablature' as const, vertical: [20, 30] as const, horizontal: 0 };
  expect(chooseReveal([standard, tablature], 'standard', 15)).toEqual({ top: 10, targets: [standard] });
  expect(chooseReveal([standard, tablature], 'tablature', 15)).toEqual({ top: 20, targets: [tablature] });
  expect(chooseReveal([tablature], 'standard', 0).top).toBe(20);
  expect(chooseReveal([], 'standard', 7).targets).toEqual([]);
});

it('clamps to legal scroll extent and centers oversized targets', () => {
  expect(nearestReveal([120, 180], [10, 110], 0, 200)).toEqual([70, 110]);
  expect(nearestReveal([0, 200], [10, 110], 0, 15)).toEqual([15, 15]);
});
