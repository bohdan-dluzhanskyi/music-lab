import {
  describe,
  expect,
  it,
} from 'vitest';

import {
  frequencyToMusicXmlPitch,
  musicXmlPitchToFrequency,
  beatsToMusicXmlDuration,
  musicXmlDurationToBeats,
  notationDurationToMusicXmlType,
  MUSIC_XML_DEFAULT_DIVISIONS,
} from '@/core/musicxml/musicXmlConversion';

import type {
  MusicXmlPitch,
} from '@/core/types/musicXml.types';

import type {
  NotationDuration,
} from '@/core/types/notation.types';

describe('MusicXML pitch conversion', () => {
  it('converts A4 at 440 Hz', () => {
    const result =
      frequencyToMusicXmlPitch(440);

    expect(result.pitch).toEqual({
      step: 'A',
      alter: 0,
      octave: 4,
    });

    expect(result.errorHz).toBe(0);
    expect(result.errorCents).toBe(0);
  });

  it('converts A3 at 220 Hz', () => {
    expect(
      frequencyToMusicXmlPitch(220).pitch,
    ).toEqual({
      step: 'A',
      alter: 0,
      octave: 3,
    });
  });

  it('converts A5 at 880 Hz', () => {
    expect(
      frequencyToMusicXmlPitch(880).pitch,
    ).toEqual({
      step: 'A',
      alter: 0,
      octave: 5,
    });
  });

  it('represents a sharp note', () => {
    const frequency =
      440 * 2 ** (1 / 12);

    expect(
      frequencyToMusicXmlPitch(frequency).pitch,
    ).toEqual({
      step: 'A',
      alter: 1,
      octave: 4,
    });
  });

  it('imports a flat note', () => {
    const frequency =
      musicXmlPitchToFrequency({
        step: 'B',
        alter: -1,
        octave: 4,
      });

    expect(frequency).toBeCloseTo(
      440 * 2 ** (1 / 12),
      10,
    );
  });

  it('imports a quarter-tone alteration', () => {
    expect(
      musicXmlPitchToFrequency({
        step: 'A',
        alter: 0.5,
        octave: 4,
      }),
    ).toBeCloseTo(
      440 * 2 ** (0.5 / 12),
      10,
    );
  });

  it('preserves positive microtonal deviation', () => {
    const result =
      frequencyToMusicXmlPitch(447.000001);

    expect(result.pitch.step).toBe('A');
    expect(result.pitch.alter)
      .toBeGreaterThan(0);

    expect(result.pitch.alter)
      .toBeLessThan(0.5);

    expect(result.sourceFrequency)
      .toBe(447.000001);
  });

  it('preserves negative microtonal deviation', () => {
    const result =
      frequencyToMusicXmlPitch(432);

    expect(result.pitch.step).toBe('A');

    expect(result.pitch.alter)
      .toBeLessThan(0);
  });

  it.each([
    20,
    220,
    355.967478,
    432,
    440,
    447.000001,
    880,
    15000,
  ])(
    'round-trips %s Hz within pitch tolerance',
    (frequency) => {
      const result =
        frequencyToMusicXmlPitch(frequency);

      const restored =
        musicXmlPitchToFrequency(
          result.pitch,
        );

      expect(restored).toBe(
        result.representedFrequency,
      );

      expect(
        Math.abs(result.errorCents),
      ).toBeLessThan(1e-6);
    },
  );

  it('rejects frequencies above the supported octave range', () => {
    expect(() =>
      frequencyToMusicXmlPitch(20000),
    ).toThrow(
      'Frequency cannot be represented within MusicXML octaves 0–9',
    );
  });

  it('rejects frequencies below the supported octave range', () => {
    expect(() =>
      frequencyToMusicXmlPitch(10),
    ).toThrow(
      'Frequency cannot be represented within MusicXML octaves 0–9',
    );
  });

  it('reports signed frequency error', () => {
    const result =
      frequencyToMusicXmlPitch(447.000001);

    expect(result.errorHz).toBe(
      result.representedFrequency -
        result.sourceFrequency,
    );
  });

  it('supports double sharps', () => {
    expect(
      musicXmlPitchToFrequency({
        step: 'G',
        alter: 2,
        octave: 4,
      }),
    ).toBeCloseTo(440, 10);
  });

  it.each([
    0,
    -440,
    NaN,
    Infinity,
    -Infinity,
  ])('rejects invalid frequency %s', (value) => {
    expect(() =>
      frequencyToMusicXmlPitch(value),
    ).toThrow(RangeError);
  });

  it.each([
    { step: 'H', alter: 0, octave: 4 },
    { step: 'A', alter: NaN, octave: 4 },
    { step: 'A', alter: Infinity, octave: 4 },
    { step: 'A', alter: 0, octave: -1 },
    { step: 'A', alter: 0, octave: 10 },
    { step: 'A', alter: 0, octave: 4.5 },
  ])('rejects invalid pitch %j', (pitch) => {
    expect(() =>
      musicXmlPitchToFrequency(
        pitch as MusicXmlPitch,
      ),
    ).toThrow(RangeError);
  });
});

describe('MusicXML time conversion', () => {
  it('uses the existing notation resolution', () => {
    expect(
      MUSIC_XML_DEFAULT_DIVISIONS,
    ).toBe(256);
  });

  it.each([
    [0, 0],
    [0.0625, 16],
    [0.125, 32],
    [0.25, 64],
    [0.5, 128],
    [1, 256],
    [1.5, 384],
    [2, 512],
    [4, 1024],
  ])(
    'converts %s beats to %s divisions',
    (beats, duration) => {
      const result =
        beatsToMusicXmlDuration(beats);

      expect(result.duration).toBe(duration);
      expect(result.errorBeats).toBe(0);

      expect(
        musicXmlDurationToBeats(duration),
      ).toBe(beats);
    },
  );

  it('reports off-grid timing error', () => {
    const result =
      beatsToMusicXmlDuration(0.1375);

    expect(result.duration).toBe(35);

    expect(result.errorBeats).toBeCloseTo(
      35 / 256 - 0.1375,
      12,
    );
  });

  it('reports triplet rounding at default divisions', () => {
    const result =
      beatsToMusicXmlDuration(1 / 3);

    expect(result.duration).toBe(85);

    expect(
      Math.abs(result.errorBeats),
    ).toBeLessThanOrEqual(0.5 / 256);
  });

  it('supports exact triplets with custom divisions', () => {
    const result =
      beatsToMusicXmlDuration(1 / 3, 960);

    expect(result.duration).toBe(320);
    expect(result.errorBeats).toBe(0);
  });

  it('does not silently extend a short duration', () => {
    const result =
      beatsToMusicXmlDuration(0.0001);

    expect(result.duration).toBe(0);
    expect(result.errorBeats).toBe(-0.0001);
  });

  it.each([
    -1,
    NaN,
    Infinity,
    -Infinity,
    Number.MAX_SAFE_INTEGER,
  ])('rejects invalid beats %s', (beats) => {
    expect(() =>
      beatsToMusicXmlDuration(beats),
    ).toThrow(RangeError);
  });

  it.each([
    0,
    -1,
    1.5,
    NaN,
    Infinity,
  ])(
    'rejects invalid divisions %s',
    (divisions) => {
      expect(() =>
        beatsToMusicXmlDuration(1, divisions),
      ).toThrow(RangeError);

      expect(() =>
        musicXmlDurationToBeats(1, divisions),
      ).toThrow(RangeError);
    },
  );

  it.each([
    -1,
    1.5,
    NaN,
    Infinity,
  ])('rejects invalid duration %s', (duration) => {
    expect(() =>
      musicXmlDurationToBeats(duration),
    ).toThrow(RangeError);
  });
});

describe('MusicXML note types', () => {
  it.each([
    ['w', 'whole'],
    ['h', 'half'],
    ['q', 'quarter'],
    ['8', 'eighth'],
    ['16', '16th'],
    ['32', '32nd'],
    ['64', '64th'],
  ] as const)(
    'maps %s to %s',
    (duration, type) => {
      expect(
        notationDurationToMusicXmlType(duration),
      ).toBe(type);
    },
  );

  it('rejects unsupported note types', () => {
    expect(() =>
      notationDurationToMusicXmlType(
        'invalid' as NotationDuration,
      ),
    ).toThrow(RangeError);
  });
});