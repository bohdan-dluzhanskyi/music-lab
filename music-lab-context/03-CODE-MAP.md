# Code Map

This index was generated from the actual source tree using the installed TypeScript compiler API.
Paths, imports, consumers and signatures are a snapshot of this checkout. Static imports do not prove a route is reachable. Browser-only behavior is recorded in [verification](10-TESTING-AND-VERIFICATION.md). No tests ran to generate this map.

The “test references” include direct and one-hop static imports. A blank entry is not evidence that coverage is absent. See [architecture](02-ARCHITECTURE.md) for cross-module ownership and [scientific context](05-SCIENTIFIC-CONTEXT.md) for numerical rules.

## src

### [`src/App.tsx`](../src/App.tsx)

Mounts the configured router provider.

- **Internal dependencies** [`src/app/router.tsx`](../src/app/router.tsx)
- **External imports** `react-router-dom`
- **Consumers** [`src/main.tsx`](../src/main.tsx)
- **Public declarations**

```ts
function App(): Element;
```

## src/app

### [`src/app/navigation.ts`](../src/app/navigation.ts)

Source module for navigation. Its public declarations and direct dependencies are listed below.

- **External imports** `lucide-react`
- **Consumers** [`src/app/router.tsx`](../src/app/router.tsx), [`src/components/Header/Header.tsx`](../src/components/Header/Header.tsx), [`src/components/Sidebar/Sidebar.tsx`](../src/components/Sidebar/Sidebar.tsx), [`src/pages/OverviewPage/OverviewPage.tsx`](../src/pages/OverviewPage/OverviewPage.tsx), [`src/pages/WorkspacePage/WorkspacePage.tsx`](../src/pages/WorkspacePage/WorkspacePage.tsx)
- **Public declarations**

```ts
interface NavigationItem
interface NavigationGroup
const navigation: NavigationGroup[]
```

### [`src/app/router.tsx`](../src/app/router.tsx)

React view for router. Consumes the modules and stores listed below.

- **Internal dependencies** [`src/layouts/AppLayout/AppLayout.tsx`](../src/layouts/AppLayout/AppLayout.tsx), [`src/pages/OverviewPage/OverviewPage.tsx`](../src/pages/OverviewPage/OverviewPage.tsx), [`src/pages/WorkspacePage/WorkspacePage.tsx`](../src/pages/WorkspacePage/WorkspacePage.tsx), [`src/pages/SoundPage/SoundPage.tsx`](../src/pages/SoundPage/SoundPage.tsx), [`src/pages/TheoryPage/TheoryPage.tsx`](../src/pages/TheoryPage/TheoryPage.tsx), [`src/pages/GeometryPage/GeometryPage.tsx`](../src/pages/GeometryPage/GeometryPage.tsx), [`src/pages/MathematicsPage/MathematicsPage.tsx`](../src/pages/MathematicsPage/MathematicsPage.tsx), [`src/pages/ComposerPage/ComposerPage.tsx`](../src/pages/ComposerPage/ComposerPage.tsx), [`src/pages/PianoRollPage/PianoRollPage.tsx`](../src/pages/PianoRollPage/PianoRollPage.tsx), [`src/pages/NotationPage/NotationPage.tsx`](../src/pages/NotationPage/NotationPage.tsx), [`src/app/navigation.ts`](../src/app/navigation.ts)
- **External imports** `react-router-dom`
- **Consumers** [`src/App.tsx`](../src/App.tsx)
- **Public declarations**

```ts
const router: Router$1;
```

## src/assets

### [`src/assets/hero.png`](../src/assets/hero.png)

Retained hero asset. No static source import was found.

### [`src/assets/vite.svg`](../src/assets/vite.svg)

Retained vite asset. No static source import was found.

## src/components

### [`src/components/Header/Header.scss`](../src/components/Header/Header.scss)

SCSS selectors and styles for header. Consumed by the listed application entry or component.

- **Consumers** [`src/components/Header/Header.tsx`](../src/components/Header/Header.tsx)

### [`src/components/Header/Header.tsx`](../src/components/Header/Header.tsx)

React view for header. Consumes the modules and stores listed below.

- **Internal dependencies** [`src/app/navigation.ts`](../src/app/navigation.ts), [`src/stores/project.store.ts`](../src/stores/project.store.ts), [`src/components/Header/Header.scss`](../src/components/Header/Header.scss)
- **External imports** `react-router-dom`, `lucide-react`
- **Consumers** [`src/layouts/AppLayout/AppLayout.tsx`](../src/layouts/AppLayout/AppLayout.tsx)
- **Public declarations**

```ts
function Header(): Element;
```

- **Hooks used** `useProjectStore`

### [`src/components/Sidebar/Sidebar.scss`](../src/components/Sidebar/Sidebar.scss)

SCSS selectors and styles for sidebar. Consumed by the listed application entry or component.

- **Consumers** [`src/components/Sidebar/Sidebar.tsx`](../src/components/Sidebar/Sidebar.tsx)

### [`src/components/Sidebar/Sidebar.tsx`](../src/components/Sidebar/Sidebar.tsx)

React view for sidebar. Consumes the modules and stores listed below.

- **Internal dependencies** [`src/app/navigation.ts`](../src/app/navigation.ts), [`src/components/Sidebar/Sidebar.scss`](../src/components/Sidebar/Sidebar.scss)
- **External imports** `react-router-dom`, `lucide-react`
- **Consumers** [`src/layouts/AppLayout/AppLayout.tsx`](../src/layouts/AppLayout/AppLayout.tsx)
- **Public declarations**

```ts
function Sidebar(): Element;
```

### [`src/components/StatusBar/StatusBar.scss`](../src/components/StatusBar/StatusBar.scss)

SCSS selectors and styles for status bar. Consumed by the listed application entry or component.

- **Consumers** [`src/components/StatusBar/StatusBar.tsx`](../src/components/StatusBar/StatusBar.tsx)

### [`src/components/StatusBar/StatusBar.tsx`](../src/components/StatusBar/StatusBar.tsx)

React view for status bar. Consumes the modules and stores listed below.

- **Internal dependencies** [`src/stores/project.store.ts`](../src/stores/project.store.ts), [`src/stores/audio.store.ts`](../src/stores/audio.store.ts), [`src/components/StatusBar/StatusBar.scss`](../src/components/StatusBar/StatusBar.scss)
- **Consumers** [`src/layouts/AppLayout/AppLayout.tsx`](../src/layouts/AppLayout/AppLayout.tsx)
- **Public declarations**

```ts
function StatusBar(): Element;
```

- **Hooks used** `useProjectStore`, `useAudioStore`

### [`src/components/Transport/Transport.scss`](../src/components/Transport/Transport.scss)

SCSS selectors and styles for transport. Consumed by the listed application entry or component.

- **Consumers** [`src/components/Transport/Transport.tsx`](../src/components/Transport/Transport.tsx)

### [`src/components/Transport/Transport.tsx`](../src/components/Transport/Transport.tsx)

React view for transport. Consumes the modules and stores listed below.

- **Internal dependencies** [`src/stores/project.store.ts`](../src/stores/project.store.ts), [`src/stores/audio.store.ts`](../src/stores/audio.store.ts), [`src/stores/composition.store.ts`](../src/stores/composition.store.ts), [`src/stores/sequencer.store.ts`](../src/stores/sequencer.store.ts), [`src/engines/audio/constants.ts`](../src/engines/audio/constants.ts), [`src/components/Transport/Transport.scss`](../src/components/Transport/Transport.scss)
- **External imports** `lucide-react`, `react-router-dom`
- **Consumers** [`src/layouts/AppLayout/AppLayout.tsx`](../src/layouts/AppLayout/AppLayout.tsx)
- **Public declarations**

```ts
function Transport(): Element;
```

- **Hooks used** `useProjectStore`, `useAudioStore`, `useSequencerStore`, `useCompositionStore`

## src/core

### [`src/core/composition/composition.ts`](../src/core/composition/composition.ts)

Constructs and validates canonical notes/tracks, derives effective extent and slices audible scheduled events. Beat times use quarter-note beats. Seek into a held event clips the remaining duration and retains original Hz and IDs.

- **Internal dependencies** [`src/core/composition/scoreEdit.ts`](../src/core/composition/scoreEdit.ts), [`src/core/types/composition.types.ts`](../src/core/types/composition.types.ts), [`src/core/types/music.types.ts`](../src/core/types/music.types.ts), [`src/core/music/notes.ts`](../src/core/music/notes.ts)
- **Consumers** [`src/engines/audio/Sequencer.ts`](../src/engines/audio/Sequencer.ts), [`src/features/composer/Timeline.tsx`](../src/features/composer/Timeline.tsx), [`src/features/piano-roll/PianoRoll.tsx`](../src/features/piano-roll/PianoRoll.tsx), [`src/pages/NotationPage/NotationPage.tsx`](../src/pages/NotationPage/NotationPage.tsx), [`src/stores/composition.store.ts`](../src/stores/composition.store.ts), [`src/stores/sequencer.store.ts`](../src/stores/sequencer.store.ts)
- **Test references** [`src/tests/composition.test.ts`](../src/tests/composition.test.ts), [`src/tests/fixtures/pianoGrandStaff.ts`](../src/tests/fixtures/pianoGrandStaff.ts), [`src/tests/mathematicsTransfer.test.ts`](../src/tests/mathematicsTransfer.test.ts), [`src/tests/notationNavigation.test.ts`](../src/tests/notationNavigation.test.ts), [`src/tests/notationSelectionIntegration.test.ts`](../src/tests/notationSelectionIntegration.test.ts), [`src/tests/notationSynchronizationPlayback.test.ts`](../src/tests/notationSynchronizationPlayback.test.ts), [`src/tests/scoreEditDraft.test.ts`](../src/tests/scoreEditDraft.test.ts), [`src/tests/scoreEditHistoryIntegration.test.ts`](../src/tests/scoreEditHistoryIntegration.test.ts), [`src/tests/scoreEditRecovery.test.ts`](../src/tests/scoreEditRecovery.test.ts), [`src/tests/scoreEditSynchronization.test.ts`](../src/tests/scoreEditSynchronization.test.ts), [`src/tests/scoreEditTransaction.test.ts`](../src/tests/scoreEditTransaction.test.ts), [`src/tests/sequencer.integration.test.ts`](../src/tests/sequencer.integration.test.ts)
- **Public declarations**

```ts
function createTrack(index?: number): Track;
function createComposition(): Composition;
function createCompositionNote(
  trackId: string,
  frequency: number,
  startBeat: number,
  durationBeats?: number,
  velocity?: number,
): NoteEvent;
function getAudibleTracks(tracks: readonly Track[]): Track[];
function getCompositionLength(composition: Composition): number;
function snapBeat(beat: number, grid: number): number;
function getScheduledNotes(
  composition: Composition,
  fromBeat?: number,
  toBeat?: number,
): ScheduledNote[];
```

### [`src/core/composition/generators.ts`](../src/core/composition/generators.ts)

Converts generator-specific numeric and geometric sequences into musical sequences for the Mathematics Laboratory. Domain generators are independent of React and audio.

- **Internal dependencies** [`src/core/mathematics/constants.ts`](../src/core/mathematics/constants.ts), [`src/core/mathematics/fibonacci.ts`](../src/core/mathematics/fibonacci.ts), [`src/core/geometry/spiral.ts`](../src/core/geometry/spiral.ts)
- **Consumers** [`src/pages/MathematicsPage/MathematicsPage.tsx`](../src/pages/MathematicsPage/MathematicsPage.tsx)
- **Test references** [`src/tests/generators.test.ts`](../src/tests/generators.test.ts)
- **Public declarations**

```ts
type GeneratorType
interface GeneratorOptions
function foldFrequency(frequency: number, reference: number): number
function generateFrequencies({ type, reference, count, foldOctaves, period, logisticRate, logisticSeed, }: GeneratorOptions): number[]
```

### [`src/core/composition/hybrid.ts`](../src/core/composition/hybrid.ts)

Source module for hybrid. Its public declarations and direct dependencies are listed below.

- **Consumers** [`src/pages/MathematicsPage/MathematicsPage.tsx`](../src/pages/MathematicsPage/MathematicsPage.tsx)
- **Test references** [`src/tests/generators.test.ts`](../src/tests/generators.test.ts)
- **Public declarations**

```ts
function blendFrequencies(classical: number, mathematical: number, weight: number): number;
function blendSequences(
  classical: readonly number[],
  mathematical: readonly number[],
  weight: number,
): number[];
```

### [`src/core/composition/quantization.ts`](../src/core/composition/quantization.ts)

Source module for quantization. Its public declarations and direct dependencies are listed below.

- **Internal dependencies** [`src/core/music/frequency.ts`](../src/core/music/frequency.ts)
- **Consumers** [`src/pages/MathematicsPage/MathematicsPage.tsx`](../src/pages/MathematicsPage/MathematicsPage.tsx)
- **Test references** [`src/tests/generators.test.ts`](../src/tests/generators.test.ts)
- **Public declarations**

```ts
const QUANTIZATION_SCALES: see source declaration
type QuantizationScale
function quantizeMidi(midi: number, rootMidi: number, intervals: readonly number[]): number
function quantizeFrequency(frequency: number, rootMidi: number, scale: "chromatic" | "major" | "minor" | "harmonicMinor" | "majorPentatonic" | "minorPentatonic" | "dorian" | "phrygian"): number
function quantizeSequence(frequencies: readonly number[], rootMidi: number, scale: "chromatic" | "major" | "minor" | "harmonicMinor" | "majorPentatonic" | "minorPentatonic" | "dorian" | "phrygian"): number[]
```

### [`src/core/composition/rhythm.ts`](../src/core/composition/rhythm.ts)

Source module for rhythm. Its public declarations and direct dependencies are listed below.

- **Consumers** [`src/pages/MathematicsPage/MathematicsPage.tsx`](../src/pages/MathematicsPage/MathematicsPage.tsx)
- **Test references** [`src/tests/generators.test.ts`](../src/tests/generators.test.ts)
- **Public declarations**

```ts
function generateEuclideanRhythm(steps: number, pulses: number, rotation?: number): boolean[];
```

### [`src/core/composition/scoreEdit.ts`](../src/core/composition/scoreEdit.ts)

Parses complete finite numeric input and validates canonical edit values. Grid is opt-in, anchored at zero and rounds to the nearest multiple. Strict positivity of duration is checked after snapping. Validated event ends must also be finite.

- **Consumers** [`src/core/composition/composition.ts`](../src/core/composition/composition.ts), [`src/features/notation/ScoreNoteInspector.tsx`](../src/features/notation/ScoreNoteInspector.tsx), [`src/features/notation/useScoreEditor.ts`](../src/features/notation/useScoreEditor.ts), [`src/stores/composition.store.ts`](../src/stores/composition.store.ts)
- **Test references** [`src/tests/composition.test.ts`](../src/tests/composition.test.ts), [`src/tests/fixtures/pianoGrandStaff.ts`](../src/tests/fixtures/pianoGrandStaff.ts), [`src/tests/mathematicsTransfer.test.ts`](../src/tests/mathematicsTransfer.test.ts), [`src/tests/notationNavigation.test.ts`](../src/tests/notationNavigation.test.ts), [`src/tests/notationSelectionIntegration.test.ts`](../src/tests/notationSelectionIntegration.test.ts), [`src/tests/notationSynchronizationPlayback.test.ts`](../src/tests/notationSynchronizationPlayback.test.ts), [`src/tests/scoreEditDraft.test.ts`](../src/tests/scoreEditDraft.test.ts), [`src/tests/scoreEditHistoryIntegration.test.ts`](../src/tests/scoreEditHistoryIntegration.test.ts), [`src/tests/scoreEditInteraction.test.ts`](../src/tests/scoreEditInteraction.test.ts), [`src/tests/scoreEditRecovery.test.ts`](../src/tests/scoreEditRecovery.test.ts), [`src/tests/scoreEditSynchronization.test.ts`](../src/tests/scoreEditSynchronization.test.ts), [`src/tests/scoreEditTransaction.test.ts`](../src/tests/scoreEditTransaction.test.ts), [`src/tests/scoreEditValues.test.ts`](../src/tests/scoreEditValues.test.ts), [`src/tests/sequencer.integration.test.ts`](../src/tests/sequencer.integration.test.ts)
- **Public declarations**

```ts
interface ScoreValues
function scoreNumber(text: string): number | undefined
function scoreTiming(value: number, grid?: number | undefined): number | undefined
function validateNoteValues({ frequency, startBeat, durationBeats, velocity }: ScoreValues): string | undefined
function validateScoreValues(values: ScoreValues): string | undefined
```

### [`src/core/composition/sequence.ts`](../src/core/composition/sequence.ts)

Source module for sequence. Its public declarations and direct dependencies are listed below.

- **Internal dependencies** [`src/core/types/music.types.ts`](../src/core/types/music.types.ts), [`src/core/music/notes.ts`](../src/core/music/notes.ts)
- **Consumers** [`src/pages/MathematicsPage/MathematicsPage.tsx`](../src/pages/MathematicsPage/MathematicsPage.tsx)
- **Test references** [`src/tests/generators.test.ts`](../src/tests/generators.test.ts)
- **Public declarations**

```ts
interface SequenceOptions
function createNoteSequence(frequencies: readonly number[], { durationBeats, velocity, trackId, rhythm }?: SequenceOptions): NoteEvent[]
function beatsToSeconds(beats: number, bpm: number): number
```

### [`src/core/geometry/angleSequence.ts`](../src/core/geometry/angleSequence.ts)

Source module for angle sequence. Its public declarations and direct dependencies are listed below.

- **Internal dependencies** [`src/core/mathematics/angles.ts`](../src/core/mathematics/angles.ts), [`src/core/geometry/noteClock.ts`](../src/core/geometry/noteClock.ts), [`src/core/music/notes.ts`](../src/core/music/notes.ts)
- **Consumers** [`src/features/geometry/AngleGenerator.tsx`](../src/features/geometry/AngleGenerator.tsx)
- **Test references** [`src/tests/geometry.test.ts`](../src/tests/geometry.test.ts)
- **Public declarations**

```ts
function generateAngleSequence(
  reference: number,
  stepAngle: number,
  count: number,
  foldOctaves?: boolean,
): { index: number; angle: number; clockAngle: number; frequency: number; pitch: Pitch }[];
```

### [`src/core/geometry/chordGeometry.ts`](../src/core/geometry/chordGeometry.ts)

Source module for chord geometry. Its public declarations and direct dependencies are listed below.

- **Internal dependencies** [`src/core/geometry/noteClock.ts`](../src/core/geometry/noteClock.ts)
- **Consumers** [`src/features/geometry/NoteClock.tsx`](../src/features/geometry/NoteClock.tsx)
- **Test references** [`src/tests/geometry.test.ts`](../src/tests/geometry.test.ts)
- **Public declarations**

```ts
function getChordGeometry(
  frequencies: readonly number[],
  reference?: number,
  radius?: number,
): { x: number; y: number; frequency: number; angle: number }[];
```

### [`src/core/geometry/lissajous.ts`](../src/core/geometry/lissajous.ts)

Source module for lissajous. Its public declarations and direct dependencies are listed below.

- **Internal dependencies** [`src/core/mathematics/constants.ts`](../src/core/mathematics/constants.ts)
- **Consumers** [`src/features/geometry/LissajousView.tsx`](../src/features/geometry/LissajousView.tsx)
- **Test references** [`src/tests/geometry.test.ts`](../src/tests/geometry.test.ts)
- **Public declarations**

```ts
function generateLissajous(
  ratioX: number,
  ratioY: number,
  phase?: number,
  samples?: number,
  cycles?: number,
): { x: number; y: number }[];
```

### [`src/core/geometry/noteClock.ts`](../src/core/geometry/noteClock.ts)

Source module for note clock. Its public declarations and direct dependencies are listed below.

- **Internal dependencies** [`src/core/mathematics/angles.ts`](../src/core/mathematics/angles.ts), [`src/core/types/music.types.ts`](../src/core/types/music.types.ts)
- **Consumers** [`src/core/geometry/angleSequence.ts`](../src/core/geometry/angleSequence.ts), [`src/core/geometry/chordGeometry.ts`](../src/core/geometry/chordGeometry.ts), [`src/core/music/harmonics.ts`](../src/core/music/harmonics.ts), [`src/features/frequency/FrequencyConverter.tsx`](../src/features/frequency/FrequencyConverter.tsx), [`src/features/geometry/AngleGenerator.tsx`](../src/features/geometry/AngleGenerator.tsx), [`src/features/geometry/HarmonicGeometry.tsx`](../src/features/geometry/HarmonicGeometry.tsx), [`src/features/geometry/NoteClock.tsx`](../src/features/geometry/NoteClock.tsx), [`src/features/piano-roll/NoteInspector.tsx`](../src/features/piano-roll/NoteInspector.tsx)
- **Test references** [`src/tests/core.test.ts`](../src/tests/core.test.ts), [`src/tests/geometry.test.ts`](../src/tests/geometry.test.ts)
- **Public declarations**

```ts
function frequencyToAngle(frequency: number, reference?: number): number;
function angleToFrequency(angle: number, reference?: number): number;
function frequencyToClockAngle(frequency: number, reference?: number): number;
function midiToClockAngle(midi: number, referenceMidi?: number): number;
function clockAngleToPoint(angle: number, radius?: number): Point2D;
```

### [`src/core/geometry/spiral.ts`](../src/core/geometry/spiral.ts)

Source module for spiral. Its public declarations and direct dependencies are listed below.

- **Internal dependencies** [`src/core/mathematics/constants.ts`](../src/core/mathematics/constants.ts), [`src/core/types/music.types.ts`](../src/core/types/music.types.ts)
- **Consumers** [`src/core/composition/generators.ts`](../src/core/composition/generators.ts), [`src/features/geometry/SpiralView.tsx`](../src/features/geometry/SpiralView.tsx)
- **Test references** [`src/tests/core.test.ts`](../src/tests/core.test.ts), [`src/tests/generators.test.ts`](../src/tests/generators.test.ts)
- **Public declarations**

```ts
function musicalSpiralRadius(theta: number, initialRadius?: number): number;
function goldenSpiralRadius(theta: number, initialRadius?: number): number;
function polarToCartesian(radius: number, theta: number): Point2D;
function musicalSpiralPoint(theta: number, initialRadius?: number): Point2D;
function goldenSpiralPoint(theta: number, initialRadius?: number): Point2D;
function spiralIntersectionRatio(): number;
function spiralIntersectionFrequency(index: number, reference?: number): number;
```

### [`src/core/mathematics/angles.ts`](../src/core/mathematics/angles.ts)

Source module for angles. Its public declarations and direct dependencies are listed below.

- **Consumers** [`src/core/geometry/angleSequence.ts`](../src/core/geometry/angleSequence.ts), [`src/core/geometry/noteClock.ts`](../src/core/geometry/noteClock.ts), [`src/core/music/harmonics.ts`](../src/core/music/harmonics.ts)
- **Test references** [`src/tests/core.test.ts`](../src/tests/core.test.ts), [`src/tests/geometry.test.ts`](../src/tests/geometry.test.ts)
- **Public declarations**

```ts
function degreesToRadians(degrees: number): number;
function radiansToDegrees(radians: number): number;
function normalizeDegrees(degrees: number): number;
function normalizeRadians(radians: number): number;
function angularDistance(from: number, to: number): number;
```

### [`src/core/mathematics/constants.ts`](../src/core/mathematics/constants.ts)

Source module for constants. Its public declarations and direct dependencies are listed below.

- **Consumers** [`src/core/composition/generators.ts`](../src/core/composition/generators.ts), [`src/core/geometry/lissajous.ts`](../src/core/geometry/lissajous.ts), [`src/core/geometry/spiral.ts`](../src/core/geometry/spiral.ts), [`src/features/geometry/AngleGenerator.tsx`](../src/features/geometry/AngleGenerator.tsx), [`src/features/geometry/LissajousView.tsx`](../src/features/geometry/LissajousView.tsx), [`src/features/geometry/SpiralView.tsx`](../src/features/geometry/SpiralView.tsx)
- **Test references** [`src/tests/core.test.ts`](../src/tests/core.test.ts), [`src/tests/generators.test.ts`](../src/tests/generators.test.ts), [`src/tests/geometry.test.ts`](../src/tests/geometry.test.ts)
- **Public declarations**

```ts
const PI: number;
const TAU: number;
const PHI: number;
const GOLDEN_ANGLE: number;
const GOLDEN_ANGLE_RADIANS: number;
const GOLDEN_INTERVAL_CENTS: number;
const GOLDEN_INTERVAL_DEGREES: number;
```

### [`src/core/mathematics/fibonacci.ts`](../src/core/mathematics/fibonacci.ts)

Source module for fibonacci. Its public declarations and direct dependencies are listed below.

- **Consumers** [`src/core/composition/generators.ts`](../src/core/composition/generators.ts)
- **Test references** [`src/tests/core.test.ts`](../src/tests/core.test.ts), [`src/tests/generators.test.ts`](../src/tests/generators.test.ts)
- **Public declarations**

```ts
function fibonacci(count: number): number[];
function fibonacciRatios(count: number): number[];
```

### [`src/core/music/chords.ts`](../src/core/music/chords.ts)

Source module for chords. Its public declarations and direct dependencies are listed below.

- **Internal dependencies** [`src/core/types/theory.types.ts`](../src/core/types/theory.types.ts), [`src/core/music/scales.ts`](../src/core/music/scales.ts)
- **Consumers** [`src/core/music/harmony.ts`](../src/core/music/harmony.ts), [`src/features/theory/TheoryLab/TheoryLab.tsx`](../src/features/theory/TheoryLab/TheoryLab.tsx)
- **Test references** [`src/tests/theory.test.ts`](../src/tests/theory.test.ts)
- **Public declarations**

```ts
const CHORD_INTERVALS: Record<Exclude<ChordType, 'unknown'>, readonly number[]>;
const CHORD_SUFFIXES: Record<ChordType, string>;
function identifyChordType(intervals: readonly number[]): ChordType;
function invertChord(midiNotes: readonly number[], inversion: number): number[];
function createChord(
  rootMidi: number,
  type:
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
    | 'augmentedMajor7',
  inversion?: number,
): Chord;
```

### [`src/core/music/circleOfFifths.ts`](../src/core/music/circleOfFifths.ts)

Source module for circle of fifths. Its public declarations and direct dependencies are listed below.

- **Internal dependencies** [`src/core/music/scales.ts`](../src/core/music/scales.ts)
- **Consumers** [`src/features/theory/CircleOfFifths/CircleOfFifths.tsx`](../src/features/theory/CircleOfFifths/CircleOfFifths.tsx)
- **Test references** [`src/tests/theory.test.ts`](../src/tests/theory.test.ts)
- **Public declarations**

```ts
const CIRCLE_OF_FIFTHS: {
  index: number;
  major: string;
  minor: string;
  majorPitchClass: number;
  minorPitchClass: number;
  angle: number;
}[];
function getDominant(pitchClass: number): number;
function getSubdominant(pitchClass: number): number;
function getCircleDistance(first: number, second: number): number;
```

### [`src/core/music/constants.ts`](../src/core/music/constants.ts)

Source module for constants. Its public declarations and direct dependencies are listed below.

- **Internal dependencies** [`src/core/types/music.types.ts`](../src/core/types/music.types.ts)
- **Consumers** [`src/core/music/frequency.ts`](../src/core/music/frequency.ts), [`src/core/music/notes.ts`](../src/core/music/notes.ts), [`src/features/notation/ScoreNoteInspector.tsx`](../src/features/notation/ScoreNoteInspector.tsx)
- **Test references** [`src/tests/core.test.ts`](../src/tests/core.test.ts), [`src/tests/fixtures/pianoGrandStaff.ts`](../src/tests/fixtures/pianoGrandStaff.ts), [`src/tests/notation.test.ts`](../src/tests/notation.test.ts), [`src/tests/notationEngine.test.ts`](../src/tests/notationEngine.test.ts), [`src/tests/pianoNotationRendering.test.ts`](../src/tests/pianoNotationRendering.test.ts), [`src/tests/pianoStaffProjection.test.ts`](../src/tests/pianoStaffProjection.test.ts), [`src/tests/scoreEditInteraction.test.ts`](../src/tests/scoreEditInteraction.test.ts), [`src/tests/scoreEditValues.test.ts`](../src/tests/scoreEditValues.test.ts), [`src/tests/tablature.test.ts`](../src/tests/tablature.test.ts)
- **Public declarations**

```ts
const NOTE_NAMES: readonly NoteName[];
const DEFAULT_TUNING: Readonly<Tuning>;
const SEMITONES_PER_OCTAVE: 12;
const CENTS_PER_OCTAVE: 1200;
const CENTS_PER_SEMITONE: 100;
const MIN_MIDI: 0;
const MAX_MIDI: 127;
```

### [`src/core/music/frequency.ts`](../src/core/music/frequency.ts)

Source module for frequency. Its public declarations and direct dependencies are listed below.

- **Internal dependencies** [`src/core/music/constants.ts`](../src/core/music/constants.ts), [`src/core/types/music.types.ts`](../src/core/types/music.types.ts)
- **Consumers** [`src/core/composition/quantization.ts`](../src/core/composition/quantization.ts), [`src/core/music/intervals.ts`](../src/core/music/intervals.ts), [`src/core/music/notes.ts`](../src/core/music/notes.ts), [`src/core/music/quantization.ts`](../src/core/music/quantization.ts), [`src/core/music/scales.ts`](../src/core/music/scales.ts), [`src/core/notation/pianoStaffProjection.ts`](../src/core/notation/pianoStaffProjection.ts), [`src/features/frequency/FrequencyConverter.tsx`](../src/features/frequency/FrequencyConverter.tsx), [`src/features/geometry/NoteClock.tsx`](../src/features/geometry/NoteClock.tsx), [`src/features/notation/ScoreNoteInspector.tsx`](../src/features/notation/ScoreNoteInspector.tsx), [`src/features/piano-roll/PianoRoll.tsx`](../src/features/piano-roll/PianoRoll.tsx), [`src/features/sound/PianoKeyboard/PianoKeyboard.tsx`](../src/features/sound/PianoKeyboard/PianoKeyboard.tsx), [`src/features/theory/TheoryLab/TheoryLab.tsx`](../src/features/theory/TheoryLab/TheoryLab.tsx), [`src/pages/MathematicsPage/MathematicsPage.tsx`](../src/pages/MathematicsPage/MathematicsPage.tsx)
- **Test references** [`src/tests/core.test.ts`](../src/tests/core.test.ts), [`src/tests/fixtures/pianoGrandStaff.ts`](../src/tests/fixtures/pianoGrandStaff.ts), [`src/tests/generators.test.ts`](../src/tests/generators.test.ts), [`src/tests/notation.test.ts`](../src/tests/notation.test.ts), [`src/tests/notationEngine.test.ts`](../src/tests/notationEngine.test.ts), [`src/tests/pianoNotationRendering.test.ts`](../src/tests/pianoNotationRendering.test.ts), [`src/tests/pianoStaffProjection.test.ts`](../src/tests/pianoStaffProjection.test.ts), [`src/tests/scoreEditInteraction.test.ts`](../src/tests/scoreEditInteraction.test.ts), [`src/tests/scoreEditValues.test.ts`](../src/tests/scoreEditValues.test.ts), [`src/tests/tablature.test.ts`](../src/tests/tablature.test.ts), [`src/tests/theory.test.ts`](../src/tests/theory.test.ts)
- **Public declarations**

```ts
function midiToFrequency(midi: number): number;
function frequencyToMidi(frequency: number): number;
function stepToFrequency(step: number, tuning?: Tuning): number;
function frequencyToStep(frequency: number, tuning?: Tuning): number;
function transposeFrequency(frequency: number, semitones: number): number;
function frequencyRatio(from: number, to: number): number;
function ratioToCents(ratio: number): number;
function centsToRatio(cents: number): number;
```

### [`src/core/music/harmonics.ts`](../src/core/music/harmonics.ts)

Source module for harmonics. Its public declarations and direct dependencies are listed below.

- **Internal dependencies** [`src/core/music/notes.ts`](../src/core/music/notes.ts), [`src/core/geometry/noteClock.ts`](../src/core/geometry/noteClock.ts), [`src/core/mathematics/angles.ts`](../src/core/mathematics/angles.ts)
- **Consumers** [`src/features/geometry/HarmonicGeometry.tsx`](../src/features/geometry/HarmonicGeometry.tsx)
- **Test references** [`src/tests/core.test.ts`](../src/tests/core.test.ts)
- **Public declarations**

```ts
function generateHarmonics(
  fundamental: number,
  count?: number,
): {
  harmonic: number;
  frequency: number;
  ratio: number;
  amplitude: number;
  angle: number;
  clockAngle: number;
  pitch: Pitch;
}[];
```

### [`src/core/music/harmony.ts`](../src/core/music/harmony.ts)

Source module for harmony. Its public declarations and direct dependencies are listed below.

- **Internal dependencies** [`src/core/types/theory.types.ts`](../src/core/types/theory.types.ts), [`src/core/music/scales.ts`](../src/core/music/scales.ts), [`src/core/music/chords.ts`](../src/core/music/chords.ts)
- **Consumers** [`src/core/music/progressions.ts`](../src/core/music/progressions.ts), [`src/features/theory/TheoryLab/TheoryLab.tsx`](../src/features/theory/TheoryLab/TheoryLab.tsx)
- **Test references** [`src/tests/theory.test.ts`](../src/tests/theory.test.ts)
- **Public declarations**

```ts
function getRomanNumeral(degree: number, type: ChordType): string;
function buildDiatonicChord(
  rootMidi: number,
  scaleType: ScaleType,
  degree: number,
  size?: 3 | 4,
): DiatonicChord;
function buildDiatonicHarmony(
  rootMidi: number,
  scaleType: ScaleType,
  size?: 3 | 4,
): DiatonicChord[];
```

### [`src/core/music/intervals.ts`](../src/core/music/intervals.ts)

Source module for intervals. Its public declarations and direct dependencies are listed below.

- **Internal dependencies** [`src/core/music/frequency.ts`](../src/core/music/frequency.ts), [`src/core/types/music.types.ts`](../src/core/types/music.types.ts)
- **Test references** [`src/tests/core.test.ts`](../src/tests/core.test.ts)
- **Public declarations**

```ts
function getInterval(from: number, to: number): MusicalInterval;
function semitonesToRatio(semitones: number): number;
function ratioToSemitones(ratio: number): number;
function invertRatio(ratio: number): number;
```

### [`src/core/music/keys.ts`](../src/core/music/keys.ts)

Source module for keys. Its public declarations and direct dependencies are listed below.

- **Internal dependencies** [`src/core/types/theory.types.ts`](../src/core/types/theory.types.ts), [`src/core/music/scales.ts`](../src/core/music/scales.ts)
- **Test references** [`src/tests/theory.test.ts`](../src/tests/theory.test.ts)
- **Public declarations**

```ts
function createKey(rootMidi: number, type: 'major' | 'minor'): MusicalKey;
function isNoteInKey(midi: number, key: MusicalKey): boolean;
function getRelativeKey(key: MusicalKey): MusicalKey;
function getParallelKey(key: MusicalKey): MusicalKey;
```

### [`src/core/music/notes.ts`](../src/core/music/notes.ts)

Source module for notes. Its public declarations and direct dependencies are listed below.

- **Internal dependencies** [`src/core/music/constants.ts`](../src/core/music/constants.ts), [`src/core/music/frequency.ts`](../src/core/music/frequency.ts), [`src/core/types/music.types.ts`](../src/core/types/music.types.ts)
- **Consumers** [`src/core/composition/composition.ts`](../src/core/composition/composition.ts), [`src/core/composition/sequence.ts`](../src/core/composition/sequence.ts), [`src/core/geometry/angleSequence.ts`](../src/core/geometry/angleSequence.ts), [`src/core/music/harmonics.ts`](../src/core/music/harmonics.ts), [`src/core/music/scales.ts`](../src/core/music/scales.ts), [`src/core/notation/pitch.ts`](../src/core/notation/pitch.ts), [`src/features/frequency/FrequencyConverter.tsx`](../src/features/frequency/FrequencyConverter.tsx), [`src/features/geometry/NoteClock.tsx`](../src/features/geometry/NoteClock.tsx), [`src/features/geometry/SpiralView.tsx`](../src/features/geometry/SpiralView.tsx), [`src/features/notation/ScoreNoteInspector.tsx`](../src/features/notation/ScoreNoteInspector.tsx), [`src/features/notation/useScoreEditor.ts`](../src/features/notation/useScoreEditor.ts), [`src/features/piano-roll/PianoRoll.tsx`](../src/features/piano-roll/PianoRoll.tsx), [`src/features/sound/PianoKeyboard/PianoKeyboard.tsx`](../src/features/sound/PianoKeyboard/PianoKeyboard.tsx), [`src/features/sound/SoundLab/SoundLab.tsx`](../src/features/sound/SoundLab/SoundLab.tsx), [`src/pages/NotationPage/NotationPage.tsx`](../src/pages/NotationPage/NotationPage.tsx), [`src/stores/composition.store.ts`](../src/stores/composition.store.ts)
- **Test references** [`src/tests/composition.test.ts`](../src/tests/composition.test.ts), [`src/tests/core.test.ts`](../src/tests/core.test.ts), [`src/tests/fixtures/pianoGrandStaff.ts`](../src/tests/fixtures/pianoGrandStaff.ts), [`src/tests/generators.test.ts`](../src/tests/generators.test.ts), [`src/tests/geometry.test.ts`](../src/tests/geometry.test.ts), [`src/tests/mathematicsTransfer.test.ts`](../src/tests/mathematicsTransfer.test.ts), [`src/tests/notation.test.ts`](../src/tests/notation.test.ts), [`src/tests/notationEngine.test.ts`](../src/tests/notationEngine.test.ts), [`src/tests/notationMemberAssociation.test.ts`](../src/tests/notationMemberAssociation.test.ts), [`src/tests/notationNavigation.test.ts`](../src/tests/notationNavigation.test.ts), [`src/tests/notationSelectionIntegration.test.ts`](../src/tests/notationSelectionIntegration.test.ts), [`src/tests/notationSynchronizationPlayback.test.ts`](../src/tests/notationSynchronizationPlayback.test.ts), [`src/tests/scoreEditDraft.test.ts`](../src/tests/scoreEditDraft.test.ts), [`src/tests/scoreEditHistoryIntegration.test.ts`](../src/tests/scoreEditHistoryIntegration.test.ts), [`src/tests/scoreEditInteraction.test.ts`](../src/tests/scoreEditInteraction.test.ts), [`src/tests/scoreEditRecovery.test.ts`](../src/tests/scoreEditRecovery.test.ts), [`src/tests/scoreEditSynchronization.test.ts`](../src/tests/scoreEditSynchronization.test.ts), [`src/tests/scoreEditTransaction.test.ts`](../src/tests/scoreEditTransaction.test.ts), [`src/tests/sequencer.integration.test.ts`](../src/tests/sequencer.integration.test.ts), [`src/tests/tablature.test.ts`](../src/tests/tablature.test.ts), [`src/tests/theory.test.ts`](../src/tests/theory.test.ts)
- **Public declarations**

```ts
function midiToNote(midi: number): { note: NoteName; octave: number };
function noteToMidi(note: NoteName, octave: number): number;
function noteToFrequency(note: NoteName, octave: number): number;
function frequencyToPitch(frequency: number): Pitch;
function createPitch(note: NoteName, octave: number, cents?: number): Pitch;
```

### [`src/core/music/progressions.ts`](../src/core/music/progressions.ts)

Source module for progressions. Its public declarations and direct dependencies are listed below.

- **Internal dependencies** [`src/core/types/theory.types.ts`](../src/core/types/theory.types.ts), [`src/core/music/harmony.ts`](../src/core/music/harmony.ts)
- **Consumers** [`src/features/theory/TheoryLab/TheoryLab.tsx`](../src/features/theory/TheoryLab/TheoryLab.tsx)
- **Test references** [`src/tests/theory.test.ts`](../src/tests/theory.test.ts)
- **Public declarations**

```ts
const PROGRESSIONS: { pop: { name: string; degrees: number[]; }; emotional: { name: string; degrees: number[]; }; classical: { name: string; degrees: number[]; }; jazz: { name: string; degrees: number[]; }; minorPop: { name: string; degrees: number[]; }; andalusian: { ...; }; }
type ProgressionType
function createProgression(rootMidi: number, scaleType: ScaleType, degrees: readonly number[], size?: 3 | 4): DiatonicChord[]
```

### [`src/core/music/quantization.ts`](../src/core/music/quantization.ts)

Source module for quantization. Its public declarations and direct dependencies are listed below.

- **Internal dependencies** [`src/core/types/theory.types.ts`](../src/core/types/theory.types.ts), [`src/core/music/frequency.ts`](../src/core/music/frequency.ts), [`src/core/music/scales.ts`](../src/core/music/scales.ts)
- **Consumers** [`src/features/theory/TheoryLab/TheoryLab.tsx`](../src/features/theory/TheoryLab/TheoryLab.tsx)
- **Test references** [`src/tests/theory.test.ts`](../src/tests/theory.test.ts)
- **Public declarations**

```ts
function quantizeFrequency(
  frequency: number,
  rootMidi: number,
  scaleType: ScaleType,
  referenceFrequency?: number,
): QuantizationResult;
function blendFrequencies(original: number, target: number, strength: number): number;
```

### [`src/core/music/scales.ts`](../src/core/music/scales.ts)

Source module for scales. Its public declarations and direct dependencies are listed below.

- **Internal dependencies** [`src/core/types/theory.types.ts`](../src/core/types/theory.types.ts), [`src/core/music/frequency.ts`](../src/core/music/frequency.ts), [`src/core/music/notes.ts`](../src/core/music/notes.ts)
- **Consumers** [`src/core/music/chords.ts`](../src/core/music/chords.ts), [`src/core/music/circleOfFifths.ts`](../src/core/music/circleOfFifths.ts), [`src/core/music/harmony.ts`](../src/core/music/harmony.ts), [`src/core/music/keys.ts`](../src/core/music/keys.ts), [`src/core/music/quantization.ts`](../src/core/music/quantization.ts), [`src/features/theory/TheoryLab/TheoryLab.tsx`](../src/features/theory/TheoryLab/TheoryLab.tsx)
- **Test references** [`src/tests/theory.test.ts`](../src/tests/theory.test.ts)
- **Public declarations**

```ts
const SCALES: Record<ScaleType, ScaleDefinition>;
function normalizePitchClass(value: number): number;
function createTheoryNote(midi: number): TheoryNote;
function createScale(rootMidi: number, type: ScaleType): Scale;
function getScalePitchClasses(rootMidi: number, type: ScaleType): number[];
function isNoteInScale(midi: number, rootMidi: number, type: ScaleType): boolean;
function getScaleDegreeMidi(rootMidi: number, type: ScaleType, degree: number): number;
```

### [`src/core/music/transposition.ts`](../src/core/music/transposition.ts)

Source module for transposition. Its public declarations and direct dependencies are listed below.

- **Test references** [`src/tests/theory.test.ts`](../src/tests/theory.test.ts)
- **Public declarations**

```ts
function transposeMidi(midi: number, semitones: number): number;
function transposeFrequency(frequency: number, semitones: number): number;
function transposeNotes(notes: readonly number[], semitones: number): number[];
```

### [`src/core/notation/chordFingering.ts`](../src/core/notation/chordFingering.ts)

Searches chord positions with held strings, prior hand position and stretch constraints. Optional required source ID/string/fret constrains feasibility independently of displayed result ranking.

- **Internal dependencies** [`src/core/types/music.types.ts`](../src/core/types/music.types.ts), [`src/core/types/notation.types.ts`](../src/core/types/notation.types.ts), [`src/core/notation/fingering.ts`](../src/core/notation/fingering.ts)
- **Consumers** [`src/core/notation/tablature.ts`](../src/core/notation/tablature.ts)
- **Test references** [`src/tests/scoreEditFingering.test.ts`](../src/tests/scoreEditFingering.test.ts), [`src/tests/tablature.test.ts`](../src/tests/tablature.test.ts)
- **Public declarations**

```ts
interface ChordFingeringOptions
interface ChordFingering
function findChordFingerings(notes: readonly NoteEvent[], tuning: InstrumentTuning, options?: ChordFingeringOptions): ChordFingering[]
```

### [`src/core/notation/duration.ts`](../src/core/notation/duration.ts)

Source module for duration. Its public declarations and direct dependencies are listed below.

- **Internal dependencies** [`src/core/types/notation.types.ts`](../src/core/types/notation.types.ts)
- **Consumers** [`src/core/notation/rhythm.ts`](../src/core/notation/rhythm.ts)
- **Test references** [`src/tests/notation.test.ts`](../src/tests/notation.test.ts), [`src/tests/notationEngine.test.ts`](../src/tests/notationEngine.test.ts), [`src/tests/notationRhythm.test.ts`](../src/tests/notationRhythm.test.ts), [`src/tests/scoreNotationCompatibility.test.ts`](../src/tests/scoreNotationCompatibility.test.ts)
- **Public declarations**

```ts
const NOTATION_DURATIONS: Record<NotationDuration, number>;
function beatsToNotationDuration(beats: number): NotationDuration;
function notationDurationToBeats(duration: NotationDuration): number;
```

### [`src/core/notation/fingering.ts`](../src/core/notation/fingering.ts)

Source module for fingering. Its public declarations and direct dependencies are listed below.

- **Internal dependencies** [`src/core/types/music.types.ts`](../src/core/types/music.types.ts), [`src/core/types/notation.types.ts`](../src/core/types/notation.types.ts)
- **Consumers** [`src/core/notation/chordFingering.ts`](../src/core/notation/chordFingering.ts)
- **Test references** [`src/tests/notation.test.ts`](../src/tests/notation.test.ts), [`src/tests/tablature.test.ts`](../src/tests/tablature.test.ts)
- **Public declarations**

```ts
function getFretPositions(midi: number, tuning: InstrumentTuning): FretPosition[];
function getPositionCost(position: FretPosition, previous: FretPosition | null): number;
function chooseFretPosition(
  positions: readonly FretPosition[],
  previous?: FretPosition | null,
): FretPosition | null;
function generateTablature(notes: readonly NoteEvent[], tuning: InstrumentTuning): TablatureNote[];
```

### [`src/core/notation/measures.ts`](../src/core/notation/measures.ts)

Source module for measures. Its public declarations and direct dependencies are listed below.

- **Internal dependencies** [`src/core/types/music.types.ts`](../src/core/types/music.types.ts), [`src/core/types/notation.types.ts`](../src/core/types/notation.types.ts)
- **Consumers** [`src/core/notation/score.ts`](../src/core/notation/score.ts), [`src/features/notation/StaffNotation/MeasureNavigation.tsx`](../src/features/notation/StaffNotation/MeasureNavigation.tsx), [`src/pages/NotationPage/NotationPage.tsx`](../src/pages/NotationPage/NotationPage.tsx)
- **Test references** [`src/tests/composition.test.ts`](../src/tests/composition.test.ts), [`src/tests/notation.test.ts`](../src/tests/notation.test.ts), [`src/tests/notationEngine.test.ts`](../src/tests/notationEngine.test.ts), [`src/tests/notationMemberAssociation.test.ts`](../src/tests/notationMemberAssociation.test.ts), [`src/tests/notationPlacement.test.ts`](../src/tests/notationPlacement.test.ts), [`src/tests/notationSynchronizationGeometry.test.ts`](../src/tests/notationSynchronizationGeometry.test.ts), [`src/tests/pianoNotationRendering.test.ts`](../src/tests/pianoNotationRendering.test.ts), [`src/tests/pianoStaffProjection.test.ts`](../src/tests/pianoStaffProjection.test.ts), [`src/tests/scoreNotationCompatibility.test.ts`](../src/tests/scoreNotationCompatibility.test.ts), [`src/tests/scorePreparationSession.test.ts`](../src/tests/scorePreparationSession.test.ts), [`src/tests/tablature.test.ts`](../src/tests/tablature.test.ts)
- **Public declarations**

```ts
function getBeatsPerMeasure(timeSignature: readonly [number, number]): number
function splitIntoMeasures(notes: readonly NoteEvent[], lengthBeats: number, timeSignature?: readonly [number, number]): ScoreMeasure[]
interface MeasureRange
function getMeasureRange(index: number, beatsPerMeasure: number, length: number): MeasureRange
```

### [`src/core/notation/pianoStaffProjection.ts`](../src/core/notation/pianoStaffProjection.ts)

Source module for piano staff projection. Its public declarations and direct dependencies are listed below.

- **Internal dependencies** [`src/core/music/frequency.ts`](../src/core/music/frequency.ts), [`src/core/types/notation.types.ts`](../src/core/types/notation.types.ts), [`src/core/notation/score.ts`](../src/core/notation/score.ts), [`src/core/notation/rhythm.ts`](../src/core/notation/rhythm.ts)
- **Consumers** [`src/engines/notation/NotationEngine.ts`](../src/engines/notation/NotationEngine.ts), [`src/pages/NotationPage/NotationPage.tsx`](../src/pages/NotationPage/NotationPage.tsx)
- **Test references** [`src/tests/notationMemberAssociation.test.ts`](../src/tests/notationMemberAssociation.test.ts), [`src/tests/notationSynchronizationGeometry.test.ts`](../src/tests/notationSynchronizationGeometry.test.ts), [`src/tests/pianoNotationRendering.test.ts`](../src/tests/pianoNotationRendering.test.ts), [`src/tests/pianoStaffProjection.test.ts`](../src/tests/pianoStaffProjection.test.ts), [`src/tests/scoreNotationCompatibility.test.ts`](../src/tests/scoreNotationCompatibility.test.ts)
- **Public declarations**

```ts
const DEFAULT_PIANO_SPLIT: 60
interface PianoMeasure
function projectPianoScore(score: PreparedScore, splitMidi?: number): { measures: PianoMeasure[]; diagnostics: Diagnostic[]; continuities: WrittenContinuity[]; classification: PreparationClass; certificationEvidence: CertificationEvidence; localResults: readonly { measureIndex: number; classification: PreparationClass; certificationEvidence: CertificationEvidence; }[]; onsetGroups: readonly OnsetGroup[]; }
```

### [`src/core/notation/pitch.ts`](../src/core/notation/pitch.ts)

Source module for pitch. Its public declarations and direct dependencies are listed below.

- **Internal dependencies** [`src/core/music/notes.ts`](../src/core/music/notes.ts), [`src/core/types/notation.types.ts`](../src/core/types/notation.types.ts)
- **Consumers** [`src/engines/notation/NotationEngine.ts`](../src/engines/notation/NotationEngine.ts)
- **Test references** [`src/tests/notation.test.ts`](../src/tests/notation.test.ts), [`src/tests/notationMemberAssociation.test.ts`](../src/tests/notationMemberAssociation.test.ts), [`src/tests/notationSynchronizationGeometry.test.ts`](../src/tests/notationSynchronizationGeometry.test.ts), [`src/tests/pianoNotationRendering.test.ts`](../src/tests/pianoNotationRendering.test.ts), [`src/tests/scoreNotationCompatibility.test.ts`](../src/tests/scoreNotationCompatibility.test.ts)
- **Public declarations**

```ts
function frequencyToNotationPitch(frequency: number): NotationPitch;
```

### [`src/core/notation/placement.ts`](../src/core/notation/placement.ts)

Source module for placement. Its public declarations and direct dependencies are listed below.

- **Internal dependencies** [`src/core/types/notation.types.ts`](../src/core/types/notation.types.ts), [`src/core/notation/rhythm.ts`](../src/core/notation/rhythm.ts), [`src/core/notation/voices.ts`](../src/core/notation/voices.ts)
- **Consumers** [`src/core/notation/score.ts`](../src/core/notation/score.ts)
- **Test references** [`src/tests/composition.test.ts`](../src/tests/composition.test.ts), [`src/tests/notationEngine.test.ts`](../src/tests/notationEngine.test.ts), [`src/tests/notationMemberAssociation.test.ts`](../src/tests/notationMemberAssociation.test.ts), [`src/tests/notationPlacement.test.ts`](../src/tests/notationPlacement.test.ts), [`src/tests/notationSynchronizationGeometry.test.ts`](../src/tests/notationSynchronizationGeometry.test.ts), [`src/tests/pianoNotationRendering.test.ts`](../src/tests/pianoNotationRendering.test.ts), [`src/tests/pianoStaffProjection.test.ts`](../src/tests/pianoStaffProjection.test.ts), [`src/tests/scoreNotationCompatibility.test.ts`](../src/tests/scoreNotationCompatibility.test.ts), [`src/tests/scorePreparationSession.test.ts`](../src/tests/scorePreparationSession.test.ts), [`src/tests/tablature.test.ts`](../src/tests/tablature.test.ts)
- **Public declarations**

```ts
interface MeasureAtom
interface PlacedAtom
type PlacementCandidate
interface MeasurePlacement
interface SearchLimits
const DEFAULT_SEARCH_LIMITS: Readonly<SearchLimits>
interface MeasureSearch
function exactPlacement(problem: Problem): Generator<void, PlacementCandidate | undefined, any>
function createMeasureSearch(problem: Problem, frontierLimit: number): MeasureSearch
function stepMeasureSearch(state: MeasureSearch): void
```

### [`src/core/notation/rhythm.ts`](../src/core/notation/rhythm.ts)

Source module for rhythm. Its public declarations and direct dependencies are listed below.

- **Internal dependencies** [`src/core/types/notation.types.ts`](../src/core/types/notation.types.ts), [`src/core/notation/duration.ts`](../src/core/notation/duration.ts)
- **Consumers** [`src/core/notation/pianoStaffProjection.ts`](../src/core/notation/pianoStaffProjection.ts), [`src/core/notation/placement.ts`](../src/core/notation/placement.ts), [`src/core/notation/score.ts`](../src/core/notation/score.ts)
- **Test references** [`src/tests/composition.test.ts`](../src/tests/composition.test.ts), [`src/tests/notationEngine.test.ts`](../src/tests/notationEngine.test.ts), [`src/tests/notationMemberAssociation.test.ts`](../src/tests/notationMemberAssociation.test.ts), [`src/tests/notationPlacement.test.ts`](../src/tests/notationPlacement.test.ts), [`src/tests/notationRhythm.test.ts`](../src/tests/notationRhythm.test.ts), [`src/tests/notationSynchronizationGeometry.test.ts`](../src/tests/notationSynchronizationGeometry.test.ts), [`src/tests/pianoNotationRendering.test.ts`](../src/tests/pianoNotationRendering.test.ts), [`src/tests/pianoStaffProjection.test.ts`](../src/tests/pianoStaffProjection.test.ts), [`src/tests/scoreNotationCompatibility.test.ts`](../src/tests/scoreNotationCompatibility.test.ts), [`src/tests/scorePreparationSession.test.ts`](../src/tests/scorePreparationSession.test.ts), [`src/tests/tablature.test.ts`](../src/tests/tablature.test.ts)
- **Public declarations**

```ts
const TICKS_PER_BEAT: 256
const TICK_STRIDE: 4
const TIMING_EPSILON: 1e-8
interface RhythmValue
const WRITTEN_RHYTHMS: readonly WrittenRhythm[]
type RhythmTable
function buildRhythmTable(maxTicks: number): Generator<void, RhythmTable, any>
function fragmentCount(table: RhythmTable, ticks: number): number
function rhythmTokens(table: RhythmTable, ticks: number): Generator<WrittenRhythm, any, any>
function decomposeDuration(beats: number): RhythmValue[]
```

### [`src/core/notation/score.ts`](../src/core/notation/score.ts)

Supplies cooperative rhythmic preparation with classification, budgets, diagnostics and source-linked fragments. Published musical values remain untouched.

- **Internal dependencies** [`src/core/types/music.types.ts`](../src/core/types/music.types.ts), [`src/core/types/notation.types.ts`](../src/core/types/notation.types.ts), [`src/core/notation/measures.ts`](../src/core/notation/measures.ts), [`src/core/notation/placement.ts`](../src/core/notation/placement.ts), [`src/core/notation/rhythm.ts`](../src/core/notation/rhythm.ts), [`src/core/notation/voices.ts`](../src/core/notation/voices.ts)
- **Consumers** [`src/core/notation/pianoStaffProjection.ts`](../src/core/notation/pianoStaffProjection.ts), [`src/core/notation/tablature.ts`](../src/core/notation/tablature.ts), [`src/engines/notation/NotationEngine.ts`](../src/engines/notation/NotationEngine.ts), [`src/engines/notation/TablatureEngine.ts`](../src/engines/notation/TablatureEngine.ts), [`src/engines/notation/singleStaffTiming.ts`](../src/engines/notation/singleStaffTiming.ts), [`src/features/notation/StaffNotation/MeasureNavigation.tsx`](../src/features/notation/StaffNotation/MeasureNavigation.tsx), [`src/features/notation/scorePreparationSession.ts`](../src/features/notation/scorePreparationSession.ts), [`src/pages/NotationPage/NotationPage.tsx`](../src/pages/NotationPage/NotationPage.tsx)
- **Test references** [`src/tests/composition.test.ts`](../src/tests/composition.test.ts), [`src/tests/notationEngine.test.ts`](../src/tests/notationEngine.test.ts), [`src/tests/notationMemberAssociation.test.ts`](../src/tests/notationMemberAssociation.test.ts), [`src/tests/notationPlacement.test.ts`](../src/tests/notationPlacement.test.ts), [`src/tests/notationSynchronizationGeometry.test.ts`](../src/tests/notationSynchronizationGeometry.test.ts), [`src/tests/notationSynchronizationLifecycle.test.ts`](../src/tests/notationSynchronizationLifecycle.test.ts), [`src/tests/pianoNotationRendering.test.ts`](../src/tests/pianoNotationRendering.test.ts), [`src/tests/pianoStaffProjection.test.ts`](../src/tests/pianoStaffProjection.test.ts), [`src/tests/scoreEditFingering.test.ts`](../src/tests/scoreEditFingering.test.ts), [`src/tests/scoreEditSynchronization.test.ts`](../src/tests/scoreEditSynchronization.test.ts), [`src/tests/scoreNotationCompatibility.test.ts`](../src/tests/scoreNotationCompatibility.test.ts), [`src/tests/scorePreparationSession.test.ts`](../src/tests/scorePreparationSession.test.ts), [`src/tests/tablature.test.ts`](../src/tests/tablature.test.ts)
- **Public declarations**

```ts
interface ScoreEvent
interface PreparedMeasure
type PreparedScore
const MAX_SCORE_MEASURES: 4096
function initializeScoreSearch(notes: readonly NoteEvent[], lengthBeats: number, timeSignature?: readonly [number, number], options?: Partial<SearchLimits>): SearchState<PreparedScore, PlacementCandidate>
function advanceScoreSearch(state: SearchState<PreparedScore, PlacementCandidate>, maxWork: number): SearchStep<PreparedScore, PlacementCandidate>
function prepareScoreResult(notes: readonly NoteEvent[], lengthBeats: number, timeSignature?: readonly [number, number], limits?: Partial<SearchLimits> | undefined): PreparedScore
function prepareScore(notes: readonly NoteEvent[], lengthBeats: number, timeSignature?: readonly [number, number]): PreparedMeasure[]
```

### [`src/core/notation/tablature.ts`](../src/core/notation/tablature.ts)

Builds source-onset fingering groups and maps source IDs to positions in prepared measures. Unplayable groups retain diagnostics. String/fret assignment resolves tuning order, including reentrant instruments.

- **Internal dependencies** [`src/core/types/music.types.ts`](../src/core/types/music.types.ts), [`src/core/types/notation.types.ts`](../src/core/types/notation.types.ts), [`src/core/notation/score.ts`](../src/core/notation/score.ts), [`src/core/notation/chordFingering.ts`](../src/core/notation/chordFingering.ts)
- **Consumers** [`src/engines/notation/TablatureEngine.ts`](../src/engines/notation/TablatureEngine.ts), [`src/engines/notation/selectionTargets.ts`](../src/engines/notation/selectionTargets.ts), [`src/features/notation/ScoreNoteInspector.tsx`](../src/features/notation/ScoreNoteInspector.tsx), [`src/features/notation/useScoreEditor.ts`](../src/features/notation/useScoreEditor.ts)
- **Test references** [`src/tests/notationMemberAssociation.test.ts`](../src/tests/notationMemberAssociation.test.ts), [`src/tests/notationSelectionIntegration.test.ts`](../src/tests/notationSelectionIntegration.test.ts), [`src/tests/notationSelectionTargets.test.ts`](../src/tests/notationSelectionTargets.test.ts), [`src/tests/notationSynchronizationGeometry.test.ts`](../src/tests/notationSynchronizationGeometry.test.ts), [`src/tests/scoreEditFingering.test.ts`](../src/tests/scoreEditFingering.test.ts), [`src/tests/scoreEditInteraction.test.ts`](../src/tests/scoreEditInteraction.test.ts), [`src/tests/tablature.test.ts`](../src/tests/tablature.test.ts)
- **Public declarations**

```ts
interface TablatureGroup
function prepareTablature(notes: readonly NoteEvent[], tuning: InstrumentTuning, maxStretch?: number, requested?: { noteId: string; position: Pick<FretPosition, "string" | "fret">; } | undefined): TablatureGroup[]
function prepareTablatureScore(score: PreparedScore, notes: readonly NoteEvent[], tuning: InstrumentTuning, maxStretch?: number): { groups: TablatureGroup[]; unplayableCount: number; diagnostics: readonly Diagnostic[]; measures: { index: number; voices: { id: number; segments: { event: ScoreEvent; positions: { note: NoteEvent; position: FretPosition; }[]; }[]; }[]; }[]; }
function scoreFretMidi(tuning: InstrumentTuning, string: number, fret: number): number | undefined
function canAssignScoreFret(notes: readonly NoteEvent[], note: NoteEvent, tuning: InstrumentTuning, position: Pick<FretPosition, "string" | "fret">, maxStretch: number): boolean
```

### [`src/core/notation/tunings.ts`](../src/core/notation/tunings.ts)

Source module for tunings. Its public declarations and direct dependencies are listed below.

- **Internal dependencies** [`src/core/types/notation.types.ts`](../src/core/types/notation.types.ts)
- **Consumers** [`src/pages/NotationPage/NotationPage.tsx`](../src/pages/NotationPage/NotationPage.tsx)
- **Test references** [`src/tests/notation.test.ts`](../src/tests/notation.test.ts), [`src/tests/notationSynchronizationGeometry.test.ts`](../src/tests/notationSynchronizationGeometry.test.ts), [`src/tests/scoreEditFingering.test.ts`](../src/tests/scoreEditFingering.test.ts), [`src/tests/tablature.test.ts`](../src/tests/tablature.test.ts)
- **Public declarations**

```ts
const INSTRUMENT_TUNINGS: see source declaration
type TuningId
```

### [`src/core/notation/voices.ts`](../src/core/notation/voices.ts)

Source module for voices. Its public declarations and direct dependencies are listed below.

- **Internal dependencies** [`src/core/types/music.types.ts`](../src/core/types/music.types.ts)
- **Consumers** [`src/core/notation/placement.ts`](../src/core/notation/placement.ts), [`src/core/notation/score.ts`](../src/core/notation/score.ts)
- **Test references** [`src/tests/composition.test.ts`](../src/tests/composition.test.ts), [`src/tests/notationEngine.test.ts`](../src/tests/notationEngine.test.ts), [`src/tests/notationMemberAssociation.test.ts`](../src/tests/notationMemberAssociation.test.ts), [`src/tests/notationPlacement.test.ts`](../src/tests/notationPlacement.test.ts), [`src/tests/notationSynchronizationGeometry.test.ts`](../src/tests/notationSynchronizationGeometry.test.ts), [`src/tests/pianoNotationRendering.test.ts`](../src/tests/pianoNotationRendering.test.ts), [`src/tests/pianoStaffProjection.test.ts`](../src/tests/pianoStaffProjection.test.ts), [`src/tests/scoreNotationCompatibility.test.ts`](../src/tests/scoreNotationCompatibility.test.ts), [`src/tests/scorePreparationSession.test.ts`](../src/tests/scorePreparationSession.test.ts), [`src/tests/tablature.test.ts`](../src/tests/tablature.test.ts)
- **Public declarations**

```ts
interface NoteGroup
function orderNotationItems<T>(items: Iterable<T>, compare: (a: T, b: T) => number): Generator<void, T[], any>
function assignNotationVoices(notes: readonly NoteEvent[]): Generator<void, NoteGroup[][], any>
function groupSimultaneousNotes(notes: readonly NoteEvent[]): NoteGroup[]
function splitIntoVoices(notes: readonly NoteEvent[]): NoteGroup[][]
```

### [`src/core/types/audio.types.ts`](../src/core/types/audio.types.ts)

Shared TypeScript contracts for audio. Compile-time types have no independent runtime ownership.

- **Consumers** [`src/core/types/composition.types.ts`](../src/core/types/composition.types.ts), [`src/engines/audio/AudioEngine.ts`](../src/engines/audio/AudioEngine.ts), [`src/engines/audio/constants.ts`](../src/engines/audio/constants.ts), [`src/features/composer/TrackList.tsx`](../src/features/composer/TrackList.tsx), [`src/features/sound/SoundLab/SoundLab.tsx`](../src/features/sound/SoundLab/SoundLab.tsx), [`src/stores/audio.store.ts`](../src/stores/audio.store.ts)
- **Test references** [`src/tests/audio.test.ts`](../src/tests/audio.test.ts), [`src/tests/scoreEditAudition.test.ts`](../src/tests/scoreEditAudition.test.ts)
- **Public declarations**

```ts
type Waveform
type SynthesisMode
type AudioStatus
interface ADSREnvelope
interface SynthSettings
interface PlayToneOptions
interface AudioEngineContract
```

### [`src/core/types/composition.types.ts`](../src/core/types/composition.types.ts)

Shared TypeScript contracts for composition. Compile-time types have no independent runtime ownership.

- **Internal dependencies** [`src/core/types/music.types.ts`](../src/core/types/music.types.ts), [`src/core/types/audio.types.ts`](../src/core/types/audio.types.ts)
- **Consumers** [`src/core/composition/composition.ts`](../src/core/composition/composition.ts), [`src/engines/audio/Sequencer.ts`](../src/engines/audio/Sequencer.ts), [`src/features/notation/useScoreEditor.ts`](../src/features/notation/useScoreEditor.ts), [`src/stores/composition.store.ts`](../src/stores/composition.store.ts), [`src/stores/sequencer.store.ts`](../src/stores/sequencer.store.ts)
- **Test references** [`src/tests/composition.test.ts`](../src/tests/composition.test.ts), [`src/tests/fixtures/pianoGrandStaff.ts`](../src/tests/fixtures/pianoGrandStaff.ts), [`src/tests/mathematicsTransfer.test.ts`](../src/tests/mathematicsTransfer.test.ts), [`src/tests/notationNavigation.test.ts`](../src/tests/notationNavigation.test.ts), [`src/tests/notationSelectionIntegration.test.ts`](../src/tests/notationSelectionIntegration.test.ts), [`src/tests/notationSynchronizationPlayback.test.ts`](../src/tests/notationSynchronizationPlayback.test.ts), [`src/tests/scoreEditDraft.test.ts`](../src/tests/scoreEditDraft.test.ts), [`src/tests/scoreEditHistoryIntegration.test.ts`](../src/tests/scoreEditHistoryIntegration.test.ts), [`src/tests/scoreEditRecovery.test.ts`](../src/tests/scoreEditRecovery.test.ts), [`src/tests/scoreEditSynchronization.test.ts`](../src/tests/scoreEditSynchronization.test.ts), [`src/tests/scoreEditTransaction.test.ts`](../src/tests/scoreEditTransaction.test.ts), [`src/tests/sequencer.integration.test.ts`](../src/tests/sequencer.integration.test.ts)
- **Public declarations**

```ts
interface Track
interface Composition
type PlaybackStatus
interface LoopRegion
interface ScheduledNote
```

### [`src/core/types/music.types.ts`](../src/core/types/music.types.ts)

Shared TypeScript contracts for music. Compile-time types have no independent runtime ownership.

- **Consumers** [`src/core/composition/composition.ts`](../src/core/composition/composition.ts), [`src/core/composition/sequence.ts`](../src/core/composition/sequence.ts), [`src/core/geometry/noteClock.ts`](../src/core/geometry/noteClock.ts), [`src/core/geometry/spiral.ts`](../src/core/geometry/spiral.ts), [`src/core/music/constants.ts`](../src/core/music/constants.ts), [`src/core/music/frequency.ts`](../src/core/music/frequency.ts), [`src/core/music/intervals.ts`](../src/core/music/intervals.ts), [`src/core/music/notes.ts`](../src/core/music/notes.ts), [`src/core/notation/chordFingering.ts`](../src/core/notation/chordFingering.ts), [`src/core/notation/fingering.ts`](../src/core/notation/fingering.ts), [`src/core/notation/measures.ts`](../src/core/notation/measures.ts), [`src/core/notation/score.ts`](../src/core/notation/score.ts), [`src/core/notation/tablature.ts`](../src/core/notation/tablature.ts), [`src/core/notation/voices.ts`](../src/core/notation/voices.ts), [`src/core/types/composition.types.ts`](../src/core/types/composition.types.ts), [`src/core/types/notation.types.ts`](../src/core/types/notation.types.ts), [`src/engines/notation/TablatureEngine.ts`](../src/engines/notation/TablatureEngine.ts), [`src/engines/notation/selectionTargets.ts`](../src/engines/notation/selectionTargets.ts), [`src/features/mathematics/SequencePreview.tsx`](../src/features/mathematics/SequencePreview.tsx), [`src/features/mathematics/transferSequence.ts`](../src/features/mathematics/transferSequence.ts), [`src/features/notation/ScoreNoteInspector.tsx`](../src/features/notation/ScoreNoteInspector.tsx), [`src/features/notation/scorePreparationSession.ts`](../src/features/notation/scorePreparationSession.ts), [`src/features/notation/useScoreEditor.ts`](../src/features/notation/useScoreEditor.ts), [`src/pages/NotationPage/NotationPage.tsx`](../src/pages/NotationPage/NotationPage.tsx), [`src/stores/composition.store.ts`](../src/stores/composition.store.ts)
- **Test references** [`src/tests/composition.test.ts`](../src/tests/composition.test.ts), [`src/tests/core.test.ts`](../src/tests/core.test.ts), [`src/tests/fixtures/pianoGrandStaff.ts`](../src/tests/fixtures/pianoGrandStaff.ts), [`src/tests/generators.test.ts`](../src/tests/generators.test.ts), [`src/tests/mathematicsTransfer.test.ts`](../src/tests/mathematicsTransfer.test.ts), [`src/tests/notation.test.ts`](../src/tests/notation.test.ts), [`src/tests/notationEngine.test.ts`](../src/tests/notationEngine.test.ts), [`src/tests/notationMemberAssociation.test.ts`](../src/tests/notationMemberAssociation.test.ts), [`src/tests/notationNavigation.test.ts`](../src/tests/notationNavigation.test.ts), [`src/tests/notationPlacement.test.ts`](../src/tests/notationPlacement.test.ts), [`src/tests/notationSelectionIntegration.test.ts`](../src/tests/notationSelectionIntegration.test.ts), [`src/tests/notationSelectionTargets.test.ts`](../src/tests/notationSelectionTargets.test.ts), [`src/tests/notationSynchronizationGeometry.test.ts`](../src/tests/notationSynchronizationGeometry.test.ts), [`src/tests/notationSynchronizationLifecycle.test.ts`](../src/tests/notationSynchronizationLifecycle.test.ts), [`src/tests/notationSynchronizationPlayback.test.ts`](../src/tests/notationSynchronizationPlayback.test.ts), [`src/tests/pianoNotationRendering.test.ts`](../src/tests/pianoNotationRendering.test.ts), [`src/tests/pianoStaffProjection.test.ts`](../src/tests/pianoStaffProjection.test.ts), [`src/tests/scoreEditDraft.test.ts`](../src/tests/scoreEditDraft.test.ts), [`src/tests/scoreEditFingering.test.ts`](../src/tests/scoreEditFingering.test.ts), [`src/tests/scoreEditHistoryIntegration.test.ts`](../src/tests/scoreEditHistoryIntegration.test.ts), [`src/tests/scoreEditInteraction.test.ts`](../src/tests/scoreEditInteraction.test.ts), [`src/tests/scoreEditRecovery.test.ts`](../src/tests/scoreEditRecovery.test.ts), [`src/tests/scoreEditSynchronization.test.ts`](../src/tests/scoreEditSynchronization.test.ts), [`src/tests/scoreEditTransaction.test.ts`](../src/tests/scoreEditTransaction.test.ts), [`src/tests/scoreEditValues.test.ts`](../src/tests/scoreEditValues.test.ts), [`src/tests/scoreNotationCompatibility.test.ts`](../src/tests/scoreNotationCompatibility.test.ts), [`src/tests/scorePreparationSession.test.ts`](../src/tests/scorePreparationSession.test.ts), [`src/tests/sequencer.integration.test.ts`](../src/tests/sequencer.integration.test.ts), [`src/tests/tablature.test.ts`](../src/tests/tablature.test.ts)
- **Public declarations**

```ts
type NoteName
interface Pitch
interface Tuning
interface MusicalInterval
interface NoteEvent
interface Point2D
```

### [`src/core/types/notation.types.ts`](../src/core/types/notation.types.ts)

Shared TypeScript contracts for notation. Compile-time types have no independent runtime ownership.

- **Internal dependencies** [`src/core/types/music.types.ts`](../src/core/types/music.types.ts)
- **Consumers** [`src/core/notation/chordFingering.ts`](../src/core/notation/chordFingering.ts), [`src/core/notation/duration.ts`](../src/core/notation/duration.ts), [`src/core/notation/fingering.ts`](../src/core/notation/fingering.ts), [`src/core/notation/measures.ts`](../src/core/notation/measures.ts), [`src/core/notation/pianoStaffProjection.ts`](../src/core/notation/pianoStaffProjection.ts), [`src/core/notation/pitch.ts`](../src/core/notation/pitch.ts), [`src/core/notation/placement.ts`](../src/core/notation/placement.ts), [`src/core/notation/rhythm.ts`](../src/core/notation/rhythm.ts), [`src/core/notation/score.ts`](../src/core/notation/score.ts), [`src/core/notation/tablature.ts`](../src/core/notation/tablature.ts), [`src/core/notation/tunings.ts`](../src/core/notation/tunings.ts), [`src/engines/notation/NotationEngine.ts`](../src/engines/notation/NotationEngine.ts), [`src/engines/notation/TablatureEngine.ts`](../src/engines/notation/TablatureEngine.ts), [`src/engines/notation/scoreGeometry.ts`](../src/engines/notation/scoreGeometry.ts), [`src/engines/notation/singleStaffTiming.ts`](../src/engines/notation/singleStaffTiming.ts), [`src/features/notation/ScoreNoteInspector.tsx`](../src/features/notation/ScoreNoteInspector.tsx), [`src/features/notation/ScoreSelectionOverlay.tsx`](../src/features/notation/ScoreSelectionOverlay.tsx), [`src/features/notation/StaffNotation/StaffNotation.tsx`](../src/features/notation/StaffNotation/StaffNotation.tsx), [`src/features/notation/StaffNotation/useScoreReveal.ts`](../src/features/notation/StaffNotation/useScoreReveal.ts), [`src/features/notation/useScoreEditor.ts`](../src/features/notation/useScoreEditor.ts), [`src/pages/NotationPage/NotationPage.tsx`](../src/pages/NotationPage/NotationPage.tsx)
- **Test references** [`src/tests/composition.test.ts`](../src/tests/composition.test.ts), [`src/tests/fixtures/notationTablatureSync.ts`](../src/tests/fixtures/notationTablatureSync.ts), [`src/tests/notation.test.ts`](../src/tests/notation.test.ts), [`src/tests/notationEngine.test.ts`](../src/tests/notationEngine.test.ts), [`src/tests/notationLayoutIdentity.test.ts`](../src/tests/notationLayoutIdentity.test.ts), [`src/tests/notationMemberAssociation.test.ts`](../src/tests/notationMemberAssociation.test.ts), [`src/tests/notationNavigation.test.ts`](../src/tests/notationNavigation.test.ts), [`src/tests/notationPlacement.test.ts`](../src/tests/notationPlacement.test.ts), [`src/tests/notationRhythm.test.ts`](../src/tests/notationRhythm.test.ts), [`src/tests/notationSelectionIntegration.test.ts`](../src/tests/notationSelectionIntegration.test.ts), [`src/tests/notationSelectionTargets.test.ts`](../src/tests/notationSelectionTargets.test.ts), [`src/tests/notationSynchronizationGeometry.test.ts`](../src/tests/notationSynchronizationGeometry.test.ts), [`src/tests/notationSynchronizationLifecycle.test.ts`](../src/tests/notationSynchronizationLifecycle.test.ts), [`src/tests/notationSynchronizationPlayback.test.ts`](../src/tests/notationSynchronizationPlayback.test.ts), [`src/tests/pianoNotationRendering.test.ts`](../src/tests/pianoNotationRendering.test.ts), [`src/tests/pianoStaffProjection.test.ts`](../src/tests/pianoStaffProjection.test.ts), [`src/tests/scoreCursor.test.ts`](../src/tests/scoreCursor.test.ts), [`src/tests/scoreEditFingering.test.ts`](../src/tests/scoreEditFingering.test.ts), [`src/tests/scoreEditInteraction.test.ts`](../src/tests/scoreEditInteraction.test.ts), [`src/tests/scoreInsertionGeometry.test.ts`](../src/tests/scoreInsertionGeometry.test.ts), [`src/tests/scoreNotationCompatibility.test.ts`](../src/tests/scoreNotationCompatibility.test.ts), [`src/tests/scorePreparationSession.test.ts`](../src/tests/scorePreparationSession.test.ts), [`src/tests/tablature.test.ts`](../src/tests/tablature.test.ts)
- **Public declarations**

```ts
type NotationMode
type Clef
type StringInstrument
type NotationDuration
interface InstrumentTuning
interface FretPosition
interface TablatureNote
interface ScoreMeasure
interface NotationPitch
type ScoreInterval
type WrittenDots
interface WrittenEvent
interface Voice
interface Measure
interface OnsetGroup
interface WrittenContinuity
interface TimingDeviation
type PreparationClass
type PreparationLimit
interface CertificationEvidence
interface Diagnostic
interface PreparationResult
interface SearchState
type SearchStep
```

### [`src/core/types/theory.types.ts`](../src/core/types/theory.types.ts)

Shared TypeScript contracts for theory. Compile-time types have no independent runtime ownership.

- **Consumers** [`src/core/music/chords.ts`](../src/core/music/chords.ts), [`src/core/music/harmony.ts`](../src/core/music/harmony.ts), [`src/core/music/keys.ts`](../src/core/music/keys.ts), [`src/core/music/progressions.ts`](../src/core/music/progressions.ts), [`src/core/music/quantization.ts`](../src/core/music/quantization.ts), [`src/core/music/scales.ts`](../src/core/music/scales.ts), [`src/features/theory/TheoryLab/TheoryLab.tsx`](../src/features/theory/TheoryLab/TheoryLab.tsx)
- **Test references** [`src/tests/theory.test.ts`](../src/tests/theory.test.ts)
- **Public declarations**

```ts
type ScaleType
type ChordType
interface ScaleDefinition
interface TheoryNote
interface Scale
interface Chord
interface MusicalKey
interface DiatonicChord
interface QuantizationResult
interface ProgressionDefinition
```

## src/engines

### [`src/engines/audio/AudioEngine.ts`](../src/engines/audio/AudioEngine.ts)

Owns Tone preview graph, master gain and limiter. Async initialization, generation invalidation and disposal prevent stale graph work. An inspector-owned synth can be cancelled independently of ordinary previews and disposed at playback takeover.

- **Internal dependencies** [`src/core/types/audio.types.ts`](../src/core/types/audio.types.ts), [`src/engines/audio/constants.ts`](../src/engines/audio/constants.ts)
- **External imports** `tone`
- **Consumers** [`src/features/notation/useScoreEditor.ts`](../src/features/notation/useScoreEditor.ts), [`src/stores/audio.store.ts`](../src/stores/audio.store.ts), [`src/stores/project.store.ts`](../src/stores/project.store.ts)
- **Test references** [`src/tests/scoreEditAudition.test.ts`](../src/tests/scoreEditAudition.test.ts), [`src/tests/sequencer.integration.test.ts`](../src/tests/sequencer.integration.test.ts)
- **Public declarations**

```ts
const audioEngine: AudioEngine;
```

- **Singleton public methods** `initialize(): Promise<void>`, `playTone({ frequency, duration, velocity }: PlayToneOptions): Promise<void>`, `playOwnedTone(owner: symbol, frequency: number, allowed: () => boolean): Promise<void>`, `cancelOwnedTone(owner?: symbol | undefined): void`, `playChord(frequencies: number[], duration?: number, velocity?: number): Promise<void>`, `setVolume(volume: number): void`, `setSettings(settings: SynthSettings): void`, `stopAll(): void`, `dispose(): void`

### [`src/engines/audio/Sequencer.ts`](../src/engines/audio/Sequencer.ts)

Owns composition playback graph and audio-clock transport. Uses lookahead, per-track mix and bounded voice pools. Replacement sessions cancel obsolete events and release owned resources.

- **Internal dependencies** [`src/core/types/composition.types.ts`](../src/core/types/composition.types.ts), [`src/core/composition/composition.ts`](../src/core/composition/composition.ts), [`src/engines/audio/constants.ts`](../src/engines/audio/constants.ts)
- **External imports** `tone`
- **Consumers** [`src/stores/sequencer.store.ts`](../src/stores/sequencer.store.ts)
- **Test references** [`src/tests/mathematicsTransfer.test.ts`](../src/tests/mathematicsTransfer.test.ts), [`src/tests/notationNavigation.test.ts`](../src/tests/notationNavigation.test.ts), [`src/tests/notationSelectionIntegration.test.ts`](../src/tests/notationSelectionIntegration.test.ts), [`src/tests/notationSynchronizationPlayback.test.ts`](../src/tests/notationSynchronizationPlayback.test.ts), [`src/tests/sequencer.integration.test.ts`](../src/tests/sequencer.integration.test.ts)
- **Public declarations**

```ts
const sequencer: Sequencer;
```

- **Singleton public methods** `play(composition: Composition, fromBeat?: number, volume?: number, onError?: ((error: unknown) => void) | undefined): Promise<boolean>`, `getPosition(): number`, `hasEnded(): boolean`, `getOmittedCount(): number`, `setVolume(volume: number): void`, `stop(): void`

### [`src/engines/audio/constants.ts`](../src/engines/audio/constants.ts)

Source module for constants. Its public declarations and direct dependencies are listed below.

- **Internal dependencies** [`src/core/types/audio.types.ts`](../src/core/types/audio.types.ts)
- **Consumers** [`src/components/Transport/Transport.tsx`](../src/components/Transport/Transport.tsx), [`src/engines/audio/AudioEngine.ts`](../src/engines/audio/AudioEngine.ts), [`src/engines/audio/Sequencer.ts`](../src/engines/audio/Sequencer.ts), [`src/features/frequency/FrequencyConverter.tsx`](../src/features/frequency/FrequencyConverter.tsx), [`src/features/sound/SoundLab/SoundLab.tsx`](../src/features/sound/SoundLab/SoundLab.tsx), [`src/stores/audio.store.ts`](../src/stores/audio.store.ts)
- **Test references** [`src/tests/audio.test.ts`](../src/tests/audio.test.ts), [`src/tests/notationNavigation.test.ts`](../src/tests/notationNavigation.test.ts), [`src/tests/notationSynchronizationPlayback.test.ts`](../src/tests/notationSynchronizationPlayback.test.ts), [`src/tests/scoreEditAudition.test.ts`](../src/tests/scoreEditAudition.test.ts), [`src/tests/sequencer.integration.test.ts`](../src/tests/sequencer.integration.test.ts)
- **Public declarations**

```ts
const MIN_AUDIO_FREQUENCY: 20;
const MAX_AUDIO_FREQUENCY: 20000;
const MAX_HARMONICS: 32;
const MAX_POLYPHONY: 16;
const DEFAULT_ENVELOPE: ADSREnvelope;
const DEFAULT_SYNTH_SETTINGS: SynthSettings;
function isAudioFrequency(frequency: number): boolean;
function clampVolume(volume: number): number;
function generatePartials(count: number): number[];
```

### [`src/engines/notation/NotationEngine.ts`](../src/engines/notation/NotationEngine.ts)

Formats and draws standard and piano notation, splits staves and publishes systems, ties, hit targets and time geometry with explicit revision ownership.

- **Internal dependencies** [`src/core/types/notation.types.ts`](../src/core/types/notation.types.ts), [`src/core/notation/score.ts`](../src/core/notation/score.ts), [`src/core/notation/pianoStaffProjection.ts`](../src/core/notation/pianoStaffProjection.ts), [`src/core/notation/pitch.ts`](../src/core/notation/pitch.ts), [`src/engines/notation/constants.ts`](../src/engines/notation/constants.ts), [`src/engines/notation/scoreGeometry.ts`](../src/engines/notation/scoreGeometry.ts), [`src/engines/notation/selectionTargets.ts`](../src/engines/notation/selectionTargets.ts), [`src/engines/notation/singleStaffTiming.ts`](../src/engines/notation/singleStaffTiming.ts)
- **External imports** `vexflow`
- **Consumers** [`src/features/notation/StaffNotation/StaffNotation.tsx`](../src/features/notation/StaffNotation/StaffNotation.tsx)
- **Test references** [`src/tests/notationMemberAssociation.test.ts`](../src/tests/notationMemberAssociation.test.ts), [`src/tests/notationSynchronizationGeometry.test.ts`](../src/tests/notationSynchronizationGeometry.test.ts), [`src/tests/pianoNotationRendering.test.ts`](../src/tests/pianoNotationRendering.test.ts), [`src/tests/scoreNotationCompatibility.test.ts`](../src/tests/scoreNotationCompatibility.test.ts)
- **Public declarations**

```ts
interface NotationRenderOptions
function buildScoreTies(continuities: readonly WrittenContinuity[], events: readonly RenderedEvent[]): { sourceNoteId: string; tie: StaveTie; }[]
class NotationEngine
  layoutPiano(options: NotationRenderOptions, version: number, context?: RenderContext | undefined): { snapshot: LayoutSnapshot; measures: PianoDrawingMeasure[]; ties: { sourceNoteId: string; tie: StaveTie; }[]; diagnostics: Diagnostic[]; width: number; height: number; }
  render(container: HTMLDivElement, options: NotationRenderOptions, version?: number, identity?: LayoutIdentity | undefined): { snapshot: LayoutSnapshot; diagnostics: Diagnostic[]; timingLayout: undefined; selectionTargets: NoteInteractionTarget[]; } | { snapshot: undefined; diagnostics: readonly Diagnostic[]; timingLayout: { interactionTargets: NoteInteractionTarget[]; identity: LayoutIdentity; viewport: { readonly viewBox: readonly [number, number, number, number]; readonly width: number; readonly height: number; }; playbackEndBeat: number; version: number; systems: readonly (ScoreBounds & { index: number; staffBounds: ScoreBounds; })[]; measures: readonly MeasureGeometry[]; staffBounds: readonly ScoreBounds[]; anchors: readonly WrittenAnchor[]; playbackEndAnchor: (WrittenAnchor & { sourceBeat: number; }) | null; } | undefined; selectionTargets: NoteInteractionTarget[]; }
  layoutStandard(options: NotationRenderOptions, context?: RenderContext | undefined, identity?: LayoutIdentity | undefined): { measures: { index: number; row: number; stave: Stave; voices: Voice[]; events: { event: ScoreEvent; note: StaveNote; memberSourceIds: string[]; }[]; }[]; events: (RenderedEvent & { memberSourceIds: readonly string[]; })[]; timingLayout: RepresentationLayout | undefined; ties: { sourceNoteId: string; tie: StaveTie; }[]; diagnostics: readonly Diagnostic[]; width: number; height: number; }
  clear(container: HTMLElement): void
const notationEngine: NotationEngine
```

### [`src/engines/notation/TablatureEngine.ts`](../src/engines/notation/TablatureEngine.ts)

Formats tablature with derived fret positions, ghosted fragments and source diagnostics. Publishes time and interaction geometry for the current drawing.

- **Internal dependencies** [`src/core/types/music.types.ts`](../src/core/types/music.types.ts), [`src/core/types/notation.types.ts`](../src/core/types/notation.types.ts), [`src/core/notation/score.ts`](../src/core/notation/score.ts), [`src/core/notation/tablature.ts`](../src/core/notation/tablature.ts), [`src/engines/notation/constants.ts`](../src/engines/notation/constants.ts), [`src/engines/notation/scoreGeometry.ts`](../src/engines/notation/scoreGeometry.ts), [`src/engines/notation/selectionTargets.ts`](../src/engines/notation/selectionTargets.ts), [`src/engines/notation/singleStaffTiming.ts`](../src/engines/notation/singleStaffTiming.ts)
- **External imports** `vexflow`
- **Consumers** [`src/features/notation/Tablature/Tablature.tsx`](../src/features/notation/Tablature/Tablature.tsx)
- **Test references** [`src/tests/notationMemberAssociation.test.ts`](../src/tests/notationMemberAssociation.test.ts), [`src/tests/notationSynchronizationGeometry.test.ts`](../src/tests/notationSynchronizationGeometry.test.ts)
- **Public declarations**

```ts
interface TablatureRenderOptions
interface TablatureRenderResult
function createTablatureMemberNote(event: ScoreEvent, positions: readonly TabMember[]): { note: TabNote; memberSourceIds: string[]; } | undefined
class TablatureEngine
  render(container: HTMLDivElement, options: TablatureRenderOptions, identity?: LayoutIdentity | undefined): TablatureRenderResult
  layoutTablature(options: TablatureRenderOptions, context?: RenderContext | undefined, identity?: LayoutIdentity | undefined): { measures: { index: number; row: number; stave: TabStave; voices: Voice[]; events: { event: ScoreEvent; note: Tickable; memberSourceIds?: readonly string[] | undefined; }[]; }[]; width: number; height: number; timingLayout: RepresentationLayout | undefined; result: { groups: TablatureGroup[]; unplayableCount: number; diagnostics: readonly Diagnostic[]; renderedMembers: { fragmentId: string; memberSourceIds: readonly string[]; }[]; timingLayout: RepresentationLayout | undefined; selectionDiagnostics: TablatureSelectionDiagnostic[] | undefined; }; }
  clear(container: HTMLElement): void
const tablatureEngine: TablatureEngine
```

### [`src/engines/notation/constants.ts`](../src/engines/notation/constants.ts)

Source module for constants. Its public declarations and direct dependencies are listed below.

- **Consumers** [`src/engines/notation/NotationEngine.ts`](../src/engines/notation/NotationEngine.ts), [`src/engines/notation/TablatureEngine.ts`](../src/engines/notation/TablatureEngine.ts)
- **Test references** [`src/tests/notationMemberAssociation.test.ts`](../src/tests/notationMemberAssociation.test.ts), [`src/tests/notationSynchronizationGeometry.test.ts`](../src/tests/notationSynchronizationGeometry.test.ts), [`src/tests/pianoNotationRendering.test.ts`](../src/tests/pianoNotationRendering.test.ts), [`src/tests/scoreNotationCompatibility.test.ts`](../src/tests/scoreNotationCompatibility.test.ts)
- **Public declarations**

```ts
const NOTATION_LAYOUT: {
  readonly measureWidth: 340;
  readonly firstMeasureWidth: 420;
  readonly staffHeight: 190;
  readonly measuresPerRow: 3;
  readonly padding: 20;
  readonly background: '#f5f5f0';
  readonly foreground: '#252925';
  readonly accent: '#91a894';
};
const PIANO_LAYOUT: {
  readonly staffSeparation: 110;
  readonly systemHeight: 295;
  readonly braceGutter: 18;
  readonly minMeasureWidth: 220;
  readonly maxSystemWidth: 1440;
};
```

### [`src/engines/notation/scoreGeometry.ts`](../src/engines/notation/scoreGeometry.ts)

Builds source-beat/written-tick/SVG anchors and validates ownership and revision. Passive cursor projection differs from reverse insertion lookup, which accepts only an unambiguous inverse within playable coverage.

- **Internal dependencies** [`src/core/types/notation.types.ts`](../src/core/types/notation.types.ts)
- **Consumers** [`src/engines/notation/NotationEngine.ts`](../src/engines/notation/NotationEngine.ts), [`src/engines/notation/TablatureEngine.ts`](../src/engines/notation/TablatureEngine.ts), [`src/engines/notation/selectionTargets.ts`](../src/engines/notation/selectionTargets.ts), [`src/engines/notation/singleStaffTiming.ts`](../src/engines/notation/singleStaffTiming.ts), [`src/features/notation/ScoreSelectionOverlay.tsx`](../src/features/notation/ScoreSelectionOverlay.tsx), [`src/features/notation/StaffNotation/PassivePlaybackCursor.tsx`](../src/features/notation/StaffNotation/PassivePlaybackCursor.tsx), [`src/features/notation/StaffNotation/PlaybackCursor.tsx`](../src/features/notation/StaffNotation/PlaybackCursor.tsx), [`src/features/notation/StaffNotation/StaffNotation.tsx`](../src/features/notation/StaffNotation/StaffNotation.tsx), [`src/features/notation/StaffNotation/passiveCursorProjection.ts`](../src/features/notation/StaffNotation/passiveCursorProjection.ts), [`src/features/notation/StaffNotation/scoreRevealCoordinator.ts`](../src/features/notation/StaffNotation/scoreRevealCoordinator.ts), [`src/features/notation/Tablature/Tablature.tsx`](../src/features/notation/Tablature/Tablature.tsx), [`src/features/notation/useScoreEditor.ts`](../src/features/notation/useScoreEditor.ts)
- **Test references** [`src/tests/fixtures/notationTablatureSync.ts`](../src/tests/fixtures/notationTablatureSync.ts), [`src/tests/notationLayoutIdentity.test.ts`](../src/tests/notationLayoutIdentity.test.ts), [`src/tests/notationMemberAssociation.test.ts`](../src/tests/notationMemberAssociation.test.ts), [`src/tests/notationNavigation.test.ts`](../src/tests/notationNavigation.test.ts), [`src/tests/notationSelectionIntegration.test.ts`](../src/tests/notationSelectionIntegration.test.ts), [`src/tests/notationSelectionTargets.test.ts`](../src/tests/notationSelectionTargets.test.ts), [`src/tests/notationSynchronizationGeometry.test.ts`](../src/tests/notationSynchronizationGeometry.test.ts), [`src/tests/notationSynchronizationLifecycle.test.ts`](../src/tests/notationSynchronizationLifecycle.test.ts), [`src/tests/notationSynchronizationPlayback.test.ts`](../src/tests/notationSynchronizationPlayback.test.ts), [`src/tests/pianoNotationRendering.test.ts`](../src/tests/pianoNotationRendering.test.ts), [`src/tests/scoreCursor.test.ts`](../src/tests/scoreCursor.test.ts), [`src/tests/scoreInsertionGeometry.test.ts`](../src/tests/scoreInsertionGeometry.test.ts), [`src/tests/scoreNotationCompatibility.test.ts`](../src/tests/scoreNotationCompatibility.test.ts), [`src/tests/scoreRevealCoordinator.test.ts`](../src/tests/scoreRevealCoordinator.test.ts)
- **Public declarations**

```ts
interface ScoreBounds
interface WrittenAnchor
interface SourceAnchor
interface MeasureGeometry
interface LayoutSnapshot
function createScoreLayoutPublisher(): { begin(): number; invalidate(): void; publish(request: number, value: LayoutSnapshot): boolean; read: () => LayoutSnapshot | undefined; }
function monotoneSourceAnchors(required: readonly SourceAnchor[], optional: readonly SourceAnchor[]): SourceAnchor[]
function createScoreCursorMap(layout: LayoutSnapshot): (beat: number, version?: number) => { sourceBeat: number; x: number; systemIndex: number; layoutVersion: number; measureIndex: number; bounds: ScoreBounds; } | null
interface LayoutInput
interface LayoutIdentity
interface NoteInteractionTarget
interface RepresentationLayout
function matchesLayout(a: LayoutIdentity, b: LayoutIdentity): boolean
function createRepresentationLayoutPublisher(): { begin(input: LayoutInput): LayoutIdentity; invalidate(): void; publish(value: RepresentationLayout): boolean; read: () => RepresentationLayout | undefined; isCurrent: (identity: LayoutIdentity) => boolean; }
function createRepresentationLayoutView(layout: RepresentationLayout, expected: LayoutIdentity): { interactionTargets: NoteInteractionTarget[]; locate(beat: number): { sourceBeat: number; x: number; systemIndex: number; layoutVersion: number; measureIndex: number; bounds: ScoreBounds; } | null; } | null
function locateInsertionBeat(layout: LayoutSnapshot, x: number, y: number, end: number): number | undefined
```

### [`src/engines/notation/selectionTargets.ts`](../src/engines/notation/selectionTargets.ts)

Source module for selection targets. Its public declarations and direct dependencies are listed below.

- **Internal dependencies** [`src/core/types/music.types.ts`](../src/core/types/music.types.ts), [`src/core/notation/tablature.ts`](../src/core/notation/tablature.ts), [`src/engines/notation/scoreGeometry.ts`](../src/engines/notation/scoreGeometry.ts)
- **Consumers** [`src/engines/notation/NotationEngine.ts`](../src/engines/notation/NotationEngine.ts), [`src/engines/notation/TablatureEngine.ts`](../src/engines/notation/TablatureEngine.ts), [`src/features/notation/ScoreSelectionOverlay.tsx`](../src/features/notation/ScoreSelectionOverlay.tsx)
- **Test references** [`src/tests/notationMemberAssociation.test.ts`](../src/tests/notationMemberAssociation.test.ts), [`src/tests/notationSelectionIntegration.test.ts`](../src/tests/notationSelectionIntegration.test.ts), [`src/tests/notationSelectionTargets.test.ts`](../src/tests/notationSelectionTargets.test.ts), [`src/tests/notationSynchronizationGeometry.test.ts`](../src/tests/notationSynchronizationGeometry.test.ts), [`src/tests/pianoNotationRendering.test.ts`](../src/tests/pianoNotationRendering.test.ts), [`src/tests/scoreNotationCompatibility.test.ts`](../src/tests/scoreNotationCompatibility.test.ts)
- **Public declarations**

```ts
function memberTargets(identity: LayoutIdentity, measureIndex: number, systemIndex: number, fragmentId: string, voiceId: number, ids: readonly string[], ink: readonly Ink[]): NoteInteractionTarget[]
function sourceHits(targets: readonly NoteInteractionTarget[], x: number, y: number): string[]
function isSelectionKey(key: string): key is "Enter" | " "
interface SelectionAssociation
interface TablatureSelectionDiagnostic
function buildTablatureSelectionDiagnostics(groups: readonly TablatureGroup[], hiddenFragments: readonly (readonly string[])[]): TablatureSelectionDiagnostic[]
function resolveSelectionCandidates(target: SelectionAssociation, current: SelectionAssociation | undefined, track: { id: string; notes: readonly NoteEvent[]; } | undefined): readonly string[] | null
```

### [`src/engines/notation/singleStaffTiming.ts`](../src/engines/notation/singleStaffTiming.ts)

Source module for single staff timing. Its public declarations and direct dependencies are listed below.

- **Internal dependencies** [`src/core/types/notation.types.ts`](../src/core/types/notation.types.ts), [`src/core/notation/score.ts`](../src/core/notation/score.ts), [`src/engines/notation/scoreGeometry.ts`](../src/engines/notation/scoreGeometry.ts)
- **External imports** `vexflow`
- **Consumers** [`src/engines/notation/NotationEngine.ts`](../src/engines/notation/NotationEngine.ts), [`src/engines/notation/TablatureEngine.ts`](../src/engines/notation/TablatureEngine.ts)
- **Test references** [`src/tests/notationMemberAssociation.test.ts`](../src/tests/notationMemberAssociation.test.ts), [`src/tests/notationSynchronizationGeometry.test.ts`](../src/tests/notationSynchronizationGeometry.test.ts), [`src/tests/pianoNotationRendering.test.ts`](../src/tests/pianoNotationRendering.test.ts), [`src/tests/scoreNotationCompatibility.test.ts`](../src/tests/scoreNotationCompatibility.test.ts)
- **Public declarations**

```ts
interface TimedStaffMeasure
function createSingleStaffTimingLayout(score: PreparedScore, drawing: readonly TimedStaffMeasure[], identity: LayoutIdentity, width: number, height: number): RepresentationLayout
```

## src/features

### [`src/features/composer/Timeline.tsx`](../src/features/composer/Timeline.tsx)

React view for timeline. Consumes the modules and stores listed below.

- **Internal dependencies** [`src/features/composer/timelineDisplay.ts`](../src/features/composer/timelineDisplay.ts), [`src/stores/composition.store.ts`](../src/stores/composition.store.ts), [`src/stores/sequencer.store.ts`](../src/stores/sequencer.store.ts), [`src/core/composition/composition.ts`](../src/core/composition/composition.ts)
- **Consumers** [`src/pages/ComposerPage/ComposerPage.tsx`](../src/pages/ComposerPage/ComposerPage.tsx)
- **Public declarations**

```ts
function Timeline(): Element;
```

- **Hooks used** `useCompositionStore`, `useSequencerStore`

### [`src/features/composer/TrackList.tsx`](../src/features/composer/TrackList.tsx)

React view for track list. Consumes the modules and stores listed below.

- **Internal dependencies** [`src/stores/composition.store.ts`](../src/stores/composition.store.ts), [`src/stores/sequencer.store.ts`](../src/stores/sequencer.store.ts), [`src/core/types/audio.types.ts`](../src/core/types/audio.types.ts)
- **External imports** `lucide-react`
- **Consumers** [`src/pages/ComposerPage/ComposerPage.tsx`](../src/pages/ComposerPage/ComposerPage.tsx)
- **Public declarations**

```ts
function TrackList(): Element;
```

- **Hooks used** `useCompositionStore`, `useSequencerStore`

### [`src/features/composer/timelineDisplay.ts`](../src/features/composer/timelineDisplay.ts)

Source module for timeline display. Its public declarations and direct dependencies are listed below.

- **Consumers** [`src/features/composer/Timeline.tsx`](../src/features/composer/Timeline.tsx), [`src/features/piano-roll/PianoRoll.tsx`](../src/features/piano-roll/PianoRoll.tsx)
- **Public declarations**

```ts
const MAX_TIMELINE_DISPLAY_BEATS: 4096;
```

### [`src/features/frequency/FrequencyConverter.scss`](../src/features/frequency/FrequencyConverter.scss)

SCSS selectors and styles for frequency converter. Consumed by the listed application entry or component.

- **Consumers** [`src/features/frequency/FrequencyConverter.tsx`](../src/features/frequency/FrequencyConverter.tsx)

### [`src/features/frequency/FrequencyConverter.tsx`](../src/features/frequency/FrequencyConverter.tsx)

React view for frequency converter. Consumes the modules and stores listed below.

- **Internal dependencies** [`src/core/music/notes.ts`](../src/core/music/notes.ts), [`src/core/music/frequency.ts`](../src/core/music/frequency.ts), [`src/core/geometry/noteClock.ts`](../src/core/geometry/noteClock.ts), [`src/stores/project.store.ts`](../src/stores/project.store.ts), [`src/features/frequency/FrequencyConverter.scss`](../src/features/frequency/FrequencyConverter.scss), [`src/stores/audio.store.ts`](../src/stores/audio.store.ts), [`src/engines/audio/constants.ts`](../src/engines/audio/constants.ts)
- **External imports** `react`, `lucide-react`
- **Consumers** [`src/pages/OverviewPage/OverviewPage.tsx`](../src/pages/OverviewPage/OverviewPage.tsx)
- **Public declarations**

```ts
function FrequencyConverter(): Element;
```

- **Hooks used** `useAudioStore`, `useState`, `useProjectStore`

### [`src/features/geometry/AngleGenerator.tsx`](../src/features/geometry/AngleGenerator.tsx)

React view for angle generator. Consumes the modules and stores listed below.

- **Internal dependencies** [`src/core/mathematics/constants.ts`](../src/core/mathematics/constants.ts), [`src/core/geometry/angleSequence.ts`](../src/core/geometry/angleSequence.ts), [`src/core/geometry/noteClock.ts`](../src/core/geometry/noteClock.ts)
- **External imports** `react`
- **Consumers** [`src/pages/GeometryPage/GeometryPage.tsx`](../src/pages/GeometryPage/GeometryPage.tsx)
- **Public declarations**

```ts
function AngleGenerator({ onPlay }: AngleGeneratorProps): Element;
interface AngleGeneratorProps {
  onPlay: (frequencies: number[]) => void;
}
```

- **Hooks used** `useState`

### [`src/features/geometry/HarmonicGeometry.tsx`](../src/features/geometry/HarmonicGeometry.tsx)

React view for harmonic geometry. Consumes the modules and stores listed below.

- **Internal dependencies** [`src/core/music/harmonics.ts`](../src/core/music/harmonics.ts), [`src/core/geometry/noteClock.ts`](../src/core/geometry/noteClock.ts)
- **External imports** `react`
- **Consumers** [`src/pages/GeometryPage/GeometryPage.tsx`](../src/pages/GeometryPage/GeometryPage.tsx)
- **Public declarations**

```ts
function HarmonicGeometry({ onPlay }: HarmonicGeometryProps): Element;
interface HarmonicGeometryProps {
  onPlay: (frequencies: number[]) => void;
}
```

- **Hooks used** `useState`

### [`src/features/geometry/LissajousView.tsx`](../src/features/geometry/LissajousView.tsx)

React view for lissajous view. Consumes the modules and stores listed below.

- **Internal dependencies** [`src/core/mathematics/constants.ts`](../src/core/mathematics/constants.ts), [`src/core/geometry/lissajous.ts`](../src/core/geometry/lissajous.ts)
- **External imports** `react`
- **Consumers** [`src/pages/GeometryPage/GeometryPage.tsx`](../src/pages/GeometryPage/GeometryPage.tsx)
- **Public declarations**

```ts
function LissajousView({ onPlay }: LissajousViewProps): Element;
interface LissajousViewProps {
  onPlay: (frequencies: number[]) => void;
}
```

- **Hooks used** `useState`

### [`src/features/geometry/NoteClock.tsx`](../src/features/geometry/NoteClock.tsx)

React view for note clock. Consumes the modules and stores listed below.

- **Internal dependencies** [`src/core/music/frequency.ts`](../src/core/music/frequency.ts), [`src/core/music/notes.ts`](../src/core/music/notes.ts), [`src/core/geometry/noteClock.ts`](../src/core/geometry/noteClock.ts), [`src/core/geometry/chordGeometry.ts`](../src/core/geometry/chordGeometry.ts)
- **External imports** `react`
- **Consumers** [`src/pages/GeometryPage/GeometryPage.tsx`](../src/pages/GeometryPage/GeometryPage.tsx)
- **Public declarations**

```ts
function NoteClock({ onPlay }: NoteClockProps): Element;
interface NoteClockProps {
  onPlay: (frequencies: number[]) => void;
}
```

- **Hooks used** `useState`

### [`src/features/geometry/SpiralView.tsx`](../src/features/geometry/SpiralView.tsx)

React view for spiral view. Consumes the modules and stores listed below.

- **Internal dependencies** [`src/core/geometry/spiral.ts`](../src/core/geometry/spiral.ts), [`src/core/mathematics/constants.ts`](../src/core/mathematics/constants.ts), [`src/core/music/notes.ts`](../src/core/music/notes.ts)
- **External imports** `react`
- **Consumers** [`src/pages/GeometryPage/GeometryPage.tsx`](../src/pages/GeometryPage/GeometryPage.tsx)
- **Public declarations**

```ts
function SpiralView({ onPlay }: SpiralViewProps): Element;
interface SpiralViewProps {
  onPlay: (frequencies: number[]) => void;
}
```

- **Hooks used** `useState`

### [`src/features/mathematics/SequencePreview.tsx`](../src/features/mathematics/SequencePreview.tsx)

React view for sequence preview. Consumes the modules and stores listed below.

- **Internal dependencies** [`src/core/types/music.types.ts`](../src/core/types/music.types.ts)
- **Consumers** [`src/pages/MathematicsPage/MathematicsPage.tsx`](../src/pages/MathematicsPage/MathematicsPage.tsx)
- **Public declarations**

```ts
function SequencePreview({ notes, totalBeats }: SequencePreviewProps): Element;
interface SequencePreviewProps {
  notes: readonly NoteEvent[];
  totalBeats: number;
}
```

### [`src/features/mathematics/transferSequence.ts`](../src/features/mathematics/transferSequence.ts)

Source module for transfer sequence. Its public declarations and direct dependencies are listed below.

- **Internal dependencies** [`src/core/types/music.types.ts`](../src/core/types/music.types.ts), [`src/stores/compositionEditGate.ts`](../src/stores/compositionEditGate.ts), [`src/stores/composition.store.ts`](../src/stores/composition.store.ts), [`src/stores/sequencer.store.ts`](../src/stores/sequencer.store.ts)
- **Consumers** [`src/pages/MathematicsPage/MathematicsPage.tsx`](../src/pages/MathematicsPage/MathematicsPage.tsx)
- **Test references** [`src/tests/mathematicsTransfer.test.ts`](../src/tests/mathematicsTransfer.test.ts)
- **Public declarations**

```ts
function transferSequence(
  sequence: readonly NoteEvent[],
  name: string,
  totalBeats: number,
  bpm: number,
  navigate: (path: string) => void,
): void;
```

### [`src/features/notation/NotationToolbar/NotationToolbar.scss`](../src/features/notation/NotationToolbar/NotationToolbar.scss)

SCSS selectors and styles for notation toolbar. Consumed by the listed application entry or component.

### [`src/features/notation/NotationToolbar/NotationToolbar.tsx`](../src/features/notation/NotationToolbar/NotationToolbar.tsx)

Retained toolbar component. The live Notation page composes its own controls.

### [`src/features/notation/NoteInspector/NoteInspector.scss`](../src/features/notation/NoteInspector/NoteInspector.scss)

SCSS selectors and styles for note inspector. Consumed by the listed application entry or component.

### [`src/features/notation/NoteInspector/NoteInspector.tsx`](../src/features/notation/NoteInspector/NoteInspector.tsx)

Legacy component retained in source. Use the dependency listing to establish whether it is mounted before editing it.

### [`src/features/notation/ScoreNoteInspector.tsx`](../src/features/notation/ScoreNoteInspector.tsx)

Edits exact numeric drafts and explicit pitch modes, displaying original/proposed values and feedback before Apply. Does not own composition, persistence or transport.

- **Internal dependencies** [`src/core/types/music.types.ts`](../src/core/types/music.types.ts), [`src/core/types/notation.types.ts`](../src/core/types/notation.types.ts), [`src/core/music/constants.ts`](../src/core/music/constants.ts), [`src/core/music/notes.ts`](../src/core/music/notes.ts), [`src/core/music/frequency.ts`](../src/core/music/frequency.ts), [`src/core/composition/scoreEdit.ts`](../src/core/composition/scoreEdit.ts), [`src/core/notation/tablature.ts`](../src/core/notation/tablature.ts), [`src/stores/composition.store.ts`](../src/stores/composition.store.ts)
- **External imports** `react`
- **Consumers** [`src/features/notation/useScoreEditor.ts`](../src/features/notation/useScoreEditor.ts), [`src/pages/NotationPage/NotationPage.tsx`](../src/pages/NotationPage/NotationPage.tsx)
- **Test references** [`src/tests/scoreEditInteraction.test.ts`](../src/tests/scoreEditInteraction.test.ts)
- **Public declarations**

```ts
type FretDraft
function ScoreNoteInspector({ note, beat, tuning, current, apply, cancel, audition, }: { note?: NoteEvent | undefined; beat: number; tuning?: InstrumentTuning | undefined; current: boolean; apply: (values: ScoreValues, pair: FretDraft | undefined, remove: boolean) => string; cancel: () => void; audition?: ((frequency: number) => void) | undefined; }): Element
```

- **Hooks used** `useState`, `useLayoutEffect`

### [`src/features/notation/ScoreSelectionOverlay.scss`](../src/features/notation/ScoreSelectionOverlay.scss)

SCSS selectors and styles for score selection overlay. Consumed by the listed application entry or component.

- **Consumers** [`src/features/notation/ScoreSelectionOverlay.tsx`](../src/features/notation/ScoreSelectionOverlay.tsx)

### [`src/features/notation/ScoreSelectionOverlay.tsx`](../src/features/notation/ScoreSelectionOverlay.tsx)

Provides source-ID selection for notes, chords, ties and diagnostics. Separates selection from transport and navigation priority; validates ownership before opening and confirming a candidate.

- **Internal dependencies** [`src/stores/composition.store.ts`](../src/stores/composition.store.ts), [`src/core/types/notation.types.ts`](../src/core/types/notation.types.ts), [`src/engines/notation/scoreGeometry.ts`](../src/engines/notation/scoreGeometry.ts), [`src/engines/notation/selectionTargets.ts`](../src/engines/notation/selectionTargets.ts), [`src/features/notation/ScoreSelectionOverlay.scss`](../src/features/notation/ScoreSelectionOverlay.scss)
- **External imports** `react`
- **Consumers** [`src/features/notation/StaffNotation/StaffNotation.tsx`](../src/features/notation/StaffNotation/StaffNotation.tsx), [`src/features/notation/Tablature/Tablature.tsx`](../src/features/notation/Tablature/Tablature.tsx)
- **Public declarations**

```ts
interface ScoreSelectionLayout
function ScoreSelectionOverlay({ layout, isCurrent, canvas, }: { layout: ScoreSelectionLayout; isCurrent: () => boolean; canvas: RefObject<HTMLDivElement | null>; }): Element
```

- **Hooks used** `useCompositionStore`, `useMemo`, `useCallback`

### [`src/features/notation/StaffNotation/MeasureNavigation.tsx`](../src/features/notation/StaffNotation/MeasureNavigation.tsx)

React view for measure navigation. Consumes the modules and stores listed below.

- **Internal dependencies** [`src/core/notation/score.ts`](../src/core/notation/score.ts), [`src/core/notation/measures.ts`](../src/core/notation/measures.ts), [`src/stores/sequencer.store.ts`](../src/stores/sequencer.store.ts)
- **External imports** `react`
- **Consumers** [`src/pages/NotationPage/NotationPage.tsx`](../src/pages/NotationPage/NotationPage.tsx)
- **Public declarations**

```ts
function MeasureNavigation({
  beatsPerMeasure,
  length,
  enabled,
}: {
  beatsPerMeasure: number;
  length: number;
  enabled: boolean;
}): Element;
```

- **Hooks used** `useState`, `useSequencerStore`

### [`src/features/notation/StaffNotation/PassivePlaybackCursor.scss`](../src/features/notation/StaffNotation/PassivePlaybackCursor.scss)

SCSS selectors and styles for passive playback cursor. Consumed by the listed application entry or component.

- **Consumers** [`src/features/notation/StaffNotation/PassivePlaybackCursor.tsx`](../src/features/notation/StaffNotation/PassivePlaybackCursor.tsx)

### [`src/features/notation/StaffNotation/PassivePlaybackCursor.tsx`](../src/features/notation/StaffNotation/PassivePlaybackCursor.tsx)

React view for passive playback cursor. Consumes the modules and stores listed below.

- **Internal dependencies** [`src/engines/notation/scoreGeometry.ts`](../src/engines/notation/scoreGeometry.ts), [`src/stores/sequencer.store.ts`](../src/stores/sequencer.store.ts), [`src/features/notation/StaffNotation/passiveCursorProjection.ts`](../src/features/notation/StaffNotation/passiveCursorProjection.ts), [`src/features/notation/StaffNotation/PassivePlaybackCursor.scss`](../src/features/notation/StaffNotation/PassivePlaybackCursor.scss)
- **External imports** `react`
- **Consumers** [`src/features/notation/StaffNotation/StaffNotation.tsx`](../src/features/notation/StaffNotation/StaffNotation.tsx), [`src/features/notation/Tablature/Tablature.tsx`](../src/features/notation/Tablature/Tablature.tsx)
- **Public declarations**

```ts
function PassivePlaybackCursor({ layout }: { layout: RepresentationLayout }): Element | null;
```

- **Hooks used** `useSequencerStore`, `useMemo`

### [`src/features/notation/StaffNotation/PlaybackCursor.tsx`](../src/features/notation/StaffNotation/PlaybackCursor.tsx)

React view for playback cursor. Consumes the modules and stores listed below.

- **Internal dependencies** [`src/engines/notation/scoreGeometry.ts`](../src/engines/notation/scoreGeometry.ts), [`src/stores/sequencer.store.ts`](../src/stores/sequencer.store.ts)
- **External imports** `react`
- **Consumers** [`src/features/notation/StaffNotation/StaffNotation.tsx`](../src/features/notation/StaffNotation/StaffNotation.tsx)
- **Public declarations**

```ts
interface ScoreViewport
function PlaybackCursor({ viewport }: { viewport: ScoreViewport | null; }): Element | null
```

- **Hooks used** `useSequencerStore`, `useMemo`

### [`src/features/notation/StaffNotation/StaffNotation.scss`](../src/features/notation/StaffNotation/StaffNotation.scss)

SCSS selectors and styles for staff notation. Consumed by the listed application entry or component.

- **Consumers** [`src/features/notation/StaffNotation/StaffNotation.tsx`](../src/features/notation/StaffNotation/StaffNotation.tsx)

### [`src/features/notation/StaffNotation/StaffNotation.tsx`](../src/features/notation/StaffNotation/StaffNotation.tsx)

React view for staff notation. Consumes the modules and stores listed below.

- **Internal dependencies** [`src/engines/notation/NotationEngine.ts`](../src/engines/notation/NotationEngine.ts), [`src/engines/notation/scoreGeometry.ts`](../src/engines/notation/scoreGeometry.ts), [`src/core/types/notation.types.ts`](../src/core/types/notation.types.ts), [`src/features/notation/StaffNotation/scoreRevealCoordinator.ts`](../src/features/notation/StaffNotation/scoreRevealCoordinator.ts), [`src/features/notation/StaffNotation/PlaybackCursor.tsx`](../src/features/notation/StaffNotation/PlaybackCursor.tsx), [`src/features/notation/StaffNotation/PassivePlaybackCursor.tsx`](../src/features/notation/StaffNotation/PassivePlaybackCursor.tsx), [`src/features/notation/ScoreSelectionOverlay.tsx`](../src/features/notation/ScoreSelectionOverlay.tsx), [`src/features/notation/StaffNotation/StaffNotation.scss`](../src/features/notation/StaffNotation/StaffNotation.scss)
- **External imports** `react`
- **Consumers** [`src/pages/NotationPage/NotationPage.tsx`](../src/pages/NotationPage/NotationPage.tsx)
- **Public declarations**

```ts
function StaffNotation({
  score,
  registerReveal,
  isCurrent,
  trackId,
  preparationRequestId,
  timeSignature,
  clef,
  showCents,
  piano,
  splitMidi,
  zoom,
}: NotationRenderOptions & {
  isCurrent?: (() => boolean) | undefined;
  trackId: string;
  preparationRequestId: number;
  registerReveal: RegisterRevealLayout;
}): Element;
```

- **Hooks used** `useState`, `useLayoutEffect`

### [`src/features/notation/StaffNotation/passiveCursorProjection.ts`](../src/features/notation/StaffNotation/passiveCursorProjection.ts)

Source module for passive cursor projection. Its public declarations and direct dependencies are listed below.

- **Internal dependencies** [`src/engines/notation/scoreGeometry.ts`](../src/engines/notation/scoreGeometry.ts)
- **Consumers** [`src/features/notation/StaffNotation/PassivePlaybackCursor.tsx`](../src/features/notation/StaffNotation/PassivePlaybackCursor.tsx)
- **Test references** [`src/tests/notationNavigation.test.ts`](../src/tests/notationNavigation.test.ts), [`src/tests/notationSynchronizationPlayback.test.ts`](../src/tests/notationSynchronizationPlayback.test.ts)
- **Public declarations**

```ts
function createPassiveCursorProjection(
  layout: RepresentationLayout,
  current: LayoutIdentity,
):
  | ((
      beat: number,
    ) => {
      sourceBeat: number;
      x: number;
      systemIndex: number;
      layoutVersion: number;
      measureIndex: number;
      bounds: ScoreBounds;
    } | null)
  | null;
```

### [`src/features/notation/StaffNotation/scoreFollow.ts`](../src/features/notation/StaffNotation/scoreFollow.ts)

Source module for score follow. Its public declarations and direct dependencies are listed below.

- **Internal dependencies** [`src/stores/sequencer.store.ts`](../src/stores/sequencer.store.ts)
- **Consumers** [`src/features/notation/StaffNotation/useScoreReveal.ts`](../src/features/notation/StaffNotation/useScoreReveal.ts)
- **Test references** [`src/tests/notationNavigation.test.ts`](../src/tests/notationNavigation.test.ts), [`src/tests/scoreFollow.test.ts`](../src/tests/scoreFollow.test.ts)
- **Public declarations**

```ts
type FollowMode
const DEFAULT_FOLLOW_MODE: FollowMode
function followAfterInput(mode: FollowMode, input: "manual" | "programmatic" | "toggle"): FollowMode
function shouldRevealSystem(mode: FollowMode, command: PlaybackNavigation, visible: boolean): boolean
function scoreScrollBehavior(reducedMotion: boolean): ScrollBehavior
```

### [`src/features/notation/StaffNotation/scoreRevealCoordinator.ts`](../src/features/notation/StaffNotation/scoreRevealCoordinator.ts)

Combines view geometry, visibility and scroll limits into one reveal decision. Priority is Standard by default unless explicitly changed.

- **Internal dependencies** [`src/engines/notation/scoreGeometry.ts`](../src/engines/notation/scoreGeometry.ts), [`src/stores/sequencer.store.ts`](../src/stores/sequencer.store.ts)
- **Consumers** [`src/features/notation/StaffNotation/StaffNotation.tsx`](../src/features/notation/StaffNotation/StaffNotation.tsx), [`src/features/notation/StaffNotation/useScoreReveal.ts`](../src/features/notation/StaffNotation/useScoreReveal.ts), [`src/features/notation/Tablature/Tablature.tsx`](../src/features/notation/Tablature/Tablature.tsx), [`src/features/notation/useScoreEditor.ts`](../src/features/notation/useScoreEditor.ts)
- **Test references** [`src/tests/notationNavigation.test.ts`](../src/tests/notationNavigation.test.ts), [`src/tests/scoreRevealCoordinator.test.ts`](../src/tests/scoreRevealCoordinator.test.ts)
- **Public declarations**

```ts
type RevealView
function nearestReveal(target: Range, viewport: Range, current: number, maximum: number): Range
function chooseReveal<T extends RevealTarget>(targets: readonly T[], priority: RevealView, current: number): { top: number; targets: readonly T[]; }
function createRevealIntentTracker(revision?: number): { observe(navigation: Navigation, beat: number): void; read: () => (Navigation & { beat: number; }) | null; complete: () => void; }
interface RevealLayout
type RegisterRevealLayout
function registerDrawing(register: RegisterRevealLayout, view: RevealView, score: LayoutSnapshot, svg: SVGSVGElement, scrollport: HTMLElement, isCurrent: () => boolean): (() => void) | undefined
function projectReveal(view: RevealView, layout: RevealLayout, workspace: HTMLElement, beat: number, kind: PlaybackNavigation): { view: RevealView; element: HTMLElement; system: number; vertical: Range; horizontal: number | null; } | null
```

### [`src/features/notation/StaffNotation/useScoreReveal.ts`](../src/features/notation/StaffNotation/useScoreReveal.ts)

Owns one shared Follow state and reveal process. Resolves viewport targets on actual transport beats and cancels obsolete requests; explicit Seek is issued by measure navigation only.

- **Internal dependencies** [`src/core/types/notation.types.ts`](../src/core/types/notation.types.ts), [`src/stores/sequencer.store.ts`](../src/stores/sequencer.store.ts), [`src/features/notation/StaffNotation/scoreFollow.ts`](../src/features/notation/StaffNotation/scoreFollow.ts), [`src/features/notation/StaffNotation/scoreRevealCoordinator.ts`](../src/features/notation/StaffNotation/scoreRevealCoordinator.ts)
- **External imports** `react`
- **Consumers** [`src/pages/NotationPage/NotationPage.tsx`](../src/pages/NotationPage/NotationPage.tsx)
- **Public declarations**

```ts
function useScoreReveal(
  page: RefObject<HTMLElement | null>,
  input: object | null,
  mode: NotationMode,
): {
  register: RegisterRevealLayout;
  follow: 'following' | 'suspended' | 'off';
  priority: 'standard' | 'tablature';
  setPriority: Dispatch<SetStateAction<'standard' | 'tablature'>>;
  unavailable: string;
  toggleFollow(): void;
};
```

- **Hooks used** `useScoreReveal`, `useState`, `useRef`, `useLayoutEffect`

### [`src/features/notation/Tablature/Tablature.scss`](../src/features/notation/Tablature/Tablature.scss)

SCSS selectors and styles for tablature. Consumed by the listed application entry or component.

- **Consumers** [`src/features/notation/Tablature/Tablature.tsx`](../src/features/notation/Tablature/Tablature.tsx)

### [`src/features/notation/Tablature/Tablature.tsx`](../src/features/notation/Tablature/Tablature.tsx)

React view for tablature. Consumes the modules and stores listed below.

- **Internal dependencies** [`src/engines/notation/TablatureEngine.ts`](../src/engines/notation/TablatureEngine.ts), [`src/engines/notation/scoreGeometry.ts`](../src/engines/notation/scoreGeometry.ts), [`src/features/notation/StaffNotation/scoreRevealCoordinator.ts`](../src/features/notation/StaffNotation/scoreRevealCoordinator.ts), [`src/features/notation/StaffNotation/PassivePlaybackCursor.tsx`](../src/features/notation/StaffNotation/PassivePlaybackCursor.tsx), [`src/features/notation/ScoreSelectionOverlay.tsx`](../src/features/notation/ScoreSelectionOverlay.tsx), [`src/features/notation/Tablature/Tablature.scss`](../src/features/notation/Tablature/Tablature.scss)
- **External imports** `react`
- **Consumers** [`src/pages/NotationPage/NotationPage.tsx`](../src/pages/NotationPage/NotationPage.tsx)
- **Public declarations**

```ts
function Tablature({
  registerReveal,
  notes,
  score,
  isCurrent,
  trackId,
  preparationRequestId,
  timeSignature,
  tuning,
  maxStretch,
  showCents,
}: TablatureProps): Element;
type TablatureProps = TablatureRenderOptions & {
  registerReveal: RegisterRevealLayout;
  isCurrent?: () => boolean;
  trackId: string;
  preparationRequestId: number;
};
```

- **Hooks used** `useState`, `useMemo`, `useLayoutEffect`

### [`src/features/notation/scoreEditDraft.ts`](../src/features/notation/scoreEditDraft.ts)

Provides one-way draft validity and synchronous state/gate subscriptions to prevent ABA revival even when old values return.

- **Internal dependencies** [`src/stores/composition.store.ts`](../src/stores/composition.store.ts), [`src/stores/compositionEditGate.ts`](../src/stores/compositionEditGate.ts)
- **Consumers** [`src/features/notation/useScoreEditor.ts`](../src/features/notation/useScoreEditor.ts)
- **Test references** [`src/tests/scoreEditDraft.test.ts`](../src/tests/scoreEditDraft.test.ts)
- **Public declarations**

```ts
function createScoreEditLifetime(): { current: () => boolean; invalidate: () => void };
function subscribeScoreEditInvalidation(
  store: Pick<
    UseBoundStore<
      WithPersist<
        StoreApi<CompositionState>,
        { composition: Composition; selectedTrackId: string | null }
      >
    >,
    'subscribe'
  >,
  gate: Pick<
    {
      subscribe(listener: () => void): () => void;
      isLocked: () => boolean;
      acquire(): symbol | undefined;
      transfer(current: symbol): symbol | undefined;
      release(current: symbol): boolean;
    },
    'subscribe' | 'isLocked'
  >,
  invalidate: () => void,
): () => void;
```

### [`src/features/notation/scorePreparationSession.ts`](../src/features/notation/scorePreparationSession.ts)

Owns a cancellable, shared preparation request for selected track, notes, extent and meter. Presentation-only controls reuse this result. Publishes only current requests.

- **Internal dependencies** [`src/core/types/music.types.ts`](../src/core/types/music.types.ts), [`src/core/notation/score.ts`](../src/core/notation/score.ts)
- **Consumers** [`src/pages/NotationPage/NotationPage.tsx`](../src/pages/NotationPage/NotationPage.tsx)
- **Test references** [`src/tests/notationSynchronizationLifecycle.test.ts`](../src/tests/notationSynchronizationLifecycle.test.ts), [`src/tests/scoreEditSynchronization.test.ts`](../src/tests/scoreEditSynchronization.test.ts), [`src/tests/scorePreparationSession.test.ts`](../src/tests/scorePreparationSession.test.ts)
- **Public declarations**

```ts
interface PreparationInput
function samePreparationInput(a: PreparationInput, b: PreparationInput): boolean
function createScorePreparationSession({ schedule, cancel, workPerSlice, initialize, }: Scheduler): { attach(): () => void; getSnapshot: () => Snapshot; subscribe(listener: () => void): () => void; isCurrent: (requestId: number) => boolean; request(input: PreparationInput): number; cancel: () => void; }
```

### [`src/features/notation/useScoreEditor.ts`](../src/features/notation/useScoreEditor.ts)

Owns the transient inspector session, focus, pointer insertion, context invalidation and scoped preview request. Commits only via the canonical guarded mutation.

- **Internal dependencies** [`src/core/types/composition.types.ts`](../src/core/types/composition.types.ts), [`src/core/types/music.types.ts`](../src/core/types/music.types.ts), [`src/core/types/notation.types.ts`](../src/core/types/notation.types.ts), [`src/core/music/notes.ts`](../src/core/music/notes.ts), [`src/core/composition/scoreEdit.ts`](../src/core/composition/scoreEdit.ts), [`src/core/notation/tablature.ts`](../src/core/notation/tablature.ts), [`src/engines/notation/scoreGeometry.ts`](../src/engines/notation/scoreGeometry.ts), [`src/stores/composition.store.ts`](../src/stores/composition.store.ts), [`src/engines/audio/AudioEngine.ts`](../src/engines/audio/AudioEngine.ts), [`src/stores/compositionEditGate.ts`](../src/stores/compositionEditGate.ts), [`src/features/notation/scoreEditDraft.ts`](../src/features/notation/scoreEditDraft.ts), [`src/features/notation/ScoreNoteInspector.tsx`](../src/features/notation/ScoreNoteInspector.tsx), [`src/features/notation/StaffNotation/scoreRevealCoordinator.ts`](../src/features/notation/StaffNotation/scoreRevealCoordinator.ts)
- **External imports** `react`
- **Consumers** [`src/pages/NotationPage/NotationPage.tsx`](../src/pages/NotationPage/NotationPage.tsx)
- **Public declarations**

```ts
function useScoreEditor(
  page: RefObject<HTMLElement | null>,
  registerReveal: RegisterRevealLayout,
  mode: NotationMode,
  tuning: InstrumentTuning,
  stretch: number,
  extent: number,
): {
  selected: string | null;
  hasTrack: boolean;
  canUndo: boolean;
  canRedo: boolean;
  locked: boolean;
  draft: Draft | null;
  stale: boolean;
  placing: boolean;
  message: string;
  open: (kind: 'insert' | 'update', beat?: number, origin?: RevealLayout | undefined) => void;
  close: () => void;
  apply: (values: ScoreValues, pair: FretDraft | undefined, remove: boolean) => string;
  register: RegisterRevealLayout;
  invalidate: () => void;
  onPointerDown: (event: PointerEvent<HTMLElement>) => void;
  audition: (hz: number) => void;
  togglePlacement: () => void;
};
```

- **Hooks used** `useScoreEditor`, `useCompositionStore`, `useSyncExternalStore`, `useState`, `useRef`, `useCallback`, `useLayoutEffect`

### [`src/features/piano-roll/NoteInspector.tsx`](../src/features/piano-roll/NoteInspector.tsx)

React view for note inspector. Consumes the modules and stores listed below.

- **Internal dependencies** [`src/stores/compositionEditGate.ts`](../src/stores/compositionEditGate.ts), [`src/stores/composition.store.ts`](../src/stores/composition.store.ts), [`src/stores/sequencer.store.ts`](../src/stores/sequencer.store.ts), [`src/core/geometry/noteClock.ts`](../src/core/geometry/noteClock.ts)
- **External imports** `lucide-react`
- **Consumers** [`src/pages/ComposerPage/ComposerPage.tsx`](../src/pages/ComposerPage/ComposerPage.tsx), [`src/pages/PianoRollPage/PianoRollPage.tsx`](../src/pages/PianoRollPage/PianoRollPage.tsx)
- **Public declarations**

```ts
function NoteInspector(): Element;
```

- **Hooks used** `useCompositionStore`, `useSequencerStore`

### [`src/features/piano-roll/PianoRoll.tsx`](../src/features/piano-roll/PianoRoll.tsx)

React view for piano roll. Consumes the modules and stores listed below.

- **Internal dependencies** [`src/core/music/frequency.ts`](../src/core/music/frequency.ts), [`src/core/music/notes.ts`](../src/core/music/notes.ts), [`src/features/composer/timelineDisplay.ts`](../src/features/composer/timelineDisplay.ts), [`src/core/composition/composition.ts`](../src/core/composition/composition.ts), [`src/stores/compositionEditGate.ts`](../src/stores/compositionEditGate.ts), [`src/stores/composition.store.ts`](../src/stores/composition.store.ts), [`src/stores/sequencer.store.ts`](../src/stores/sequencer.store.ts), [`src/stores/audio.store.ts`](../src/stores/audio.store.ts)
- **External imports** `react`
- **Consumers** [`src/pages/ComposerPage/ComposerPage.tsx`](../src/pages/ComposerPage/ComposerPage.tsx), [`src/pages/PianoRollPage/PianoRollPage.tsx`](../src/pages/PianoRollPage/PianoRollPage.tsx)
- **Public declarations**

```ts
function PianoRoll(): Element | null;
```

- **Hooks used** `useState`, `useCompositionStore`, `useSequencerStore`, `useAudioStore`

### [`src/features/sound/PianoKeyboard/PianoKeyboard.scss`](../src/features/sound/PianoKeyboard/PianoKeyboard.scss)

SCSS selectors and styles for piano keyboard. Consumed by the listed application entry or component.

- **Consumers** [`src/features/sound/PianoKeyboard/PianoKeyboard.tsx`](../src/features/sound/PianoKeyboard/PianoKeyboard.tsx)

### [`src/features/sound/PianoKeyboard/PianoKeyboard.tsx`](../src/features/sound/PianoKeyboard/PianoKeyboard.tsx)

React view for piano keyboard. Consumes the modules and stores listed below.

- **Internal dependencies** [`src/core/music/frequency.ts`](../src/core/music/frequency.ts), [`src/core/music/notes.ts`](../src/core/music/notes.ts), [`src/stores/audio.store.ts`](../src/stores/audio.store.ts), [`src/features/sound/PianoKeyboard/PianoKeyboard.scss`](../src/features/sound/PianoKeyboard/PianoKeyboard.scss)
- **External imports** `react`
- **Consumers** [`src/pages/SoundPage/SoundPage.tsx`](../src/pages/SoundPage/SoundPage.tsx)
- **Public declarations**

```ts
function PianoKeyboard(): Element;
```

- **Hooks used** `useAudioStore`

### [`src/features/sound/SoundLab/SoundLab.scss`](../src/features/sound/SoundLab/SoundLab.scss)

SCSS selectors and styles for sound lab. Consumed by the listed application entry or component.

- **Consumers** [`src/features/sound/SoundLab/SoundLab.tsx`](../src/features/sound/SoundLab/SoundLab.tsx)

### [`src/features/sound/SoundLab/SoundLab.tsx`](../src/features/sound/SoundLab/SoundLab.tsx)

React view for sound lab. Consumes the modules and stores listed below.

- **Internal dependencies** [`src/core/types/audio.types.ts`](../src/core/types/audio.types.ts), [`src/core/music/notes.ts`](../src/core/music/notes.ts), [`src/engines/audio/constants.ts`](../src/engines/audio/constants.ts), [`src/stores/audio.store.ts`](../src/stores/audio.store.ts), [`src/features/sound/SoundLab/SoundLab.scss`](../src/features/sound/SoundLab/SoundLab.scss)
- **External imports** `lucide-react`
- **Consumers** [`src/pages/SoundPage/SoundPage.tsx`](../src/pages/SoundPage/SoundPage.tsx)
- **Public declarations**

```ts
function SoundLab(): Element;
```

- **Hooks used** `useAudioStore`

### [`src/features/theory/CircleOfFifths/CircleOfFifths.scss`](../src/features/theory/CircleOfFifths/CircleOfFifths.scss)

SCSS selectors and styles for circle of fifths. Consumed by the listed application entry or component.

- **Consumers** [`src/features/theory/CircleOfFifths/CircleOfFifths.tsx`](../src/features/theory/CircleOfFifths/CircleOfFifths.tsx)

### [`src/features/theory/CircleOfFifths/CircleOfFifths.tsx`](../src/features/theory/CircleOfFifths/CircleOfFifths.tsx)

React view for circle of fifths. Consumes the modules and stores listed below.

- **Internal dependencies** [`src/core/music/circleOfFifths.ts`](../src/core/music/circleOfFifths.ts), [`src/features/theory/CircleOfFifths/CircleOfFifths.scss`](../src/features/theory/CircleOfFifths/CircleOfFifths.scss)
- **Consumers** [`src/features/theory/TheoryLab/TheoryLab.tsx`](../src/features/theory/TheoryLab/TheoryLab.tsx)
- **Public declarations**

```ts
function CircleOfFifths({ root, onSelect }: Props): Element;
interface Props {
  root: number;
  onSelect: (pitchClass: number) => void;
}
```

### [`src/features/theory/TheoryLab/TheoryLab.scss`](../src/features/theory/TheoryLab/TheoryLab.scss)

SCSS selectors and styles for theory lab. Consumed by the listed application entry or component.

- **Consumers** [`src/features/theory/TheoryLab/TheoryLab.tsx`](../src/features/theory/TheoryLab/TheoryLab.tsx)

### [`src/features/theory/TheoryLab/TheoryLab.tsx`](../src/features/theory/TheoryLab/TheoryLab.tsx)

React view for theory lab. Consumes the modules and stores listed below.

- **Internal dependencies** [`src/core/types/theory.types.ts`](../src/core/types/theory.types.ts), [`src/core/music/scales.ts`](../src/core/music/scales.ts), [`src/core/music/harmony.ts`](../src/core/music/harmony.ts), [`src/core/music/chords.ts`](../src/core/music/chords.ts), [`src/core/music/progressions.ts`](../src/core/music/progressions.ts), [`src/core/music/quantization.ts`](../src/core/music/quantization.ts), [`src/core/music/frequency.ts`](../src/core/music/frequency.ts), [`src/stores/audio.store.ts`](../src/stores/audio.store.ts), [`src/stores/project.store.ts`](../src/stores/project.store.ts), [`src/features/theory/CircleOfFifths/CircleOfFifths.tsx`](../src/features/theory/CircleOfFifths/CircleOfFifths.tsx), [`src/features/theory/TheoryLab/TheoryLab.scss`](../src/features/theory/TheoryLab/TheoryLab.scss)
- **External imports** `react`, `lucide-react`
- **Consumers** [`src/pages/TheoryPage/TheoryPage.tsx`](../src/pages/TheoryPage/TheoryPage.tsx)
- **Public declarations**

```ts
function TheoryLab(): Element;
```

- **Hooks used** `useState`, `useRef`, `useAudioStore`, `useProjectStore`, `useEffect`

## src/layouts

### [`src/layouts/AppLayout/AppLayout.scss`](../src/layouts/AppLayout/AppLayout.scss)

SCSS selectors and styles for app layout. Consumed by the listed application entry or component.

- **Consumers** [`src/layouts/AppLayout/AppLayout.tsx`](../src/layouts/AppLayout/AppLayout.tsx)

### [`src/layouts/AppLayout/AppLayout.tsx`](../src/layouts/AppLayout/AppLayout.tsx)

React view for app layout. Consumes the modules and stores listed below.

- **Internal dependencies** [`src/components/Sidebar/Sidebar.tsx`](../src/components/Sidebar/Sidebar.tsx), [`src/components/Header/Header.tsx`](../src/components/Header/Header.tsx), [`src/components/Transport/Transport.tsx`](../src/components/Transport/Transport.tsx), [`src/components/StatusBar/StatusBar.tsx`](../src/components/StatusBar/StatusBar.tsx), [`src/layouts/AppLayout/AppLayout.scss`](../src/layouts/AppLayout/AppLayout.scss)
- **External imports** `react-router-dom`
- **Consumers** [`src/app/router.tsx`](../src/app/router.tsx)
- **Public declarations**

```ts
function AppLayout(): Element;
```

## src

### [`src/main.tsx`](../src/main.tsx)

Mounts React into #root and loads the global SCSS entry point.

- **Internal dependencies** [`src/App.tsx`](../src/App.tsx), [`src/styles/main.scss`](../src/styles/main.scss)
- **External imports** `react`, `react-dom/client`

## src/pages

### [`src/pages/ComposerPage/ComposerPage.scss`](../src/pages/ComposerPage/ComposerPage.scss)

SCSS selectors and styles for composer page. Consumed by the listed application entry or component.

- **Consumers** [`src/pages/ComposerPage/ComposerPage.tsx`](../src/pages/ComposerPage/ComposerPage.tsx), [`src/pages/PianoRollPage/PianoRollPage.tsx`](../src/pages/PianoRollPage/PianoRollPage.tsx)

### [`src/pages/ComposerPage/ComposerPage.tsx`](../src/pages/ComposerPage/ComposerPage.tsx)

React view for composer page. Consumes the modules and stores listed below.

- **Internal dependencies** [`src/features/composer/TrackList.tsx`](../src/features/composer/TrackList.tsx), [`src/features/composer/Timeline.tsx`](../src/features/composer/Timeline.tsx), [`src/features/piano-roll/PianoRoll.tsx`](../src/features/piano-roll/PianoRoll.tsx), [`src/features/piano-roll/NoteInspector.tsx`](../src/features/piano-roll/NoteInspector.tsx), [`src/stores/composition.store.ts`](../src/stores/composition.store.ts), [`src/stores/sequencer.store.ts`](../src/stores/sequencer.store.ts), [`src/pages/ComposerPage/ComposerPage.scss`](../src/pages/ComposerPage/ComposerPage.scss)
- **External imports** `lucide-react`
- **Consumers** [`src/app/router.tsx`](../src/app/router.tsx)
- **Public declarations**

```ts
function ComposerPage(): Element;
```

- **Hooks used** `useCompositionStore`, `useSequencerStore`

### [`src/pages/GeometryPage/GeometryPage.scss`](../src/pages/GeometryPage/GeometryPage.scss)

SCSS selectors and styles for geometry page. Consumed by the listed application entry or component.

- **Consumers** [`src/pages/GeometryPage/GeometryPage.tsx`](../src/pages/GeometryPage/GeometryPage.tsx)

### [`src/pages/GeometryPage/GeometryPage.tsx`](../src/pages/GeometryPage/GeometryPage.tsx)

React view for geometry page. Consumes the modules and stores listed below.

- **Internal dependencies** [`src/features/geometry/NoteClock.tsx`](../src/features/geometry/NoteClock.tsx), [`src/features/geometry/SpiralView.tsx`](../src/features/geometry/SpiralView.tsx), [`src/features/geometry/AngleGenerator.tsx`](../src/features/geometry/AngleGenerator.tsx), [`src/features/geometry/HarmonicGeometry.tsx`](../src/features/geometry/HarmonicGeometry.tsx), [`src/features/geometry/LissajousView.tsx`](../src/features/geometry/LissajousView.tsx), [`src/stores/audio.store.ts`](../src/stores/audio.store.ts), [`src/pages/GeometryPage/GeometryPage.scss`](../src/pages/GeometryPage/GeometryPage.scss)
- **External imports** `react`, `lucide-react`
- **Consumers** [`src/app/router.tsx`](../src/app/router.tsx)
- **Public declarations**

```ts
function GeometryPage(): Element;
```

- **Hooks used** `useState`, `useAudioStore`

### [`src/pages/MathematicsPage/MathematicsPage.scss`](../src/pages/MathematicsPage/MathematicsPage.scss)

SCSS selectors and styles for mathematics page. Consumed by the listed application entry or component.

- **Consumers** [`src/pages/MathematicsPage/MathematicsPage.tsx`](../src/pages/MathematicsPage/MathematicsPage.tsx)

### [`src/pages/MathematicsPage/MathematicsPage.tsx`](../src/pages/MathematicsPage/MathematicsPage.tsx)

React view for mathematics page. Consumes the modules and stores listed below.

- **Internal dependencies** [`src/core/composition/generators.ts`](../src/core/composition/generators.ts), [`src/core/composition/quantization.ts`](../src/core/composition/quantization.ts), [`src/core/composition/hybrid.ts`](../src/core/composition/hybrid.ts), [`src/core/composition/rhythm.ts`](../src/core/composition/rhythm.ts), [`src/core/composition/sequence.ts`](../src/core/composition/sequence.ts), [`src/core/music/frequency.ts`](../src/core/music/frequency.ts), [`src/stores/audio.store.ts`](../src/stores/audio.store.ts), [`src/stores/project.store.ts`](../src/stores/project.store.ts), [`src/features/mathematics/SequencePreview.tsx`](../src/features/mathematics/SequencePreview.tsx), [`src/features/mathematics/transferSequence.ts`](../src/features/mathematics/transferSequence.ts), [`src/stores/sequencer.store.ts`](../src/stores/sequencer.store.ts), [`src/pages/MathematicsPage/MathematicsPage.scss`](../src/pages/MathematicsPage/MathematicsPage.scss)
- **External imports** `react`, `lucide-react`, `react-router-dom`
- **Consumers** [`src/app/router.tsx`](../src/app/router.tsx)
- **Public declarations**

```ts
function MathematicsPage(): Element;
```

- **Hooks used** `useState`, `useRef`, `useProjectStore`, `useAudioStore`, `useSequencerStore`, `useMemo`, `useEffect`

### [`src/pages/NotationPage/NotationPage.scss`](../src/pages/NotationPage/NotationPage.scss)

SCSS selectors and styles for notation page. Consumed by the listed application entry or component.

- **Consumers** [`src/pages/NotationPage/NotationPage.tsx`](../src/pages/NotationPage/NotationPage.tsx)

### [`src/pages/NotationPage/NotationPage.tsx`](../src/pages/NotationPage/NotationPage.tsx)

Composes one preparation session, inspector, reveal coordinator, diagnostics, and active Standard, Tablature or Piano views.

- **Internal dependencies** [`src/core/types/music.types.ts`](../src/core/types/music.types.ts), [`src/core/notation/score.ts`](../src/core/notation/score.ts), [`src/core/types/notation.types.ts`](../src/core/types/notation.types.ts), [`src/core/notation/tunings.ts`](../src/core/notation/tunings.ts), [`src/core/notation/pianoStaffProjection.ts`](../src/core/notation/pianoStaffProjection.ts), [`src/features/notation/scorePreparationSession.ts`](../src/features/notation/scorePreparationSession.ts), [`src/core/music/notes.ts`](../src/core/music/notes.ts), [`src/core/composition/composition.ts`](../src/core/composition/composition.ts), [`src/stores/composition.store.ts`](../src/stores/composition.store.ts), [`src/features/notation/StaffNotation/StaffNotation.tsx`](../src/features/notation/StaffNotation/StaffNotation.tsx), [`src/features/notation/StaffNotation/useScoreReveal.ts`](../src/features/notation/StaffNotation/useScoreReveal.ts), [`src/features/notation/StaffNotation/MeasureNavigation.tsx`](../src/features/notation/StaffNotation/MeasureNavigation.tsx), [`src/core/notation/measures.ts`](../src/core/notation/measures.ts), [`src/features/notation/Tablature/Tablature.tsx`](../src/features/notation/Tablature/Tablature.tsx), [`src/features/notation/ScoreNoteInspector.tsx`](../src/features/notation/ScoreNoteInspector.tsx), [`src/features/notation/useScoreEditor.ts`](../src/features/notation/useScoreEditor.ts), [`src/pages/NotationPage/NotationPage.scss`](../src/pages/NotationPage/NotationPage.scss)
- **External imports** `react`, `lucide-react`
- **Consumers** [`src/app/router.tsx`](../src/app/router.tsx)
- **Public declarations**

```ts
function NotationPage(): Element;
```

- **Hooks used** `useCompositionStore`, `useState`, `useSyncExternalStore`, `useMemo`, `useScoreReveal`, `useScoreEditor`, `useLayoutEffect`, `useCallback`

### [`src/pages/OverviewPage/OverviewPage.scss`](../src/pages/OverviewPage/OverviewPage.scss)

SCSS selectors and styles for overview page. Consumed by the listed application entry or component.

- **Consumers** [`src/pages/OverviewPage/OverviewPage.tsx`](../src/pages/OverviewPage/OverviewPage.tsx)

### [`src/pages/OverviewPage/OverviewPage.tsx`](../src/pages/OverviewPage/OverviewPage.tsx)

React view for overview page. Consumes the modules and stores listed below.

- **Internal dependencies** [`src/app/navigation.ts`](../src/app/navigation.ts), [`src/features/frequency/FrequencyConverter.tsx`](../src/features/frequency/FrequencyConverter.tsx), [`src/pages/OverviewPage/OverviewPage.scss`](../src/pages/OverviewPage/OverviewPage.scss)
- **External imports** `react-router-dom`, `lucide-react`
- **Consumers** [`src/app/router.tsx`](../src/app/router.tsx)
- **Public declarations**

```ts
function OverviewPage(): Element;
```

### [`src/pages/PianoRollPage/PianoRollPage.tsx`](../src/pages/PianoRollPage/PianoRollPage.tsx)

React view for piano roll page. Consumes the modules and stores listed below.

- **Internal dependencies** [`src/features/piano-roll/PianoRoll.tsx`](../src/features/piano-roll/PianoRoll.tsx), [`src/features/piano-roll/NoteInspector.tsx`](../src/features/piano-roll/NoteInspector.tsx), [`src/stores/composition.store.ts`](../src/stores/composition.store.ts), [`src/stores/sequencer.store.ts`](../src/stores/sequencer.store.ts), [`src/pages/ComposerPage/ComposerPage.scss`](../src/pages/ComposerPage/ComposerPage.scss)
- **Consumers** [`src/app/router.tsx`](../src/app/router.tsx)
- **Public declarations**

```ts
function PianoRollPage(): Element;
```

- **Hooks used** `useCompositionStore`, `useSequencerStore`

### [`src/pages/SoundPage/SoundPage.tsx`](../src/pages/SoundPage/SoundPage.tsx)

React view for sound page. Consumes the modules and stores listed below.

- **Internal dependencies** [`src/features/sound/SoundLab/SoundLab.tsx`](../src/features/sound/SoundLab/SoundLab.tsx), [`src/features/sound/PianoKeyboard/PianoKeyboard.tsx`](../src/features/sound/PianoKeyboard/PianoKeyboard.tsx)
- **Consumers** [`src/app/router.tsx`](../src/app/router.tsx)
- **Public declarations**

```ts
function SoundPage(): Element;
```

### [`src/pages/TheoryPage/TheoryPage.tsx`](../src/pages/TheoryPage/TheoryPage.tsx)

React view for theory page. Consumes the modules and stores listed below.

- **Internal dependencies** [`src/features/theory/TheoryLab/TheoryLab.tsx`](../src/features/theory/TheoryLab/TheoryLab.tsx)
- **Consumers** [`src/app/router.tsx`](../src/app/router.tsx)
- **Public declarations**

```ts
function TheoryPage(): Element;
```

### [`src/pages/WorkspacePage/WorkspacePage.tsx`](../src/pages/WorkspacePage/WorkspacePage.tsx)

Renders actual placeholder screens for navigation items without dedicated functional pages.

- **Internal dependencies** [`src/app/navigation.ts`](../src/app/navigation.ts)
- **Consumers** [`src/app/router.tsx`](../src/app/router.tsx)
- **Public declarations**

```ts
function WorkspacePage({ item }: WorkspacePageProps): Element;
interface WorkspacePageProps {
  item: NavigationItem;
}
```

## src/stores

### [`src/stores/audio.store.ts`](../src/stores/audio.store.ts)

Owns transient sound-lab preview settings, readiness and errors. Delegates audio graph work to AudioEngine.

- **Internal dependencies** [`src/engines/audio/AudioEngine.ts`](../src/engines/audio/AudioEngine.ts), [`src/engines/audio/constants.ts`](../src/engines/audio/constants.ts), [`src/core/types/audio.types.ts`](../src/core/types/audio.types.ts)
- **External imports** `zustand`
- **Consumers** [`src/components/StatusBar/StatusBar.tsx`](../src/components/StatusBar/StatusBar.tsx), [`src/components/Transport/Transport.tsx`](../src/components/Transport/Transport.tsx), [`src/features/frequency/FrequencyConverter.tsx`](../src/features/frequency/FrequencyConverter.tsx), [`src/features/piano-roll/PianoRoll.tsx`](../src/features/piano-roll/PianoRoll.tsx), [`src/features/sound/PianoKeyboard/PianoKeyboard.tsx`](../src/features/sound/PianoKeyboard/PianoKeyboard.tsx), [`src/features/sound/SoundLab/SoundLab.tsx`](../src/features/sound/SoundLab/SoundLab.tsx), [`src/features/theory/TheoryLab/TheoryLab.tsx`](../src/features/theory/TheoryLab/TheoryLab.tsx), [`src/pages/GeometryPage/GeometryPage.tsx`](../src/pages/GeometryPage/GeometryPage.tsx), [`src/pages/MathematicsPage/MathematicsPage.tsx`](../src/pages/MathematicsPage/MathematicsPage.tsx), [`src/stores/sequencer.store.ts`](../src/stores/sequencer.store.ts)
- **Test references** [`src/tests/mathematicsTransfer.test.ts`](../src/tests/mathematicsTransfer.test.ts), [`src/tests/notationNavigation.test.ts`](../src/tests/notationNavigation.test.ts), [`src/tests/notationSelectionIntegration.test.ts`](../src/tests/notationSelectionIntegration.test.ts), [`src/tests/notationSynchronizationPlayback.test.ts`](../src/tests/notationSynchronizationPlayback.test.ts), [`src/tests/sequencer.integration.test.ts`](../src/tests/sequencer.integration.test.ts)
- **Public declarations**

```ts
const useAudioStore: UseBoundStore<StoreApi<AudioState>>;
```

### [`src/stores/composition.store.ts`](../src/stores/composition.store.ts)

Owns canonical composition, track/note selection, atomic score commands and bounded history. Persists only composition and selectedTrackId. Q4 resets notes and track selection on Undo/Redo.

- **Internal dependencies** [`src/core/types/composition.types.ts`](../src/core/types/composition.types.ts), [`src/core/types/music.types.ts`](../src/core/types/music.types.ts), [`src/core/composition/composition.ts`](../src/core/composition/composition.ts), [`src/core/music/notes.ts`](../src/core/music/notes.ts), [`src/core/composition/scoreEdit.ts`](../src/core/composition/scoreEdit.ts), [`src/stores/compositionEditGate.ts`](../src/stores/compositionEditGate.ts)
- **External imports** `zustand`, `zustand/middleware`
- **Consumers** [`src/components/Transport/Transport.tsx`](../src/components/Transport/Transport.tsx), [`src/features/composer/Timeline.tsx`](../src/features/composer/Timeline.tsx), [`src/features/composer/TrackList.tsx`](../src/features/composer/TrackList.tsx), [`src/features/mathematics/transferSequence.ts`](../src/features/mathematics/transferSequence.ts), [`src/features/notation/ScoreNoteInspector.tsx`](../src/features/notation/ScoreNoteInspector.tsx), [`src/features/notation/ScoreSelectionOverlay.tsx`](../src/features/notation/ScoreSelectionOverlay.tsx), [`src/features/notation/scoreEditDraft.ts`](../src/features/notation/scoreEditDraft.ts), [`src/features/notation/useScoreEditor.ts`](../src/features/notation/useScoreEditor.ts), [`src/features/piano-roll/NoteInspector.tsx`](../src/features/piano-roll/NoteInspector.tsx), [`src/features/piano-roll/PianoRoll.tsx`](../src/features/piano-roll/PianoRoll.tsx), [`src/pages/ComposerPage/ComposerPage.tsx`](../src/pages/ComposerPage/ComposerPage.tsx), [`src/pages/NotationPage/NotationPage.tsx`](../src/pages/NotationPage/NotationPage.tsx), [`src/pages/PianoRollPage/PianoRollPage.tsx`](../src/pages/PianoRollPage/PianoRollPage.tsx), [`src/stores/sequencer.store.ts`](../src/stores/sequencer.store.ts)
- **Test references** [`src/tests/mathematicsTransfer.test.ts`](../src/tests/mathematicsTransfer.test.ts), [`src/tests/notationNavigation.test.ts`](../src/tests/notationNavigation.test.ts), [`src/tests/notationSelectionIntegration.test.ts`](../src/tests/notationSelectionIntegration.test.ts), [`src/tests/notationSynchronizationPlayback.test.ts`](../src/tests/notationSynchronizationPlayback.test.ts), [`src/tests/scoreEditDraft.test.ts`](../src/tests/scoreEditDraft.test.ts), [`src/tests/scoreEditHistoryIntegration.test.ts`](../src/tests/scoreEditHistoryIntegration.test.ts), [`src/tests/scoreEditInteraction.test.ts`](../src/tests/scoreEditInteraction.test.ts), [`src/tests/scoreEditRecovery.test.ts`](../src/tests/scoreEditRecovery.test.ts), [`src/tests/scoreEditSynchronization.test.ts`](../src/tests/scoreEditSynchronization.test.ts), [`src/tests/scoreEditTransaction.test.ts`](../src/tests/scoreEditTransaction.test.ts), [`src/tests/sequencer.integration.test.ts`](../src/tests/sequencer.integration.test.ts)
- **Public declarations**

```ts
type ScoreEditResult
const useCompositionStore: UseBoundStore<WithPersist<StoreApi<CompositionState>, { composition: Composition; selectedTrackId: string | null; }>>
```

### [`src/stores/compositionEditGate.ts`](../src/stores/compositionEditGate.ts)

Owns a single token-based playback mutation lock. Subscribers observe acquire, transfer and release synchronously.

- **Consumers** [`src/features/mathematics/transferSequence.ts`](../src/features/mathematics/transferSequence.ts), [`src/features/notation/scoreEditDraft.ts`](../src/features/notation/scoreEditDraft.ts), [`src/features/notation/useScoreEditor.ts`](../src/features/notation/useScoreEditor.ts), [`src/features/piano-roll/NoteInspector.tsx`](../src/features/piano-roll/NoteInspector.tsx), [`src/features/piano-roll/PianoRoll.tsx`](../src/features/piano-roll/PianoRoll.tsx), [`src/stores/composition.store.ts`](../src/stores/composition.store.ts), [`src/stores/sequencer.store.ts`](../src/stores/sequencer.store.ts)
- **Test references** [`src/tests/compositionEditGate.test.ts`](../src/tests/compositionEditGate.test.ts), [`src/tests/compositionEditProtection.test.ts`](../src/tests/compositionEditProtection.test.ts), [`src/tests/mathematicsTransfer.test.ts`](../src/tests/mathematicsTransfer.test.ts), [`src/tests/notationNavigation.test.ts`](../src/tests/notationNavigation.test.ts), [`src/tests/notationSelectionIntegration.test.ts`](../src/tests/notationSelectionIntegration.test.ts), [`src/tests/notationSynchronizationPlayback.test.ts`](../src/tests/notationSynchronizationPlayback.test.ts), [`src/tests/scoreEditDraft.test.ts`](../src/tests/scoreEditDraft.test.ts), [`src/tests/scoreEditHistoryIntegration.test.ts`](../src/tests/scoreEditHistoryIntegration.test.ts), [`src/tests/scoreEditRecovery.test.ts`](../src/tests/scoreEditRecovery.test.ts), [`src/tests/scoreEditSynchronization.test.ts`](../src/tests/scoreEditSynchronization.test.ts), [`src/tests/scoreEditTransaction.test.ts`](../src/tests/scoreEditTransaction.test.ts), [`src/tests/sequencer.integration.test.ts`](../src/tests/sequencer.integration.test.ts)
- **Public declarations**

```ts
function createCompositionEditGate(): {
  subscribe(listener: () => void): () => void;
  isLocked: () => boolean;
  acquire(): symbol | undefined;
  transfer(current: symbol): symbol | undefined;
  release(current: symbol): boolean;
};
const compositionEditGate: {
  subscribe(listener: () => void): () => void;
  isLocked: () => boolean;
  acquire(): symbol | undefined;
  transfer(current: symbol): symbol | undefined;
  release(current: symbol): boolean;
};
```

### [`src/stores/project.store.ts`](../src/stores/project.store.ts)

Owns separate laboratory BPM, loop, temperament and global volume settings for the session. Volume propagates into audio playback.

- **Internal dependencies** [`src/engines/audio/AudioEngine.ts`](../src/engines/audio/AudioEngine.ts)
- **External imports** `zustand`
- **Consumers** [`src/components/Header/Header.tsx`](../src/components/Header/Header.tsx), [`src/components/StatusBar/StatusBar.tsx`](../src/components/StatusBar/StatusBar.tsx), [`src/components/Transport/Transport.tsx`](../src/components/Transport/Transport.tsx), [`src/features/frequency/FrequencyConverter.tsx`](../src/features/frequency/FrequencyConverter.tsx), [`src/features/theory/TheoryLab/TheoryLab.tsx`](../src/features/theory/TheoryLab/TheoryLab.tsx), [`src/pages/MathematicsPage/MathematicsPage.tsx`](../src/pages/MathematicsPage/MathematicsPage.tsx), [`src/stores/sequencer.store.ts`](../src/stores/sequencer.store.ts)
- **Test references** [`src/tests/mathematicsTransfer.test.ts`](../src/tests/mathematicsTransfer.test.ts), [`src/tests/notationNavigation.test.ts`](../src/tests/notationNavigation.test.ts), [`src/tests/notationSelectionIntegration.test.ts`](../src/tests/notationSelectionIntegration.test.ts), [`src/tests/notationSynchronizationPlayback.test.ts`](../src/tests/notationSynchronizationPlayback.test.ts), [`src/tests/sequencer.integration.test.ts`](../src/tests/sequencer.integration.test.ts)
- **Public declarations**

```ts
const useProjectStore: UseBoundStore<StoreApi<ProjectState>>;
```

### [`src/stores/sequencer.store.ts`](../src/stores/sequencer.store.ts)

Owns transport state, session generation and edit-lock lifetime. Starts the engine from the latest canonical snapshot and ignores stale initialization/frame callbacks.

- **Internal dependencies** [`src/core/types/composition.types.ts`](../src/core/types/composition.types.ts), [`src/core/composition/composition.ts`](../src/core/composition/composition.ts), [`src/engines/audio/Sequencer.ts`](../src/engines/audio/Sequencer.ts), [`src/stores/composition.store.ts`](../src/stores/composition.store.ts), [`src/stores/project.store.ts`](../src/stores/project.store.ts), [`src/stores/audio.store.ts`](../src/stores/audio.store.ts), [`src/stores/compositionEditGate.ts`](../src/stores/compositionEditGate.ts)
- **External imports** `zustand`
- **Consumers** [`src/components/Transport/Transport.tsx`](../src/components/Transport/Transport.tsx), [`src/features/composer/Timeline.tsx`](../src/features/composer/Timeline.tsx), [`src/features/composer/TrackList.tsx`](../src/features/composer/TrackList.tsx), [`src/features/mathematics/transferSequence.ts`](../src/features/mathematics/transferSequence.ts), [`src/features/notation/StaffNotation/MeasureNavigation.tsx`](../src/features/notation/StaffNotation/MeasureNavigation.tsx), [`src/features/notation/StaffNotation/PassivePlaybackCursor.tsx`](../src/features/notation/StaffNotation/PassivePlaybackCursor.tsx), [`src/features/notation/StaffNotation/PlaybackCursor.tsx`](../src/features/notation/StaffNotation/PlaybackCursor.tsx), [`src/features/notation/StaffNotation/scoreFollow.ts`](../src/features/notation/StaffNotation/scoreFollow.ts), [`src/features/notation/StaffNotation/scoreRevealCoordinator.ts`](../src/features/notation/StaffNotation/scoreRevealCoordinator.ts), [`src/features/notation/StaffNotation/useScoreReveal.ts`](../src/features/notation/StaffNotation/useScoreReveal.ts), [`src/features/piano-roll/NoteInspector.tsx`](../src/features/piano-roll/NoteInspector.tsx), [`src/features/piano-roll/PianoRoll.tsx`](../src/features/piano-roll/PianoRoll.tsx), [`src/pages/ComposerPage/ComposerPage.tsx`](../src/pages/ComposerPage/ComposerPage.tsx), [`src/pages/MathematicsPage/MathematicsPage.tsx`](../src/pages/MathematicsPage/MathematicsPage.tsx), [`src/pages/PianoRollPage/PianoRollPage.tsx`](../src/pages/PianoRollPage/PianoRollPage.tsx)
- **Test references** [`src/tests/mathematicsTransfer.test.ts`](../src/tests/mathematicsTransfer.test.ts), [`src/tests/notationNavigation.test.ts`](../src/tests/notationNavigation.test.ts), [`src/tests/notationSelectionIntegration.test.ts`](../src/tests/notationSelectionIntegration.test.ts), [`src/tests/notationSynchronizationPlayback.test.ts`](../src/tests/notationSynchronizationPlayback.test.ts), [`src/tests/scoreFollow.test.ts`](../src/tests/scoreFollow.test.ts), [`src/tests/scoreRevealCoordinator.test.ts`](../src/tests/scoreRevealCoordinator.test.ts), [`src/tests/sequencer.integration.test.ts`](../src/tests/sequencer.integration.test.ts)
- **Public declarations**

```ts
type PlaybackNavigation
function isCompositionPlaybackActive({ status }: Pick<SequencerState, "status">): boolean
const useSequencerStore: UseBoundStore<StoreApi<SequencerState>>
```

## src/styles

### [`src/styles/abstracts/_variables.scss`](../src/styles/abstracts/_variables.scss)

SCSS selectors and styles for variables. Consumed by the listed application entry or component.

- **Consumers** [`src/styles/main.scss`](../src/styles/main.scss)

### [`src/styles/base/_global.scss`](../src/styles/base/_global.scss)

SCSS selectors and styles for global. Consumed by the listed application entry or component.

- **Consumers** [`src/styles/main.scss`](../src/styles/main.scss)

### [`src/styles/base/_reset.scss`](../src/styles/base/_reset.scss)

SCSS selectors and styles for reset. Consumed by the listed application entry or component.

- **Consumers** [`src/styles/main.scss`](../src/styles/main.scss)

### [`src/styles/main.scss`](../src/styles/main.scss)

SCSS selectors and styles for main. Consumed by the listed application entry or component.

- **Internal dependencies** [`src/styles/abstracts/_variables.scss`](../src/styles/abstracts/_variables.scss), [`src/styles/base/_reset.scss`](../src/styles/base/_reset.scss), [`src/styles/base/_global.scss`](../src/styles/base/_global.scss)
- **Consumers** [`src/main.tsx`](../src/main.tsx)

## src/tests

### [`src/tests/audio.test.ts`](../src/tests/audio.test.ts)

Vitest regression suite for audio. Uses fixtures and modules listed below.

- **Internal dependencies** [`src/engines/audio/constants.ts`](../src/engines/audio/constants.ts)
- **External imports** `vitest`
- **Covered cases** Audio frequency validation · accepts standard musical frequencies · accepts frequency boundaries · rejects invalid frequencies · rejects out-of-range frequencies · Audio volume · preserves valid volume · clamps volume to valid range · handles invalid volume · Additive synthesis · generates the fundamental harmonic · generates inverse harmonic amplitudes · supports 32 harmonics · rejects invalid harmonic counts

### [`src/tests/composition.test.ts`](../src/tests/composition.test.ts)

Vitest regression suite for composition. Uses fixtures and modules listed below.

- **Internal dependencies** [`src/core/notation/score.ts`](../src/core/notation/score.ts), [`src/tests/fixtures/pianoGrandStaff.ts`](../src/tests/fixtures/pianoGrandStaff.ts), [`src/core/composition/composition.ts`](../src/core/composition/composition.ts)
- **External imports** `vitest`
- **Covered cases** Composition · creates a default composition · creates unique track identifiers · preserves exact mathematical frequencies · preserves fractional MIDI values · rejects invalid frequencies · rejects negative positions · rejects zero duration · rejects invalid velocity · extends the composition length · Track controls · excludes muted tracks · supports solo tracks · gives mute priority over solo · Timeline grid · snaps to eighth notes · additional cases in source

### [`src/tests/compositionEditGate.test.ts`](../src/tests/compositionEditGate.test.ts)

Vitest regression suite for composition edit gate. Uses fixtures and modules listed below.

- **Internal dependencies** [`src/stores/compositionEditGate.ts`](../src/stores/compositionEditGate.ts)
- **External imports** `vitest`
- **Covered cases** retains the lock during transfer and rejects stale owners

### [`src/tests/compositionEditProtection.test.ts`](../src/tests/compositionEditProtection.test.ts)

Vitest regression suite for composition edit protection. Uses fixtures and modules listed below.

- **Internal dependencies** [`src/stores/compositionEditGate.ts`](../src/stores/compositionEditGate.ts), [`src/tests/fixtures/pianoGrandStaff.ts`](../src/tests/fixtures/pianoGrandStaff.ts)
- **External imports** `vitest`
- **Covered cases** composition edit protection · keeps the gate during Seek and Loop and ignores superseded startup · unlocks after current startup failure

### [`src/tests/core.test.ts`](../src/tests/core.test.ts)

Vitest regression suite for core. Uses fixtures and modules listed below.

- **Internal dependencies** [`src/core/music/frequency.ts`](../src/core/music/frequency.ts), [`src/core/music/notes.ts`](../src/core/music/notes.ts), [`src/core/music/intervals.ts`](../src/core/music/intervals.ts), [`src/core/mathematics/constants.ts`](../src/core/mathematics/constants.ts), [`src/core/mathematics/angles.ts`](../src/core/mathematics/angles.ts), [`src/core/mathematics/fibonacci.ts`](../src/core/mathematics/fibonacci.ts), [`src/core/geometry/noteClock.ts`](../src/core/geometry/noteClock.ts), [`src/core/geometry/spiral.ts`](../src/core/geometry/spiral.ts), [`src/core/music/harmonics.ts`](../src/core/music/harmonics.ts)
- **External imports** `vitest`
- **Covered cases** Frequency · converts MIDI to frequency · converts frequency to MIDI · preserves microtonal frequencies · transposes an octave · converts ratios and cents · rejects invalid frequencies · Notes · converts notes to MIDI · converts notes to frequency · converts frequency to pitch · Intervals · calculates an octave interval · Mathematics · calculates the golden ratio · calculates the golden angle · additional cases in source

### [`src/tests/fixtures/interactiveScoreEditing.ts`](../src/tests/fixtures/interactiveScoreEditing.ts)

Deterministic interactive score editing fixture data for tests. No application ownership.

- **Internal dependencies** [`src/tests/fixtures/pianoGrandStaff.ts`](../src/tests/fixtures/pianoGrandStaff.ts)
- **Public declarations**

```ts
function scoreEditingFixture(bars?: number): {
  trackId: string;
  lengthBeats: number;
  notes: NoteEvent[];
};
```

### [`src/tests/fixtures/notationTablatureSync.ts`](../src/tests/fixtures/notationTablatureSync.ts)

Deterministic notation tablature sync fixture data for tests. No application ownership.

- **Internal dependencies** [`src/engines/notation/scoreGeometry.ts`](../src/engines/notation/scoreGeometry.ts), [`src/tests/fixtures/pianoGrandStaff.ts`](../src/tests/fixtures/pianoGrandStaff.ts)
- **Public declarations**

```ts
const syncLayoutInput: { readonly representation: "standard"; readonly trackId: "sync-track"; readonly preparationRequestId: 1; }
function sparseNotationLayout(identity: LayoutIdentity): RepresentationLayout
function notationSyncNotes(): NoteEvent[]
const syncFixtureCases: { readonly G: { readonly lengthBeats: 13.5; readonly meter: readonly [4, 4]; readonly exactBeat: 0; readonly approximateBeat: 2.1; readonly emptyBeat: 9; readonly terminalBeat: 13.5; readonly notes: NoteEvent[]; }; ... 4 more ...; readonly A: { ...; }; }
```

### [`src/tests/fixtures/pianoGrandStaff.ts`](../src/tests/fixtures/pianoGrandStaff.ts)

Deterministic piano grand staff fixture data for tests. No application ownership.

- **Internal dependencies** [`src/core/composition/composition.ts`](../src/core/composition/composition.ts), [`src/core/music/notes.ts`](../src/core/music/notes.ts), [`src/core/types/music.types.ts`](../src/core/types/music.types.ts)
- **Public declarations**

```ts
function scoreNote(
  id: string,
  startBeat: number,
  durationBeats: number,
  frequency?: number,
  trackId?: string,
): NoteEvent;
function pianoFixture(): {
  version: number;
  state: {
    composition: {
      id: string;
      lengthBeats: number;
      tracks: {
        id: string;
        notes: NoteEvent[];
        solo: boolean;
        name: string;
        color: string;
        instrumentId: string;
        volume: number;
        muted: boolean;
        synth: SynthSettings;
      }[];
      name: string;
      version: 1;
      bpm: number;
      timeSignature: [number, number];
    };
    selectedTrackId: string;
  };
};
```

### [`src/tests/generators.test.ts`](../src/tests/generators.test.ts)

Vitest regression suite for generators. Uses fixtures and modules listed below.

- **Internal dependencies** [`src/core/composition/generators.ts`](../src/core/composition/generators.ts), [`src/core/composition/quantization.ts`](../src/core/composition/quantization.ts), [`src/core/composition/hybrid.ts`](../src/core/composition/hybrid.ts), [`src/core/composition/rhythm.ts`](../src/core/composition/rhythm.ts), [`src/core/composition/sequence.ts`](../src/core/composition/sequence.ts), [`src/core/mathematics/constants.ts`](../src/core/mathematics/constants.ts)
- **External imports** `vitest`
- **Covered cases** Mathematical generators · generates Fibonacci frequencies · generates golden ratio frequencies · generates harmonic frequencies · folds frequencies into one octave · generates valid frequencies using %s · rejects invalid references · Quantization · quantizes to the nearest scale note · preserves A4 in A minor · supports notes across octave boundaries · Hybrid composition · preserves the classical sequence at zero weight · preserves mathematics at full weight · uses logarithmic interpolation · rejects mismatched sequence lengths · additional cases in source

### [`src/tests/geometry.test.ts`](../src/tests/geometry.test.ts)

Vitest regression suite for geometry. Uses fixtures and modules listed below.

- **Internal dependencies** [`src/core/geometry/chordGeometry.ts`](../src/core/geometry/chordGeometry.ts), [`src/core/geometry/angleSequence.ts`](../src/core/geometry/angleSequence.ts), [`src/core/geometry/lissajous.ts`](../src/core/geometry/lissajous.ts), [`src/core/mathematics/constants.ts`](../src/core/mathematics/constants.ts)
- **External imports** `vitest`
- **Covered cases** Chord geometry · maps A4 to the top of the clock · maps octaves to the same position · preserves the number of frequencies · Angle sequence · starts at the reference frequency · generates an octave at 360 degrees · folds octaves when enabled · generates equal-tempered semitones at 30 degrees · supports the golden angle · rejects invalid frequencies · rejects invalid sequence lengths · Lissajous geometry · generates the requested number of points · closes an integer-ratio trajectory · does not close a golden-ratio trajectory after one cycle · additional cases in source

### [`src/tests/mathematicsTransfer.test.ts`](../src/tests/mathematicsTransfer.test.ts)

Vitest regression suite for mathematics transfer. Uses fixtures and modules listed below.

- **Internal dependencies** [`src/features/mathematics/transferSequence.ts`](../src/features/mathematics/transferSequence.ts), [`src/stores/composition.store.ts`](../src/stores/composition.store.ts), [`src/stores/sequencer.store.ts`](../src/stores/sequencer.store.ts), [`src/stores/compositionEditGate.ts`](../src/stores/compositionEditGate.ts), [`src/tests/fixtures/pianoGrandStaff.ts`](../src/tests/fixtures/pianoGrandStaff.ts)
- **External imports** `vitest`

### [`src/tests/notation.test.ts`](../src/tests/notation.test.ts)

Vitest regression suite for notation. Uses fixtures and modules listed below.

- **Internal dependencies** [`src/core/notation/duration.ts`](../src/core/notation/duration.ts), [`src/core/notation/measures.ts`](../src/core/notation/measures.ts), [`src/core/notation/pitch.ts`](../src/core/notation/pitch.ts), [`src/core/notation/fingering.ts`](../src/core/notation/fingering.ts), [`src/core/notation/tunings.ts`](../src/core/notation/tunings.ts), [`src/core/music/notes.ts`](../src/core/music/notes.ts), [`src/core/types/music.types.ts`](../src/core/types/music.types.ts)
- **External imports** `vitest`
- **Covered cases** Notation durations · converts whole notes · converts half notes · converts quarter notes · converts eighth notes · converts sixteenth notes · converts notation back to beats · rejects invalid durations · Measures · calculates 4/4 · calculates 3/4 · calculates 6/8 · calculates 7/8 · splits a composition into measures · preserves empty measures · Notation pitch · additional cases in source

### [`src/tests/notationEngine.test.ts`](../src/tests/notationEngine.test.ts)

Vitest regression suite for notation engine. Uses fixtures and modules listed below.

- **Internal dependencies** [`src/core/notation/rhythm.ts`](../src/core/notation/rhythm.ts), [`src/core/notation/voices.ts`](../src/core/notation/voices.ts), [`src/core/music/notes.ts`](../src/core/music/notes.ts), [`src/core/types/music.types.ts`](../src/core/types/music.types.ts), [`src/core/notation/score.ts`](../src/core/notation/score.ts)
- **External imports** `vitest`
- **Covered cases** Rhythm decomposition · represents a quarter note · represents a dotted quarter note · represents a double dotted quarter note · decomposes five beats · rejects invalid durations · rejects unsupported durations · Notation voices · groups simultaneous notes into a chord · keeps sequential notes in one voice · separates overlapping notes · preserves original frequencies · Score preparation · creates a complete empty measure · creates rests before and after a note · splits notes across measures · additional cases in source

### [`src/tests/notationLayoutIdentity.test.ts`](../src/tests/notationLayoutIdentity.test.ts)

Vitest regression suite for notation layout identity. Uses fixtures and modules listed below.

- **Internal dependencies** [`src/engines/notation/scoreGeometry.ts`](../src/engines/notation/scoreGeometry.ts), [`src/tests/fixtures/notationTablatureSync.ts`](../src/tests/fixtures/notationTablatureSync.ts)
- **External imports** `vitest`
- **Covered cases** representation layout ownership · rejects another mount, track, preparation request, or representation at the same revision · invalidates pending work on replacement and requires matching snapshot revision · validates local timing and hit metadata independently

### [`src/tests/notationMemberAssociation.test.ts`](../src/tests/notationMemberAssociation.test.ts)

Vitest regression suite for notation member association. Uses fixtures and modules listed below.

- **Internal dependencies** [`src/core/notation/pitch.ts`](../src/core/notation/pitch.ts), [`src/core/notation/score.ts`](../src/core/notation/score.ts), [`src/engines/notation/NotationEngine.ts`](../src/engines/notation/NotationEngine.ts), [`src/engines/notation/TablatureEngine.ts`](../src/engines/notation/TablatureEngine.ts), [`src/tests/fixtures/notationTablatureSync.ts`](../src/tests/fixtures/notationTablatureSync.ts)
- **External imports** `vitest`
- **Covered cases** explicit renderer source members · binds ordered staff keys to IDs for unisons, independent voices and tied fragments · binds tab positions in supplied string order and keeps incomplete fragments as ghosts

### [`src/tests/notationNavigation.test.ts`](../src/tests/notationNavigation.test.ts)

Vitest regression suite for notation navigation. Uses fixtures and modules listed below.

- **Internal dependencies** [`src/engines/audio/Sequencer.ts`](../src/engines/audio/Sequencer.ts), [`src/stores/composition.store.ts`](../src/stores/composition.store.ts), [`src/stores/sequencer.store.ts`](../src/stores/sequencer.store.ts), [`src/core/composition/composition.ts`](../src/core/composition/composition.ts), [`src/engines/notation/scoreGeometry.ts`](../src/engines/notation/scoreGeometry.ts), [`src/features/notation/StaffNotation/passiveCursorProjection.ts`](../src/features/notation/StaffNotation/passiveCursorProjection.ts), [`src/tests/fixtures/notationTablatureSync.ts`](../src/tests/fixtures/notationTablatureSync.ts), [`src/tests/fixtures/pianoGrandStaff.ts`](../src/tests/fixtures/pianoGrandStaff.ts), [`src/features/notation/StaffNotation/scoreRevealCoordinator.ts`](../src/features/notation/StaffNotation/scoreRevealCoordinator.ts), [`src/features/notation/StaffNotation/scoreFollow.ts`](../src/features/notation/StaffNotation/scoreFollow.ts)
- **External imports** `vitest`
- **Covered cases** captures the actual normalized seek beat with late geometry and live beat %s · supersedes an obsolete seek and preserves Pause viewport · suspends only for manual input and retains explicit seek and suspended Stop

### [`src/tests/notationPlacement.test.ts`](../src/tests/notationPlacement.test.ts)

Vitest regression suite for notation placement. Uses fixtures and modules listed below.

- **Internal dependencies** [`src/core/notation/score.ts`](../src/core/notation/score.ts), [`src/tests/fixtures/pianoGrandStaff.ts`](../src/tests/fixtures/pianoGrandStaff.ts)
- **External imports** `vitest`
- **Covered cases** constrained written placement · agrees with the multi-bar oracle for equal error with different fragment/tie counts · resumes deterministically and preserves an incumbent at a pinned probe budget · preserves later exact bars on exhaustion and distinguishes a proved conflict · shares scarce probes across distant unresolved bars and tolerates input reordering · retains a later legal note when an earlier group cannot coexist with it in a tiny bar · diagnoses positive durations whose source endpoint rounds to a barline

### [`src/tests/notationRhythm.test.ts`](../src/tests/notationRhythm.test.ts)

Vitest regression suite for notation rhythm. Uses fixtures and modules listed below.

- **Internal dependencies** [`src/core/notation/rhythm.ts`](../src/core/notation/rhythm.ts)
- **External imports** `vitest`
- **Covered cases** written rhythm arithmetic · contains all 21 exact written values · recovers from the 76-tick greedy dead end · uses the fewest fragments and a deterministic token order

### [`src/tests/notationSelectionIntegration.test.ts`](../src/tests/notationSelectionIntegration.test.ts)

Vitest regression suite for notation selection integration. Uses fixtures and modules listed below.

- **Internal dependencies** [`src/engines/notation/selectionTargets.ts`](../src/engines/notation/selectionTargets.ts), [`src/engines/notation/scoreGeometry.ts`](../src/engines/notation/scoreGeometry.ts), [`src/stores/composition.store.ts`](../src/stores/composition.store.ts), [`src/stores/sequencer.store.ts`](../src/stores/sequencer.store.ts), [`src/tests/fixtures/notationTablatureSync.ts`](../src/tests/fixtures/notationTablatureSync.ts), [`src/tests/fixtures/pianoGrandStaff.ts`](../src/tests/fixtures/pianoGrandStaff.ts)
- **External imports** `vitest`
- **Covered cases** distinguishes genuinely missing positions from members hidden by fragment fallback · revalidates both opening and confirmation against complete current identity and association · uses existing note selection without changing composition, history, or transport

### [`src/tests/notationSelectionTargets.test.ts`](../src/tests/notationSelectionTargets.test.ts)

Vitest regression suite for notation selection targets. Uses fixtures and modules listed below.

- **Internal dependencies** [`src/engines/notation/selectionTargets.ts`](../src/engines/notation/selectionTargets.ts), [`src/engines/notation/scoreGeometry.ts`](../src/engines/notation/scoreGeometry.ts), [`src/tests/fixtures/notationTablatureSync.ts`](../src/tests/fixtures/notationTablatureSync.ts)
- **External imports** `vitest`
- **Covered cases** uses member index for coincident unisons and returns a stable choice without collapsing identities · preserves one source ID for tied fragments across systems and declines incomplete ink

### [`src/tests/notationSynchronizationGeometry.test.ts`](../src/tests/notationSynchronizationGeometry.test.ts)

Vitest regression suite for notation synchronization geometry. Uses fixtures and modules listed below.

- **Internal dependencies** [`src/core/notation/score.ts`](../src/core/notation/score.ts), [`src/core/notation/tunings.ts`](../src/core/notation/tunings.ts), [`src/engines/notation/NotationEngine.ts`](../src/engines/notation/NotationEngine.ts), [`src/engines/notation/TablatureEngine.ts`](../src/engines/notation/TablatureEngine.ts), [`src/engines/notation/scoreGeometry.ts`](../src/engines/notation/scoreGeometry.ts), [`src/tests/fixtures/notationTablatureSync.ts`](../src/tests/fixtures/notationTablatureSync.ts)
- **External imports** `vitest`
- **Covered cases** renderer timing layouts · maps exact, approximate, empty and GhostNote intervals from the same score · handles independent ownership, missing geometry, and monotone current intervals

### [`src/tests/notationSynchronizationLifecycle.test.ts`](../src/tests/notationSynchronizationLifecycle.test.ts)

Vitest regression suite for notation synchronization lifecycle. Uses fixtures and modules listed below.

- **Internal dependencies** [`src/engines/notation/scoreGeometry.ts`](../src/engines/notation/scoreGeometry.ts), [`src/features/notation/scorePreparationSession.ts`](../src/features/notation/scorePreparationSession.ts), [`src/tests/fixtures/notationTablatureSync.ts`](../src/tests/fixtures/notationTablatureSync.ts)
- **External imports** `vitest`
- **Covered cases** binds independent renderer mounts to one preparation and discards canceled source work

### [`src/tests/notationSynchronizationPlayback.test.ts`](../src/tests/notationSynchronizationPlayback.test.ts)

Vitest regression suite for notation synchronization playback. Uses fixtures and modules listed below.

- **Internal dependencies** [`src/engines/audio/Sequencer.ts`](../src/engines/audio/Sequencer.ts), [`src/stores/sequencer.store.ts`](../src/stores/sequencer.store.ts), [`src/stores/composition.store.ts`](../src/stores/composition.store.ts), [`src/features/notation/StaffNotation/passiveCursorProjection.ts`](../src/features/notation/StaffNotation/passiveCursorProjection.ts), [`src/engines/notation/scoreGeometry.ts`](../src/engines/notation/scoreGeometry.ts), [`src/tests/fixtures/notationTablatureSync.ts`](../src/tests/fixtures/notationTablatureSync.ts), [`src/tests/fixtures/pianoGrandStaff.ts`](../src/tests/fixtures/pianoGrandStaff.ts)
- **External imports** `vitest`
- **Covered cases** shared position and passive cursor lifecycle · uses one Sequencer for play, pause, resume, seek, loop, and stop across overlays · reads the latest beat when geometry arrives, rejects obsolete ownership, and causes no effects

### [`src/tests/pianoNotationRendering.test.ts`](../src/tests/pianoNotationRendering.test.ts)

Vitest regression suite for piano notation rendering. Uses fixtures and modules listed below.

- **Internal dependencies** [`src/core/music/frequency.ts`](../src/core/music/frequency.ts), [`src/core/notation/score.ts`](../src/core/notation/score.ts), [`src/engines/notation/NotationEngine.ts`](../src/engines/notation/NotationEngine.ts), [`src/engines/notation/scoreGeometry.ts`](../src/engines/notation/scoreGeometry.ts), [`src/tests/fixtures/pianoGrandStaff.ts`](../src/tests/fixtures/pianoGrandStaff.ts)
- **External imports** `vitest`
- **Covered cases** grand staff renderer contract · uses real shared tick positions, braces, matching barlines and complete voices · reflows with viewport and zoom while retaining source-to-written anchors · formats a full rest for each empty staff · reserves visible ledger space for out-of-range pitches · rejects geometry from a superseded or invalidated request

### [`src/tests/pianoStaffProjection.test.ts`](../src/tests/pianoStaffProjection.test.ts)

Vitest regression suite for piano staff projection. Uses fixtures and modules listed below.

- **Internal dependencies** [`src/core/music/frequency.ts`](../src/core/music/frequency.ts), [`src/core/notation/pianoStaffProjection.ts`](../src/core/notation/pianoStaffProjection.ts), [`src/core/notation/score.ts`](../src/core/notation/score.ts), [`src/tests/fixtures/pianoGrandStaff.ts`](../src/tests/fixtures/pianoGrandStaff.ts)
- **External imports** `vitest`
- **Covered cases** piano staff projection · splits by source pitch at C4, retaining written timing and voice membership · includes A0 and C8 and diagnoses out-of-range events without omitting them · retains legal voice-local rests even when merging voices would leave a 4-tick gap · replaces an invalid voice locally and keeps other notes and preparation diagnostics

### [`src/tests/scoreCursor.test.ts`](../src/tests/scoreCursor.test.ts)

Vitest regression suite for score cursor. Uses fixtures and modules listed below.

- **Internal dependencies** [`src/engines/notation/scoreGeometry.ts`](../src/engines/notation/scoreGeometry.ts), [`src/tests/fixtures/notationTablatureSync.ts`](../src/tests/fixtures/notationTablatureSync.ts)
- **External imports** `vitest`
- **Covered cases** score cursor · interpolates through rests, clamps padding and rejects stale layout versions · discards contradictory optional anchors · is monotone across a written approximation and an empty measure, resetting x at a system break · ignores a snapshot whose written coordinates move backward · owned sparse score coverage · looks up keyed measures and does not interpolate across missing coverage · hides the actual boundary without a terminal anchor and preserves earlier monotonicity

### [`src/tests/scoreEditAudition.test.ts`](../src/tests/scoreEditAudition.test.ts)

Vitest regression suite for score edit audition. Uses fixtures and modules listed below.

- **Internal dependencies** [`src/engines/audio/AudioEngine.ts`](../src/engines/audio/AudioEngine.ts)
- **External imports** `vitest`
- **Covered cases** cancels delayed inspector attacks and disposes only its own voice · checks authorization after delayed startup and replaces an outstanding owner without reviving it

### [`src/tests/scoreEditDraft.test.ts`](../src/tests/scoreEditDraft.test.ts)

Vitest regression suite for score edit draft. Uses fixtures and modules listed below.

- **Internal dependencies** [`src/stores/composition.store.ts`](../src/stores/composition.store.ts), [`src/stores/compositionEditGate.ts`](../src/stores/compositionEditGate.ts), [`src/features/notation/scoreEditDraft.ts`](../src/features/notation/scoreEditDraft.ts)
- **External imports** `vitest`
- **Covered cases** never revives an opening after invalidation even when current values return · rejects restored snapshots, selection ABA and synchronous gate cycles

### [`src/tests/scoreEditFingering.test.ts`](../src/tests/scoreEditFingering.test.ts)

Vitest regression suite for score edit fingering. Uses fixtures and modules listed below.

- **Internal dependencies** [`src/core/notation/tunings.ts`](../src/core/notation/tunings.ts), [`src/core/notation/tablature.ts`](../src/core/notation/tablature.ts), [`src/tests/fixtures/pianoGrandStaff.ts`](../src/tests/fixtures/pianoGrandStaff.ts)
- **External imports** `vitest`
- **Covered cases** uses reentrant string numbering and excludes a held string · tests a requested pair outside the displayed top ten and applies stretch constraints

### [`src/tests/scoreEditHistoryIntegration.test.ts`](../src/tests/scoreEditHistoryIntegration.test.ts)

Vitest regression suite for score edit history integration. Uses fixtures and modules listed below.

- **Internal dependencies** [`src/core/composition/composition.ts`](../src/core/composition/composition.ts), [`src/stores/composition.store.ts`](../src/stores/composition.store.ts), [`src/tests/fixtures/interactiveScoreEditing.ts`](../src/tests/fixtures/interactiveScoreEditing.ts)
- **External imports** `vitest`
- **Covered cases** deletes only the selected event and restores canonical states and Q4

### [`src/tests/scoreEditInteraction.test.ts`](../src/tests/scoreEditInteraction.test.ts)

Vitest regression suite for score edit interaction. Uses fixtures and modules listed below.

- **Internal dependencies** [`src/features/notation/ScoreNoteInspector.tsx`](../src/features/notation/ScoreNoteInspector.tsx), [`src/tests/fixtures/interactiveScoreEditing.ts`](../src/tests/fixtures/interactiveScoreEditing.ts)
- **External imports** `react`, `react-dom/server`, `vitest`
- **Covered cases** presents exact source values and explicit keyboard-operable actions

### [`src/tests/scoreEditRecovery.test.ts`](../src/tests/scoreEditRecovery.test.ts)

Vitest regression suite for score edit recovery. Uses fixtures and modules listed below.

- **Internal dependencies** [`src/core/composition/composition.ts`](../src/core/composition/composition.ts), [`src/stores/composition.store.ts`](../src/stores/composition.store.ts), [`src/stores/compositionEditGate.ts`](../src/stores/compositionEditGate.ts)
- **External imports** `vitest`
- **Covered cases** does not publish invalid, stale or locked commands

### [`src/tests/scoreEditSynchronization.test.ts`](../src/tests/scoreEditSynchronization.test.ts)

Vitest regression suite for score edit synchronization. Uses fixtures and modules listed below.

- **Internal dependencies** [`src/stores/composition.store.ts`](../src/stores/composition.store.ts), [`src/core/composition/composition.ts`](../src/core/composition/composition.ts), [`src/features/notation/scorePreparationSession.ts`](../src/features/notation/scorePreparationSession.ts)
- **External imports** `vitest`
- **Covered cases** updates shared preparation inputs and schedules the exact edited event

### [`src/tests/scoreEditTransaction.test.ts`](../src/tests/scoreEditTransaction.test.ts)

Vitest regression suite for score edit transaction. Uses fixtures and modules listed below.

- **Internal dependencies** [`src/stores/composition.store.ts`](../src/stores/composition.store.ts), [`src/core/composition/composition.ts`](../src/core/composition/composition.ts)
- **External imports** `vitest`
- **Covered cases** applies one history entry and preserves exact untouched data and the ID on redo · commits several exact changes together and clears Redo only on an effective new edit

### [`src/tests/scoreEditValues.test.ts`](../src/tests/scoreEditValues.test.ts)

Vitest regression suite for score edit values. Uses fixtures and modules listed below.

- **Internal dependencies** [`src/core/composition/scoreEdit.ts`](../src/core/composition/scoreEdit.ts), [`src/core/music/frequency.ts`](../src/core/music/frequency.ts)
- **External imports** `vitest`
- **Covered cases** score edit numeric values · accepts intentional small edits and rejects malformed values · rejects invalid timing and snaps only explicit input

### [`src/tests/scoreFollow.test.ts`](../src/tests/scoreFollow.test.ts)

Vitest regression suite for score follow. Uses fixtures and modules listed below.

- **Internal dependencies** [`src/features/notation/StaffNotation/scoreFollow.ts`](../src/features/notation/StaffNotation/scoreFollow.ts)
- **External imports** `vitest`
- **Covered cases** Piano score following · suspends on manual input alone and explicitly resumes · starts enabled and honors reduced motion · keeps pause and visible systems still, including during a loop

### [`src/tests/scoreInsertionGeometry.test.ts`](../src/tests/scoreInsertionGeometry.test.ts)

Vitest regression suite for score insertion geometry. Uses fixtures and modules listed below.

- **Internal dependencies** [`src/engines/notation/scoreGeometry.ts`](../src/engines/notation/scoreGeometry.ts), [`src/tests/fixtures/notationTablatureSync.ts`](../src/tests/fixtures/notationTablatureSync.ts)
- **External imports** `vitest`
- **Covered cases** resolves a unique beat, rejects overlapping time coverage and refuses partial padding · accepts a shared boundary once and clips a plateau to the playable extent

### [`src/tests/scoreNotationCompatibility.test.ts`](../src/tests/scoreNotationCompatibility.test.ts)

Vitest regression suite for score notation compatibility. Uses fixtures and modules listed below.

- **Internal dependencies** [`src/core/notation/score.ts`](../src/core/notation/score.ts), [`src/core/notation/rhythm.ts`](../src/core/notation/rhythm.ts), [`src/engines/notation/NotationEngine.ts`](../src/engines/notation/NotationEngine.ts), [`src/tests/fixtures/pianoGrandStaff.ts`](../src/tests/fixtures/pianoGrandStaff.ts)
- **External imports** `vitest`, `vexflow`
- **Covered cases** source-linked notation ties · uses the correct chord head on each fragment, including partial ties

### [`src/tests/scorePreparationSession.test.ts`](../src/tests/scorePreparationSession.test.ts)

Vitest regression suite for score preparation session. Uses fixtures and modules listed below.

- **Internal dependencies** [`src/core/notation/placement.ts`](../src/core/notation/placement.ts), [`src/core/notation/score.ts`](../src/core/notation/score.ts), [`src/features/notation/scorePreparationSession.ts`](../src/features/notation/scorePreparationSession.ts), [`src/tests/fixtures/pianoGrandStaff.ts`](../src/tests/fixtures/pianoGrandStaff.ts)
- **External imports** `vitest`
- **Covered cases** resumes slices, retains a feasible incumbent and gets identical results for a fixed budget · cancels an in-bar continuation, rejects stale results and invalidates renderer ownership · initializes only once for stable input and gives both consumers the same score object · keys requests by track, source collection, effective length and meter · keeps accepted search limits and cooperative default slice behavior

### [`src/tests/scoreRevealCoordinator.test.ts`](../src/tests/scoreRevealCoordinator.test.ts)

Vitest regression suite for score reveal coordinator. Uses fixtures and modules listed below.

- **Internal dependencies** [`src/features/notation/StaffNotation/scoreRevealCoordinator.ts`](../src/features/notation/StaffNotation/scoreRevealCoordinator.ts)
- **External imports** `vitest`
- **Covered cases** finds the nearest common destination and keeps local horizontal offsets independent · uses explicit priority in a conflict and the sole valid target when priority is unavailable · clamps to legal scroll extent and centers oversized targets

### [`src/tests/sequencer.integration.test.ts`](../src/tests/sequencer.integration.test.ts)

Vitest regression suite for sequencer. Uses fixtures and modules listed below.

- **Internal dependencies** [`src/tests/fixtures/pianoGrandStaff.ts`](../src/tests/fixtures/pianoGrandStaff.ts), [`src/engines/audio/Sequencer.ts`](../src/engines/audio/Sequencer.ts), [`src/stores/sequencer.store.ts`](../src/stores/sequencer.store.ts), [`src/stores/composition.store.ts`](../src/stores/composition.store.ts), [`src/stores/project.store.ts`](../src/stores/project.store.ts), [`src/stores/compositionEditGate.ts`](../src/stores/compositionEditGate.ts)
- **External imports** `vitest`
- **Covered cases** composition playback sessions · leases distinct voices for equal frequencies and microtones, and clips a seek into all of them · retains the edit lock during seek, ignores stale startup and pauses at the pending target · reuses an elapsed voice and keeps the lock when looping · deduplicates by source ID, keeps distinct events, and reports deterministic overload · uses the latest master volume and keeps a newer session through stale rejection · publishes recoverable initialization failure without holding the lock

### [`src/tests/setup.test.ts`](../src/tests/setup.test.ts)

Vitest regression suite for setup. Uses fixtures and modules listed below.

- **External imports** `vitest`
- **Covered cases** Music Lab environment · should calculate the golden ratio · should calculate an octave frequency

### [`src/tests/tablature.test.ts`](../src/tests/tablature.test.ts)

Vitest regression suite for tablature. Uses fixtures and modules listed below.

- **Internal dependencies** [`src/core/types/music.types.ts`](../src/core/types/music.types.ts), [`src/core/music/frequency.ts`](../src/core/music/frequency.ts), [`src/core/music/notes.ts`](../src/core/music/notes.ts), [`src/core/notation/tunings.ts`](../src/core/notation/tunings.ts), [`src/core/notation/chordFingering.ts`](../src/core/notation/chordFingering.ts), [`src/core/notation/score.ts`](../src/core/notation/score.ts), [`src/core/notation/tablature.ts`](../src/core/notation/tablature.ts)
- **External imports** `vitest`
- **Covered cases** Chord fingering · finds positions for a single note · finds a playable A minor chord · never assigns two notes to one string · preserves exact original pitches · preserves the nearest MIDI pitch · respects maximum fret stretch · sorts alternatives by cost · limits the number of alternatives · rejects pitches outside the instrument range · rejects more notes than available strings · respects occupied strings · supports Drop D tuning · supports seven-string guitar · supports bass guitar · Tablature preparation · additional cases in source

### [`src/tests/theory.test.ts`](../src/tests/theory.test.ts)

Vitest regression suite for theory. Uses fixtures and modules listed below.

- **Internal dependencies** [`src/core/music/scales.ts`](../src/core/music/scales.ts), [`src/core/music/chords.ts`](../src/core/music/chords.ts), [`src/core/music/keys.ts`](../src/core/music/keys.ts), [`src/core/music/harmony.ts`](../src/core/music/harmony.ts), [`src/core/music/progressions.ts`](../src/core/music/progressions.ts), [`src/core/music/transposition.ts`](../src/core/music/transposition.ts), [`src/core/music/quantization.ts`](../src/core/music/quantization.ts), [`src/core/music/circleOfFifths.ts`](../src/core/music/circleOfFifths.ts)
- **External imports** `vitest`
- **Covered cases** Scales · creates C major · creates A natural minor · creates a pentatonic scale · creates a chromatic scale · checks scale membership across octaves · extends scale degrees across octaves · Chords · creates C major · creates A minor · creates the first inversion · creates the second inversion · identifies chord types · rejects invalid inversions · Musical keys · finds the relative minor · additional cases in source
