import {
  frequencyToMidi,
  midiToFrequency,
  ratioToCents,
} from '@/core/music/frequency';

import {
  MIDI_DEFAULT_PPQ,
  MIDI_DEFAULT_BEND_RANGE,
  MIDI_NOTE_MIN,
  MIDI_NOTE_MAX,
  MIDI_BEND_MIN,
  MIDI_BEND_CENTER,
  MIDI_BEND_MAX,
  type MidiPitchConversion,
  type MidiTimeConversion,
  type MidiVelocityConversion,
} from '@/core/types/midi.types';

function clamp(
  value: number,
  min: number,
  max: number,
): number {
  return Math.min(max, Math.max(min, value));
}

function validateBendRange(range: number): void {
  if (!Number.isFinite(range) || range <= 0 || range > 127) {
    throw new RangeError('Invalid MIDI pitch bend range');
  }
}

function validatePPQ(ppq: number): void {
  if (
    !Number.isInteger(ppq) ||
    ppq < 1 ||
    ppq > 32767
  ) {
    throw new RangeError('Invalid MIDI PPQ');
  }
}

function validateIntegerRange(
  value: number,
  min: number,
  max: number,
  label: string,
): void {
  if (
    !Number.isInteger(value) ||
    value < min ||
    value > max
  ) {
    throw new RangeError(`Invalid ${label}`);
  }
}

export function midiPitchToFrequency(
  note: number,
  pitchBend = MIDI_BEND_CENTER,
  bendRangeSemitones = MIDI_DEFAULT_BEND_RANGE,
): number {
  validateIntegerRange(
    note,
    MIDI_NOTE_MIN,
    MIDI_NOTE_MAX,
    'MIDI note',
  );

  validateIntegerRange(
    pitchBend,
    MIDI_BEND_MIN,
    MIDI_BEND_MAX,
    'MIDI pitch bend',
  );

  validateBendRange(bendRangeSemitones);

  const offset =
    ((pitchBend - MIDI_BEND_CENTER) /
      MIDI_BEND_CENTER) *
    bendRangeSemitones;

  return midiToFrequency(note + offset);
}

export function frequencyToMidiPitch(
  frequency: number,
  bendRangeSemitones = MIDI_DEFAULT_BEND_RANGE,
): MidiPitchConversion {
  validateBendRange(bendRangeSemitones);

  const fractionalMidi = frequencyToMidi(frequency);

  const note = clamp(
    Math.round(fractionalMidi),
    MIDI_NOTE_MIN,
    MIDI_NOTE_MAX,
  );

  const offset = fractionalMidi - note;

  const rawBend =
    MIDI_BEND_CENTER +
    (offset / bendRangeSemitones) *
      MIDI_BEND_CENTER;

  const roundedBend = Math.round(rawBend);

  const pitchBend = clamp(
    roundedBend,
    MIDI_BEND_MIN,
    MIDI_BEND_MAX,
  );

  const representedFrequency = midiPitchToFrequency(
    note,
    pitchBend,
    bendRangeSemitones,
  );

  const errorHz = representedFrequency - frequency;

  const errorCents = ratioToCents(
    representedFrequency / frequency,
  );

  return {
    sourceFrequency: frequency,
    note,
    pitchBend,
    bendRangeSemitones,
    representedFrequency,
    errorHz,
    errorCents,
    clipped:
      rawBend < MIDI_BEND_MIN ||
      rawBend > MIDI_BEND_MAX,
  };
}

export function ticksToBeats(
  ticks: number,
  ppq = MIDI_DEFAULT_PPQ,
): number {
  validatePPQ(ppq);

  if (!Number.isSafeInteger(ticks) || ticks < 0) {
    throw new RangeError('Invalid MIDI ticks');
  }

  return ticks / ppq;
}

export function beatsToMidiTicks(
  beats: number,
  ppq = MIDI_DEFAULT_PPQ,
): MidiTimeConversion {
  validatePPQ(ppq);

  if (!Number.isFinite(beats) || beats < 0) {
    throw new RangeError('Invalid beat position');
  }

  const ticks = Math.round(beats * ppq);

  if (!Number.isSafeInteger(ticks)) {
    throw new RangeError('MIDI tick position exceeds safe range');
  }

  const representedBeats = ticksToBeats(ticks, ppq);

  return {
    sourceBeats: beats,
    ticks,
    representedBeats,
    errorBeats: representedBeats - beats,
  };
}

export function midiVelocityToNormalized(
  velocity: number,
): number {
  validateIntegerRange(
    velocity,
    0,
    127,
    'MIDI velocity',
  );

  return velocity / 127;
}

export function normalizedToMidiVelocity(
  velocity: number,
): MidiVelocityConversion {
  if (
    !Number.isFinite(velocity) ||
    velocity < 0 ||
    velocity > 1
  ) {
    throw new RangeError('Invalid normalized velocity');
  }

  const midiVelocity = Math.round(velocity * 127);

  const representedVelocity =
    midiVelocityToNormalized(midiVelocity);

  return {
    sourceVelocity: velocity,
    velocity: midiVelocity,
    representedVelocity,
    errorVelocity: representedVelocity - velocity,
  };
}