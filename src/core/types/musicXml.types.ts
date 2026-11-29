export type MusicXmlStep =
  | 'C'
  | 'D'
  | 'E'
  | 'F'
  | 'G'
  | 'A'
  | 'B';

export interface MusicXmlPitch {
  step: MusicXmlStep;
  alter: number;
  octave: number;
}

export interface MusicXmlPitchConversion {
  sourceFrequency: number;
  pitch: MusicXmlPitch;
  representedFrequency: number;
  errorHz: number;
  errorCents: number;
}

export interface MusicXmlTimeConversion {
  sourceBeats: number;
  duration: number;
  divisions: number;
  representedBeats: number;
  errorBeats: number;
}

export type MusicXmlNoteType =
  | 'whole'
  | 'half'
  | 'quarter'
  | 'eighth'
  | '16th'
  | '32nd'
  | '64th';