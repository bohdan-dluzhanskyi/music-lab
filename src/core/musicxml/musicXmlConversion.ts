import {
  midiToFrequency,
  ratioToCents,
} from '@/core/music/frequency';

import {
  frequencyToPitch,
} from '@/core/music/notes';

import {
  TICKS_PER_BEAT,
} from '@/core/notation/rhythm';

import type {
  NotationDuration,
} from '@/core/types/notation.types';

import type {
  MusicXmlStep,
  MusicXmlPitch,
  MusicXmlPitchConversion,
  MusicXmlTimeConversion,
  MusicXmlNoteType,
} from '@/core/types/musicXml.types';

export const MUSIC_XML_DEFAULT_DIVISIONS =
  TICKS_PER_BEAT;

export const MUSIC_XML_ALTER_PRECISION = 9;

const STEP_OFFSETS: Record<MusicXmlStep, number> = {
  C: 0,
  D: 2,
  E: 4,
  F: 5,
  G: 7,
  A: 9,
  B: 11,
};

const NOTE_TYPES: Record<
  NotationDuration,
  MusicXmlNoteType
> = {
  w: 'whole',
  h: 'half',
  q: 'quarter',
  '8': 'eighth',
  '16': '16th',
  '32': '32nd',
  '64': '64th',
};

function isMusicXmlStep(
  value: string,
): value is MusicXmlStep {
  return Object.prototype.hasOwnProperty.call(
    STEP_OFFSETS,
    value,
  );
}

function validateDivisions(divisions: number): void {
  if (
    !Number.isSafeInteger(divisions) ||
    divisions <= 0
  ) {
    throw new RangeError(
      'Invalid MusicXML divisions',
    );
  }
}

function validateFrequency(frequency: number): void {
  if (
    !Number.isFinite(frequency) ||
    frequency <= 0
  ) {
    throw new RangeError(
      'Invalid MusicXML frequency',
    );
  }
}

export function musicXmlPitchToFrequency(
  pitch: MusicXmlPitch,
): number {
  if (!isMusicXmlStep(pitch.step)) {
    throw new RangeError(
      'Invalid MusicXML pitch step',
    );
  }

  if (
    !Number.isInteger(pitch.octave) ||
    pitch.octave < 0 ||
    pitch.octave > 9
  ) {
    throw new RangeError(
      'Invalid MusicXML octave',
    );
  }

  if (!Number.isFinite(pitch.alter)) {
    throw new RangeError(
      'Invalid MusicXML alter',
    );
  }

  const midi =
    (pitch.octave + 1) * 12 +
    STEP_OFFSETS[pitch.step] +
    pitch.alter;

  const frequency = midiToFrequency(midi);

  validateFrequency(frequency);

  return frequency;
}

export function frequencyToMusicXmlPitch(
  frequency: number,
): MusicXmlPitchConversion {
  validateFrequency(frequency);

  const source = frequencyToPitch(frequency);

  if (source.octave < 0 || source.octave > 9) {
    throw new RangeError(
      'Frequency cannot be represented within MusicXML octaves 0–9',
    );
  }

  const step = source.note.charAt(0);

  if (!isMusicXmlStep(step)) {
    throw new RangeError(
      'Unsupported MusicXML pitch step',
    );
  }

  const accidental =
    source.note.includes('#') ? 1 : 0;

  const rawAlter =
    accidental + source.cents / 100;

  const roundedAlter = Number(
    rawAlter.toFixed(MUSIC_XML_ALTER_PRECISION),
  );

  const pitch: MusicXmlPitch = {
    step,
    alter: roundedAlter === 0 ? 0 : roundedAlter,
    octave: source.octave,
  };

  const representedFrequency =
    musicXmlPitchToFrequency(pitch);

  return {
    sourceFrequency: frequency,
    pitch,
    representedFrequency,
    errorHz: representedFrequency - frequency,
    errorCents: ratioToCents(
      representedFrequency / frequency,
    ),
  };
}

export function musicXmlDurationToBeats(
  duration: number,
  divisions = MUSIC_XML_DEFAULT_DIVISIONS,
): number {
  validateDivisions(divisions);

  if (
    !Number.isSafeInteger(duration) ||
    duration < 0
  ) {
    throw new RangeError(
      'Invalid MusicXML duration',
    );
  }

  return duration / divisions;
}

export function beatsToMusicXmlDuration(
  beats: number,
  divisions = MUSIC_XML_DEFAULT_DIVISIONS,
): MusicXmlTimeConversion {
  validateDivisions(divisions);

  if (
    !Number.isFinite(beats) ||
    beats < 0
  ) {
    throw new RangeError(
      'Invalid MusicXML beat position',
    );
  }

  const duration = Math.round(
    beats * divisions,
  );

  if (!Number.isSafeInteger(duration)) {
    throw new RangeError(
      'MusicXML duration exceeds safe range',
    );
  }

  const representedBeats =
    musicXmlDurationToBeats(
      duration,
      divisions,
    );

  return {
    sourceBeats: beats,
    duration,
    divisions,
    representedBeats,
    errorBeats: representedBeats - beats,
  };
}

export function notationDurationToMusicXmlType(
  duration: NotationDuration,
): MusicXmlNoteType {
  if (
    !Object.prototype.hasOwnProperty.call(
      NOTE_TYPES,
      duration,
    )
  ) {
    throw new RangeError(
      'Unsupported MusicXML note type',
    );
  }

  return NOTE_TYPES[duration];
}