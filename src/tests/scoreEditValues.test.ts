import { describe, expect, it } from 'vitest';
import { scoreNumber, scoreTiming, validateScoreValues } from '@/core/composition/scoreEdit';
import { transposeFrequency } from '@/core/music/frequency';

describe('score edit numeric values', () => {
  it('accepts intentional small edits and rejects malformed values', () => {
    expect(scoreNumber('447.000001')).toBe(447.000001);
    for (const invalid of ['', '  ', '1Hz', 'Infinity', 'NaN', '0x10', '1e999']) {
      expect(scoreNumber(invalid)).toBeUndefined();
    }
    expect(transposeFrequency(447, 12)).toBe(894);
    expect(transposeFrequency(447, -12)).toBe(223.5);
  });
  it('rejects invalid timing and snaps only explicit input', () => {
    expect(scoreTiming(0.125, 0.25)).toBe(0.25);
    expect(scoreTiming(0.1375)).toBe(0.1375);
    expect(scoreTiming(-0.01, 0.25)).toBeUndefined();
    expect(validateScoreValues({ frequency: 447, startBeat: 0, durationBeats: 0, velocity: 0.7 })).toBeDefined();
    expect(validateScoreValues({ frequency: 447, startBeat: Number.MAX_VALUE, durationBeats: Number.MAX_VALUE, velocity: 0.7 })).toBeDefined();
  });
});
