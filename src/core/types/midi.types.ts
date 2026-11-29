export const MIDI_DEFAULT_PPQ = 960;

export const MIDI_DEFAULT_BEND_RANGE = 2;

export const MIDI_NOTE_MIN = 0;
export const MIDI_NOTE_MAX = 127;

export const MIDI_BEND_MIN = 0;
export const MIDI_BEND_CENTER = 8192;
export const MIDI_BEND_MAX = 16383;

export interface MidiPitchConversion {
  sourceFrequency: number;
  note: number;
  pitchBend: number;
  bendRangeSemitones: number;
  representedFrequency: number;
  errorHz: number;
  errorCents: number;
  clipped: boolean;
}

export interface MidiTimeConversion {
  sourceBeats: number;
  ticks: number;
  representedBeats: number;
  errorBeats: number;
}

export interface MidiVelocityConversion {
  sourceVelocity: number;
  velocity: number;
  representedVelocity: number;
  errorVelocity: number;
}
