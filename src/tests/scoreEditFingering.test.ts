import { expect, it } from 'vitest';
import { INSTRUMENT_TUNINGS } from '@/core/notation/tunings';
import { scoreFretMidi, canAssignScoreFret, prepareTablature } from '@/core/notation/tablature';
import { scoreNote } from './fixtures/pianoGrandStaff';

it('uses reentrant string numbering and excludes a held string', () => {
  const tuning = Object.values(INSTRUMENT_TUNINGS).find(item => item.name.includes('Ukulele'))!;
  expect(scoreFretMidi(tuning, 4, 0)).toBe(67);
  expect(scoreFretMidi(tuning, 1, 0)).toBe(69);
  expect(scoreFretMidi(tuning, 0, 0)).toBeUndefined();
  const held = scoreNote('held', 0, 2, 440);
  const target = scoreNote('target', 1, 1, 447);
  expect(canAssignScoreFret([held, target], target, tuning, {string:1,fret:0}, 4)).toBe(false);
});

it('tests a requested pair outside the displayed top ten and applies stretch constraints', () => {
  const tuning = { ...INSTRUMENT_TUNINGS.guitarStandard, strings: [40, 40, 40, 40, 40, 40] };
  const group = [
    scoreNote('a', 0, 1, 82.4068892282175),
    scoreNote('b', 0, 1, 82.4068892282175),
    scoreNote('c', 0, 1, 82.4068892282175),
  ];
  const displayed = prepareTablature(group, tuning)[0]!.alternatives;
  const omitted = [1, 2, 3, 4, 5, 6].find(string =>
    displayed.every(option => option.notes.find(note => note.note.id === 'a')?.position?.string !== string),
  );
  expect(displayed).toHaveLength(10);
  expect(omitted).toBeDefined();
  expect(canAssignScoreFret(group, group[0]!, tuning, { string: omitted!, fret: 0 }, 4)).toBe(true);

  const stretchTuning = { ...tuning, strings: [64, 40], maxFret: 24 };
  const low = scoreNote('low', 0, 1, 87.30705785825097);
  const high = scoreNote('high', 0, 1, 440);
  expect(canAssignScoreFret([low, high], high, stretchTuning, { string: 2, fret: 5 }, 2)).toBe(false);
});
