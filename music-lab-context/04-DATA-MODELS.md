# Data Models and Contracts

Composition, Track, NoteEvent and Pitch are canonical. Pitch.frequency in Hz
is authoritative. Fractional MIDI, note, octave and cents are derived, even
though stored alongside frequency. Timing uses quarter-note beats. IDs
distinguish coincident events and survive derivation and history. The effective
end is the maximum of the saved length floor and event ends.

Apply is synchronous and atomic with selection and history. Non-pitch edits
retain exact Hz and pitch metadata. No-op uses exact numeric comparison.
Display approximation, MIDI spelling, optional grid and fingering are separate.
Never silently round, transpose or replace source frequency or timing or
fabricate a fret. Frequency is finite and 20–20,000 Hz inclusive. Onset is
nonnegative, duration positive and velocity 0–1. Score edits also require a
finite event end. Explicit timing grid rounds to nearest multiple with upward
midpoint. Other fields retain their exact values.

**Persisted envelope** — `{ state: { composition, selectedTrackId }, version: 1 }`
at `music-lab-composition-v1`. Other stores lack persistence middleware.
Project exchange and explicit malformed-data migration are future work.
Note selection, draft and history are not serialized. Undo retains 100 snapshots.
Undo/Redo restore exact snapshots and apply Q4. Startup and Play block canonical
edits and history. Pause and Stop restore permission for fresh valid drafts.

**Derived state** — Written fragments, ties, onset groups, diagnostics and
exact/optimal/bounded/partial classification come from score preparation.
Geometry relates source time to written tick and SVG coordinate and carries
owner and revision. Tablature uses rounded MIDI for candidate positions while
the source stays exact. An explicitly applied string/fret pitch is a separate
action. Inspector raw inputs and touched fields stay local to the draft.
Guarded commands report applied, unchanged, invalid, locked or stale.

## Generator and preparation inputs

`GeneratorOptions` in [generators.ts](../src/core/composition/generators.ts)
contains type, reference Hz, count and optional foldOctaves, period,
logisticRate and logisticSeed. `SequenceOptions` in [sequence.ts](../src/core/composition/sequence.ts)
contains optional duration, velocity, track ID and boolean rhythm.
Preparation input comprises track ID, notes, effective length and meter.
See the [11F model](../specs/003-interactive-score-editing/data-model.md).

## Source declarations

Declarations below were extracted from source, including file-private
contracts where relevant. See the linked sources for defaults and guards.

### [`src/core/types/audio.types.ts`](../src/core/types/audio.types.ts)

```ts
type Waveform = 'sine' | 'triangle' | 'square' | 'sawtooth';
type SynthesisMode = 'oscillator' | 'additive';
type AudioStatus = 'idle' | 'initializing' | 'ready' | 'error';
interface ADSREnvelope {
  attack: number;
  decay: number;
  sustain: number;
  release: number;
}
interface SynthSettings {
  waveform: Waveform;
  mode: SynthesisMode;
  envelope: ADSREnvelope;
  harmonicCount: number;
}
interface PlayToneOptions {
  frequency: number;
  duration?: number;
  velocity?: number;
}
interface AudioEngineContract {
  initialize(): Promise<void>;

  playTone(options: PlayToneOptions): Promise<void>;

  playChord(frequencies: number[], duration?: number, velocity?: number): Promise<void>;

  setVolume(volume: number): void;

  setSettings(settings: SynthSettings): void;

  stopAll(): void;

  dispose(): void;
}
```

### [`src/core/types/composition.types.ts`](../src/core/types/composition.types.ts)

```ts
interface Track {
  id: string;
  name: string;
  color: string;
  instrumentId: string;
  volume: number;
  muted: boolean;
  solo: boolean;
  synth: SynthSettings;
  notes: NoteEvent[];
}
interface Composition {
  id: string;
  name: string;
  version: 1;
  bpm: number;
  timeSignature: [number, number];
  lengthBeats: number;
  tracks: Track[];
}
type PlaybackStatus = 'stopped' | 'initializing' | 'playing' | 'paused';
interface LoopRegion {
  enabled: boolean;
  startBeat: number;
  endBeat: number;
}
interface ScheduledNote {
  sourceNoteId: string;
  trackId: string;
  frequency: number;
  startBeat: number;
  durationBeats: number;
  velocity: number;
}
```

### [`src/core/types/music.types.ts`](../src/core/types/music.types.ts)

```ts
type NoteName = 'C' | 'C#' | 'D' | 'D#' | 'E' | 'F' | 'F#' | 'G' | 'G#' | 'A' | 'A#' | 'B';
interface Pitch {
  frequency: number;
  midi: number;
  note: NoteName;
  octave: number;
  cents: number;
}
interface Tuning {
  referenceFrequency: number;
  referenceMidi: number;
  divisionsPerOctave: number;
}
interface MusicalInterval {
  semitones: number;
  cents: number;
  ratio: number;
}
interface NoteEvent {
  id: string;
  pitch: Pitch;
  startBeat: number;
  durationBeats: number;
  velocity: number;
  trackId: string;
}
interface Point2D {
  x: number;
  y: number;
}
```

### [`src/core/types/notation.types.ts`](../src/core/types/notation.types.ts)

```ts
type NotationMode = 'standard' | 'tablature' | 'both' | 'piano';
type Clef = 'treble' | 'bass' | 'alto' | 'tenor';
type StringInstrument = 'guitar' | 'bass' | 'ukulele' | 'violin' | 'viola' | 'cello';
type NotationDuration = 'w' | 'h' | 'q' | '8' | '16' | '32' | '64';
interface InstrumentTuning {
  id: string;
  name: string;
  instrument: StringInstrument;
  strings: readonly number[];
  maxFret: number;
}
interface FretPosition {
  string: number;
  fret: number;
  midi: number;
}
interface TablatureNote {
  note: NoteEvent;
  position: FretPosition | null;
}
interface ScoreMeasure {
  index: number;
  startBeat: number;
  endBeat: number;
  notes: NoteEvent[];
}
interface NotationPitch {
  key: string;
  midi: number;
  cents: number;
  frequency: number;
  accidental: '#' | 'b' | null;
}
type ScoreInterval = readonly [start: number, end: number];
type WrittenDots = 0 | 1 | 2;
interface WrittenEvent {
  id: string;
  voiceId: number;
  measureIndex: number;
  startTick: number;
  durationTicks: number;
  baseDuration: NotationDuration;
  dots: WrittenDots;
  sourceNoteIds: readonly string[];
}
interface Voice<T extends WrittenEvent = WrittenEvent> {
  id: number;
  segments: readonly T[];
}
interface Measure<T extends WrittenEvent = WrittenEvent> {
  index: number;
  sourceInterval: ScoreInterval;
  playableInterval: ScoreInterval;
  writtenRange: ScoreInterval;
  voices: readonly Voice<T>[];
  writtenPlaybackCutoff: number | null;
  visualTail: ScoreInterval | null;
}
interface OnsetGroup {
  sourceOnsetBeat: number;
  sourceNoteIds: readonly string[];
  writtenOnsetTick: number;
}
interface WrittenContinuity {
  sourceNoteId: string;
  fragmentEndpoints: readonly [fromId: string, toId: string];
}
interface TimingDeviation {
  sourceNoteId: string;
  sourceTiming: { startBeat: number; durationBeats: number };
  writtenTiming: { startBeat: number; durationBeats: number };
  deviations: { onsetBeats: number; durationBeats: number };
}
type PreparationClass = 'exact' | 'optimal' | 'bounded' | 'partial';
type PreparationLimit = 'budget-exhausted' | 'infeasible' | 'uncertified' | 'display-limit';
interface CertificationEvidence {
  certified: boolean;
  reason?: PreparationLimit;
}
interface Diagnostic {
  code:
    | 'timing-approximation'
    | 'omitted-event'
    | 'display-limit'
    | 'piano-range'
    | 'invalid-staff-voice';
  scope: { sourceNoteIds: readonly string[]; measureIndex?: number; voiceId?: number };
  message: string;
  reason?: PreparationLimit;
  timing?: TimingDeviation;
}
interface PreparationResult<T> {
  classification: PreparationClass;
  certificationEvidence: CertificationEvidence;
  localResults: readonly {
    measureIndex: number;
    classification: PreparationClass;
    certificationEvidence: CertificationEvidence;
  }[];
  measures: readonly T[];
  diagnostics: readonly Diagnostic[];
  continuities: readonly WrittenContinuity[];
  onsetGroups: readonly OnsetGroup[];
}
interface SearchState<T, Candidate = unknown> {
  readonly frontier: readonly number[];
  readonly bestCandidate: Candidate | null;
  readonly position: number;
  readonly remainingBudgets: number;
  readonly certificationEvidence: CertificationEvidence;
  readonly orderingState: readonly number[];
  readonly work: Iterator<void, T>;
}
type SearchStep<T, Candidate = unknown> =
  { status: 'pending'; state: SearchState<T, Candidate> } | { status: 'complete'; result: T };
```

### [`src/core/types/theory.types.ts`](../src/core/types/theory.types.ts)

```ts
type ScaleType =
  | 'major'
  | 'minor'
  | 'dorian'
  | 'phrygian'
  | 'lydian'
  | 'mixolydian'
  | 'locrian'
  | 'harmonicMinor'
  | 'melodicMinor'
  | 'majorPentatonic'
  | 'minorPentatonic'
  | 'chromatic';
type ChordType =
  | 'major'
  | 'minor'
  | 'diminished'
  | 'augmented'
  | 'sus2'
  | 'sus4'
  | 'major7'
  | 'minor7'
  | 'dominant7'
  | 'diminished7'
  | 'halfDiminished7'
  | 'minorMajor7'
  | 'augmentedMajor7'
  | 'unknown';
interface ScaleDefinition {
  name: string;
  intervals: readonly number[];
}
interface TheoryNote {
  midi: number;
  note: string;
  octave: number;
  frequency: number;
  pitchClass: number;
}
interface Scale {
  rootMidi: number;
  type: ScaleType;
  name: string;
  notes: TheoryNote[];
}
interface Chord {
  rootMidi: number;
  type: ChordType;
  name: string;
  inversion: number;
  notes: TheoryNote[];
}
interface MusicalKey {
  rootMidi: number;
  type: 'major' | 'minor';
  scale: Scale;
  pitchClasses: number[];
}
interface DiatonicChord extends Chord {
  degree: number;
  romanNumeral: string;
}
interface QuantizationResult {
  originalFrequency: number;
  quantizedFrequency: number;
  midi: number;
  centsDifference: number;
  frequencyRatio: number;
}
interface ProgressionDefinition {
  name: string;
  degrees: readonly number[];
}
```

### [`src/engines/notation/scoreGeometry.ts`](../src/engines/notation/scoreGeometry.ts)

```ts
interface ScoreBounds {
  left: number;
  right: number;
  top: number;
  bottom: number;
}
interface WrittenAnchor {
  measureIndex: number;
  writtenTick: number;
  x: number;
}
interface SourceAnchor {
  sourceBeat: number;
  writtenTick: number;
}
interface MeasureGeometry extends ScoreBounds {
  index: number;
  systemIndex: number;
  sourceInterval: ScoreInterval;
  playableInterval: ScoreInterval;
  writtenRange: ScoreInterval;
  contentLeft: number;
  contentRight: number;
  anchors: readonly WrittenAnchor[];
  sourceAnchors: readonly SourceAnchor[];
}
interface LayoutSnapshot {
  version: number;
  systems: readonly (ScoreBounds & { index: number; staffBounds: ScoreBounds })[];
  measures: readonly MeasureGeometry[];
  staffBounds: readonly ScoreBounds[];
  anchors: readonly WrittenAnchor[];
  playbackEndAnchor: (WrittenAnchor & { sourceBeat: number }) | null;
}
interface LayoutInput {
  readonly representation: 'standard' | 'tablature' | 'piano';
  readonly trackId: string;
  readonly preparationRequestId: number;
}
interface LayoutIdentity extends LayoutInput {
  readonly owner: symbol;
  readonly revision: number;
}
interface NoteInteractionTarget {
  readonly identity: LayoutIdentity;
  readonly measureIndex: number;
  readonly systemIndex: number;
  readonly fragmentId: string;
  readonly voiceId: number;
  readonly sourceIds: readonly string[];
  readonly bounds: Readonly<ScoreBounds>;
  readonly label: string;
}
interface RepresentationLayout extends LayoutSnapshot {
  readonly identity: LayoutIdentity;
  readonly viewport: {
    readonly viewBox: readonly [number, number, number, number];
    readonly width: number;
    readonly height: number;
  };
  readonly playbackEndBeat: number;
  readonly interactionTargets: readonly NoteInteractionTarget[];
}
```

### [`src/features/notation/scorePreparationSession.ts`](../src/features/notation/scorePreparationSession.ts)

```ts
interface PreparationInput {
  trackId: string;
  notes: readonly NoteEvent[];
  lengthBeats: number;
  timeSignature: readonly [number, number];
}
type Snapshot =
  | { status: 'idle' }
  | { status: 'preparing'; requestId: number; input: PreparationInput }
  | { status: 'ready'; requestId: number; input: PreparationInput; result: PreparedScore }
  | { status: 'error'; requestId: number; input: PreparationInput; message: string };
interface Scheduler {
  schedule: (work: () => void) => number;
  cancel: (ticket: number) => void;
  workPerSlice?: number;
  initialize?: (input: PreparationInput) => ReturnType<typeof initializeScoreSearch>;
}
```

### [`src/features/notation/useScoreEditor.ts`](../src/features/notation/useScoreEditor.ts)

```ts
interface Draft {
  key: number;
  audioOwner: symbol;
  composition: Composition;
  trackId: string;
  note?: NoteEvent;
  beat: number;
  origin?: RevealLayout;
  focus: HTMLElement | SVGElement | null;
  lifetime: ReturnType<typeof createScoreEditLifetime>;
}
```

### [`src/stores/audio.store.ts`](../src/stores/audio.store.ts)

```ts
interface AudioState {
  status: AudioStatus;
  error: string | null;
  settings: SynthSettings;
  previewFrequency: number;

  initialize: () => Promise<void>;

  playTone: (frequency: number, duration?: number) => Promise<void>;

  playChord: (frequencies: number[], duration?: number) => Promise<void>;

  setPreviewFrequency: (frequency: number) => void;

  setWaveform: (waveform: Waveform) => void;

  setMode: (mode: SynthesisMode) => void;

  setEnvelope: (envelope: Partial<ADSREnvelope>) => void;

  setHarmonicCount: (count: number) => void;

  stopAll: () => void;
}
```

### [`src/stores/composition.store.ts`](../src/stores/composition.store.ts)

```ts
interface NotePatch {
  frequency?: number;
  startBeat?: number;
  durationBeats?: number;
  velocity?: number;
}
type ScoreEditCommand = {
  composition: Composition;
  trackId: string;
  current: () => boolean;
} & (
  | { kind: 'insert'; values: ScoreValues }
  | { kind: 'update'; id: string; values: ScoreValues }
  | { kind: 'delete'; id: string }
);
type ScoreEditResult = 'applied' | 'unchanged' | 'invalid' | 'locked' | 'stale';
interface CompositionState {
  composition: Composition;
  selectedTrackId: string | null;
  selectedNoteId: string | null;

  past: Composition[];
  future: Composition[];

  selectTrack: (id: string) => void;
  selectNote: (id: string | null) => void;

  setName: (name: string) => void;
  setBpm: (bpm: number) => void;

  addTrack: () => void;
  removeTrack: (id: string) => void;
  updateTrack: (id: string, patch: TrackPatch) => void;

  applyScoreEdit: (command: ScoreEditCommand) => ScoreEditResult;

  addNote: (trackId: string, frequency: number, startBeat: number, durationBeats?: number) => void;

  updateNote: (trackId: string, noteId: string, patch: NotePatch) => void;

  removeNote: (trackId: string, noteId: string) => void;

  importSequence: (notes: readonly NoteEvent[], name?: string, totalBeats?: number) => void;

  undo: () => void;
  redo: () => void;
  reset: () => void;
}
```

### [`src/stores/project.store.ts`](../src/stores/project.store.ts)

```ts
interface ProjectState {
  name: string;
  bpm: number;
  timeSignature: [number, number];
  volume: number;
  referenceFrequency: number;
  isLoopEnabled: boolean;

  setName: (name: string) => void;
  setBpm: (bpm: number) => void;
  setVolume: (volume: number) => void;
  setReferenceFrequency: (frequency: number) => void;
  toggleLoop: () => void;
}
```

### [`src/stores/sequencer.store.ts`](../src/stores/sequencer.store.ts)

```ts
type PlaybackNavigation = 'play' | 'pause' | 'stop' | 'seek' | 'loop';
interface SequencerState {
  status: PlaybackStatus;
  position: number;
  loop: boolean;
  error: string | null;
  omitted: number;
  navigation: { kind: PlaybackNavigation; revision: number };

  play: () => Promise<void>;
  pause: () => void;
  stop: () => void;
  seek: (beat: number) => void;
  toggleLoop: () => void;
}
interface PlaybackSession {
  requestId: number;
  composition: Composition;
  pendingTargetBeat: number;
  editLock: symbol;
}
```

### Score edit values and history coordination

[scoreEdit.ts](../src/core/composition/scoreEdit.ts) defines the input
`ScoreValues` with numeric `frequency`, `startBeat`, `durationBeats`
and `velocity`. `validateScoreValues(values)` returns an explanatory
string or `undefined`. `scoreNumber(text)` and
`scoreTiming(value, grid?)` return a finite number or `undefined`.
The command holds the expected composition and source track, and `current`
rechecks the captured context lifetime. Both the gate check and transaction
run synchronously. Store and lock subscriptions invalidate drafts before any
render is required. Unavailable Undo/Redo leave selection and history intact.
