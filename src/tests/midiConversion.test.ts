import { describe, expect, it } from 'vitest';

import {
  frequencyToMidiPitch,
  midiPitchToFrequency,
  beatsToMidiTicks,
  ticksToBeats,
  normalizedToMidiVelocity,
  midiVelocityToNormalized,
} from '@/core/midi/midiConversion';

describe('MIDI pitch conversion', () => {
  it('converts A4 to MIDI note 69', () => {
    const result = frequencyToMidiPitch(440);

    expect(result.note).toBe(69);
    expect(result.pitchBend).toBe(8192);
    expect(result.representedFrequency).toBe(440);
    expect(result.errorHz).toBe(0);
    expect(result.errorCents).toBe(0);
    expect(result.clipped).toBe(false);
  });

  it('converts A3 to MIDI note 57', () => {
    const result = frequencyToMidiPitch(220);

    expect(result.note).toBe(57);
    expect(result.pitchBend).toBe(8192);
  });

  it('converts A5 to MIDI note 81', () => {
    expect(frequencyToMidiPitch(880).note).toBe(81);
  });

  it('preserves the original frequency in the report', () => {
    const result = frequencyToMidiPitch(447.000001);

    expect(result.sourceFrequency).toBe(447.000001);
  });

  it('represents a positive microtonal deviation', () => {
    const result = frequencyToMidiPitch(447.000001);

    expect(result.note).toBe(69);
    expect(result.pitchBend).toBeGreaterThan(8192);
    expect(Math.abs(result.errorCents)).toBeLessThan(0.013);
    expect(result.clipped).toBe(false);
  });

  it('represents a negative microtonal deviation', () => {
    const result = frequencyToMidiPitch(432);

    expect(result.note).toBe(69);
    expect(result.pitchBend).toBeLessThan(8192);
    expect(Math.abs(result.errorCents)).toBeLessThan(0.013);
  });

  it('represents a mathematical frequency', () => {
    const result = frequencyToMidiPitch(355.967478);

    expect(Math.abs(result.errorCents)).toBeLessThan(0.013);
  });

  it('reports signed frequency and pitch errors', () => {
    const result = frequencyToMidiPitch(447.000001);

    expect(result.errorHz).toBe(
      result.representedFrequency -
        result.sourceFrequency,
    );

    expect(result.errorCents).toBeCloseTo(
      1200 *
        Math.log2(
          result.representedFrequency /
            result.sourceFrequency,
        ),
      10,
    );
  });

  it('decodes the center bend without transposition', () => {
    expect(midiPitchToFrequency(69, 8192)).toBe(440);
  });

  it('decodes the minimum bend', () => {
    expect(midiPitchToFrequency(69, 0)).toBeCloseTo(
      440 * 2 ** (-2 / 12),
      10,
    );
  });

  it('decodes the maximum bend asymmetrically', () => {
    expect(midiPitchToFrequency(69, 16383)).toBeCloseTo(
      440 * 2 ** ((8191 / 8192) * (2 / 12)),
      10,
    );
  });

  it('supports a custom bend range', () => {
    const result = frequencyToMidiPitch(447, 12);

    expect(result.bendRangeSemitones).toBe(12);
    expect(Math.abs(result.errorCents)).toBeLessThan(0.074);
  });

  it('reports frequencies above the representable range', () => {
    const result = frequencyToMidiPitch(20000);

    expect(result.note).toBe(127);
    expect(result.pitchBend).toBe(16383);
    expect(result.clipped).toBe(true);
    expect(result.errorCents).toBeLessThan(0);
  });

  it('reports frequencies below the representable range', () => {
    const result = frequencyToMidiPitch(1);

    expect(result.note).toBe(0);
    expect(result.pitchBend).toBe(0);
    expect(result.clipped).toBe(true);
  });

  it.each([0, -1, NaN, Infinity])(
    'rejects invalid frequency %s',
    (frequency) => {
      expect(() =>
        frequencyToMidiPitch(frequency),
      ).toThrow(RangeError);
    },
  );

  it.each([-1, 128, 69.5, NaN])(
    'rejects invalid MIDI note %s',
    (note) => {
      expect(() =>
        midiPitchToFrequency(note),
      ).toThrow(RangeError);
    },
  );

  it.each([-1, 16384, 8192.5, NaN])(
    'rejects invalid pitch bend %s',
    (bend) => {
      expect(() =>
        midiPitchToFrequency(69, bend),
      ).toThrow(RangeError);
    },
  );

  it.each([0, -1, 128, Infinity])(
    'rejects invalid bend range %s',
    (range) => {
      expect(() =>
        frequencyToMidiPitch(440, range),
      ).toThrow(RangeError);
    },
  );
});

describe('MIDI time conversion', () => {
  it('converts one beat to 960 ticks', () => {
    expect(beatsToMidiTicks(1).ticks).toBe(960);
  });

  it('converts half a beat exactly', () => {
    const result = beatsToMidiTicks(0.5);

    expect(result.ticks).toBe(480);
    expect(result.errorBeats).toBe(0);
  });

  it('converts a triplet duration exactly', () => {
    const result = beatsToMidiTicks(1 / 3);

    expect(result.ticks).toBe(320);
    expect(result.errorBeats).toBe(0);
  });

  it('converts an off-grid onset exactly when representable', () => {
    const result = beatsToMidiTicks(0.1375);

    expect(result.ticks).toBe(132);
    expect(result.errorBeats).toBe(0);
  });

  it('reports time quantization error', () => {
    const result = beatsToMidiTicks(0.123456);

    expect(result.sourceBeats).toBe(0.123456);
    expect(result.errorBeats).not.toBe(0);

    expect(Math.abs(result.errorBeats)).toBeLessThanOrEqual(
      0.5 / 960,
    );
  });

  it('supports a different PPQ', () => {
    expect(beatsToMidiTicks(2, 480).ticks).toBe(960);
  });

  it('decodes MIDI ticks', () => {
    expect(ticksToBeats(240, 480)).toBe(0.5);
  });

  it('supports zero beat position', () => {
    expect(beatsToMidiTicks(0).ticks).toBe(0);
  });

  it('rejects unsafe tick positions', () => {
    expect(() =>
      beatsToMidiTicks(Number.MAX_SAFE_INTEGER),
    ).toThrow(RangeError);
  });

  it.each([-1, NaN, Infinity])(
    'rejects invalid beats %s',
    (beats) => {
      expect(() =>
        beatsToMidiTicks(beats),
      ).toThrow(RangeError);
    },
  );

  it.each([0, -1, 1.5, 32768])(
    'rejects invalid PPQ %s',
    (ppq) => {
      expect(() =>
        beatsToMidiTicks(1, ppq),
      ).toThrow(RangeError);
    },
  );

  it.each([-1, 0.5, Infinity])(
    'rejects invalid ticks %s',
    (ticks) => {
      expect(() =>
        ticksToBeats(ticks),
      ).toThrow(RangeError);
    },
  );
});

describe('MIDI velocity conversion', () => {
  it('converts maximum velocity', () => {
    const result = normalizedToMidiVelocity(1);

    expect(result.velocity).toBe(127);
    expect(result.errorVelocity).toBe(0);
  });

  it('converts zero velocity', () => {
    expect(normalizedToMidiVelocity(0).velocity).toBe(0);
  });

  it('reports velocity quantization error', () => {
    const result = normalizedToMidiVelocity(0.63);

    expect(result.velocity).toBe(80);
    expect(result.sourceVelocity).toBe(0.63);

    expect(
      Math.abs(result.errorVelocity),
    ).toBeLessThanOrEqual(0.5 / 127);
  });

  it('decodes MIDI velocity', () => {
    expect(midiVelocityToNormalized(64)).toBe(64 / 127);
  });

  it.each([-0.1, 1.1, NaN, Infinity])(
    'rejects invalid normalized velocity %s',
    (velocity) => {
      expect(() =>
        normalizedToMidiVelocity(velocity),
      ).toThrow(RangeError);
    },
  );

  it.each([-1, 128, 64.5, NaN])(
    'rejects invalid MIDI velocity %s',
    (velocity) => {
      expect(() =>
        midiVelocityToNormalized(velocity),
      ).toThrow(RangeError);
    },
  );
});
