# Architecture

```text
src/
  main.tsx, App.tsx                   React entry and router provider
  app/                               hash router and navigation metadata
  components/                        Header, Sidebar, StatusBar, Transport
  layouts/AppLayout/                 workspace and transport shell
  pages/                             route-level composition
  features/                          composer, frequency, geometry, mathematics,
                                     notation, piano-roll, sound, theory
  stores/                            composition, project, audio, sequencer, edit gate
  core/                              mathematics, music, geometry, composition,
                                     notation and shared types
  engines/                           Tone audio and VexFlow notation adapters
  styles/, assets/                   SCSS entry and bundled graphics
  tests/, tests/fixtures/            Vitest assertions and musical fixtures
public/                              static SVG assets
docs/, specs/, .specify/, .agents/   architecture, ADRs, research and Spec Kit
```

`src/main.tsx` mounts React in `#root`. `App.tsx` provides the
[hash router](../src/app/router.tsx). `AppLayout` mounts navigation, outlet,
Transport and status. Implemented routes include root, Composer, Piano Roll,
Notation, Mathematics, Geometry, Sound and Theory. Analyzer, Experiments,
Instruments, Mixer and Settings use `WorkspacePage` placeholders. Unknown
routes redirect to root.

```mermaid
flowchart LR
  UI[Pages and feature UI] --> S[Stores and UI sessions]
  UI --> E[Rendering and audio adapters]
  S --> E
  S --> C[Pure musical and mathematical core]
  E --> C
  S --> L[Browser local storage]
  E --> T[Tone and VexFlow]
```

Keep core independent of React, DOM, Zustand, Tone and VexFlow. Engines adapt
libraries, stores serialize mutations and maintain ownership, and components
handle input and presentation. Code should remain acyclic. Keep one canonical
selection, clock and history. See the [full source index](03-CODE-MAP.md).

| Flow                      | Actual path and ownership                                                                                                                                                                                                                                                   |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Generation to composition | MathematicsPage calls core generator, blend, quantize and rhythm helpers and previews a NoteEvent sequence. `transferSequence` invokes composition import, then opens Composer. Generator BPM currently transfers with the notes, with a future explicit choice in ADR-004. |
| Composition to playback   | Transport → `useSequencerStore` → `Sequencer`. The store holds the edit gate during startup and Play. The engine uses a canonical snapshot, audio clock, lookahead and scheduled exact Hz. Seek into a held note uses a new attack and remaining duration.                  |
| Composition to score      | NotationPage creates one cancellable `createScorePreparationSession` keyed by track, notes, effective extent and meter. Core search prepares derived rhythm. `NotationEngine` draws VexFlow Standard or Piano layouts.                                                      |
| Composition to tablature  | `prepareTablatureScore` adds derived positions with tuning, stretch and held strings. `TablatureEngine` draws valid positions and marks unplayable or omitted sources.                                                                                                      |
| Score edit to composition | `ScoreSelectionOverlay` resolves source IDs. `useScoreEditor` owns the draft and guard. `ScoreNoteInspector` compares original and proposed values. `applyScoreEdit` validates and publishes a single synchronous mutation.                                                 |
| Undo and Redo             | Composition store maintains `past` and `future` snapshots. Effective edits push one snapshot and clear Redo. Q4 clears the selected note and chooses the first restored track or none.                                                                                      |
| Selection sync            | One transient `selectedNoteId`. Fragments share it. Equal pitches may have different IDs. Layout ownership, transform and source association gate selection and chooser.                                                                                                    |
| Transport sync            | Standard, Tablature and Piano use one beat. Passive cursors subscribe without full layout. NotationPage and `useScoreReveal` own Follow and coordinated scroll. Late explicit reveal uses the actual normalized beat and navigation revision.                               |
| Audio preview             | AudioEngine owns preview graph and cancellation generation. Inspector requests own scoped audio. Cancel or retirement disposes owned output. Sequencer Play cancels previews before playback. Direct Piano Roll audition retains its route.                                 |
| Storage and reload        | Composition store persists canonical composition and selected track under `music-lab-composition-v1`. Drafts, geometry, history, note selection, sequencing and preview remain transient.                                                                                   |

Geometry separates source beats, written ticks and formatter positions.
Use live SVG transforms and clipping. Reverse insertion requires unique playable
coverage. Retire stale renderer snapshots and draft contexts. Tests cover
core, engines and stores, with separate browser, audio and offline evidence.
