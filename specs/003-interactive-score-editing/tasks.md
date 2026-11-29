# Tasks: Interactive Score Editing

**Input** — [Specification](spec.md), [plan](plan.md), [research](research.md),
[data model](data-model.md), [contracts](contracts/), [quickstart](quickstart.md)
and [traceability](traceability.md)

## Format: `[ID] [P?] [Story?] Description`

Each task states its prerequisites and completion evidence. Paths are relative
to the repository root. Named new source and test files are intended locations.
Run each test-first group against the current code before its implementation.
Record meaningful RED results and a passing phase checkpoint.

## Phase 1: Setup (Shared Infrastructure)

- [x] T001 Verify Git baseline `1a30a850a88a038723c3cf866a16f06963a663ca` and compare the Vitest inventory, all 271 cases in 31 files and preserved assertions against 11E. Define evidence locations and baseline test, browser and audio boundaries in `specs/003-interactive-score-editing/verification.md`. Prerequisites — none. Done when the baseline comparison and module reuse inventory cover core, store, geometry and audio. FR-011.
- [x] T002 Create deterministic fixtures in `src/tests/fixtures/interactiveScoreEditing.ts` for exact/off-grid notes, same-pitch IDs, chords, ties, empty/partial measures, physical fingering conflicts, restoration and 8/64/256 bars. Prerequisite — T001. Done when fixture source IDs and expected values are explicit for D/T/G/F/L/A/O/P. FR-011.

**Checkpoint** — Accepted baseline and the fixed fixture set are reproducible.

## Phase 2: Foundational (Blocking Prerequisites)

- [x] T003 [P] Add test-first pure cases in `src/tests/scoreEditValues.test.ts` for canonical bounds, malformed/non-finite input and end overflow, exact Hz and untouched fields, +12/-12/absolute A4, tiny intentional differences and explicit grid. Prerequisite — T002. Done with documented RED and cases for R5, including 447 → 447.000001 Hz, midpoint and snapped zero duration. FR-003, FR-006, FR-012.
- [x] T004 [P] Add test-first boundary cases in `src/tests/scoreEditTransaction.test.ts` for one atomic publication, selection, missing track/ID, stale/locked/no-op rejection and unchanged Undo/Redo. Prerequisite — T002. Done with documented RED and precise before/after state comparisons. FR-002, FR-007–FR-009, FR-015.
- [x] T005 [P] Add test-first lifecycle cases in `src/tests/scoreEditDraft.test.ts` for ownership, explicit touched fields, Cancel and R1, including mutation→Undo→restored reference, Undo/Redo, selection A→B→A and lock→unlock before rerender. Prerequisite — T002. Done with deterministic RED for missing draft protections. FR-006, FR-008, FR-015.
- [x] T006 Implement shared pure validation and transformations in `src/core/composition/scoreEdit.ts` and reuse existing rules from `src/core/composition/composition.ts` and `src/core/music/frequency.ts`Composition / Track / NoteEvent / Pitch. Apply [data-model.md](data-model.md#11f-data-model) fields `Composition / Track / NoteEvent / Pitch.exact Hz`, `Composition / Track / NoteEvent / Pitch.onset and duration`, `Composition / Track / NoteEvent / Pitch.velocity`, `Composition / Track / NoteEvent / Pitch.derived fractional MIDI/name/octave/cents` and `Effective command.intended canonical values and explicit fields`. Prerequisite — T003. Done when T003 passes without tolerance-based no-op checks or generated update IDs. FR-003, FR-006, FR-012.
- [x] T007 Add the guarded synchronous transaction in `src/stores/composition.store.ts`Composition / Track / NoteEvent / Pitch. Implement [data-model.md](data-model.md#11f-data-model) `Composition / Track / NoteEvent / Pitch.track and source IDs`, `Composition / Track / NoteEvent / Pitch.selected-track preference`, `Effective command.expected composition and target`, `History.before/after composition snapshots with bounded Undo` and `Note selection.transient source ID`. Publish accepted composition/history/selection together and recheck the gate; a failed or unchanged result never writes. Prerequisites — T004, T006. Done when T004 passes and legacy callers retain behavior. FR-002, FR-007–FR-009, FR-015.
- [x] T008 Implement transient draft and invalidation in `src/features/notation/scoreEditDraft.ts` with observed lock transitions through `src/stores/compositionEditGate.ts` as needed. Apply [data-model.md](data-model.md#11f-data-model) `Edit draft.kind`, `Edit draft.selected track`, `Edit draft.optional source ID and original snapshot`, `Edit draft.authoritative fields`, `Edit draft.raw inputs`, `Edit draft.explicit touched fields`, `Edit draft.pitch intent`, `Edit draft.optional grid`, `Edit draft.relevant tuning and source/layout association`. Use a monotonic context token and reject any revived stale context at Apply. Prerequisites — T005, T007. Done when T005 passes, including synchronous transition races. FR-006, FR-008, FR-015.

**Checkpoint** — T003–T005 green, all baseline assertions retained. No score UI required.

## Phase 3: User Story 1 · Edit an identified note (P1, MVP)

**Independent test** — While stopped, insert or delete through each score mode,
edit one field of a 447 Hz event and select one source member among overlaps and ties.
Assert exact before/after data, ID isolation and matching derived displays.

### Tests

- [x] T009 [P] [US1] Add R2 reverse lookup tests in `src/tests/scoreInsertionGeometry.test.ts`. Prerequisite — T008. Done with RED for nonunique/flat preimages, shared boundaries, rests/empty measures, gaps, true end versus padding, transforms, clipping and stale owners. FR-001–FR-002, FR-004, FR-006, FR-015.
- [x] T010 [P] [US1] Add R4 contextual pair fixtures in `src/tests/scoreEditFingering.test.ts`. Prerequisite — T008. Done with RED for held strings, stretch, a valid pair outside displayed top ten, High G reentrant indexing and equivalent 447 Hz placement. FR-012–FR-013.
- [x] T011 [P] [US1] Add inspector and source-action test-first cases in `src/tests/scoreEditInteraction.test.ts` for draft-only initiation, new ID, delete, exact update, tied and coincident IDs, chord member, empty-track and keyboard parity. Prerequisite — T008. Done with RED before UI wiring. FR-001–FR-006, FR-009.

### Implementation

- [x] T012 [US1] Add bounded inverse lookup to `src/engines/notation/scoreGeometry.ts` and adapt `src/features/notation/StaffNotation/StaffNotation.tsx` and `src/features/notation/Tablature/Tablature.tsx` publications as needed. Implement [data-model.md](data-model.md#11f-data-model) `Geometry publication.view`, `Geometry publication.owner`, `Geometry publication.revision`, `Geometry publication.track`, `Geometry publication.preparation request`, `Geometry publication.source associations`, `Geometry publication.measures`, `Geometry publication.playable intervals`, `Geometry publication.time anchors`, `Geometry publication.live transform and clipping`. Prerequisite — T009. Done when T009 passes without source-time extrapolation. FR-001–FR-002, FR-004, FR-015.
- [x] T013 [US1] Implement contextual feasibility using `src/core/notation/chordFingering.ts` and `src/core/notation/tablature.ts`Fingering preview. Publish a transient option using [data-model.md](data-model.md#11f-data-model) `Fingering preview.source ID`, `Fingering preview.tuning`, `Fingering preview.feasible pair and context`. Prerequisite — T010. Done when T010 passes and equivalent choices preserve Hz and never persist an override. FR-012–FR-013.
- [x] T014 [US1] Build the shared inspector in `src/features/notation/ScoreNoteInspector.tsx`. Expose edit modes for exact Hz, absolute and relative pitch, string/fret pitch, timing/grid and velocity, with original/proposed values, Apply and Cancel. Prerequisites — T011–T013. Done when user actions emit one approved intent with correct data and affordances. FR-001–FR-003, FR-005–FR-007, FR-012–FR-013.
- [x] T015 [US1] Connect ownership, pointer/keyboard insertion and the source chooser through `src/pages/NotationPage/NotationPage.tsx` and `src/features/notation/ScoreSelectionOverlay.tsx`. Prerequisite — T014. Done when T011 passes for Standard, Tablature, Both and Piano, including explicit beat zero, no-track feedback and no write before Apply. FR-001–FR-006, FR-009, FR-015.

**Checkpoint** — Independently test insertion, update and deletion through the
score with exact canonical values. Whole-stage release still requires US2 and US3.

## Phase 4: User Story 2 · Safe recovery and validation (P1)

**Independent test** — With keyboard only, attempt invalid or stale edits, then
undo and redo insert, delete and multi-field update. Compare exact snapshots and Q4.

- [x] T016 [P] [US2] Add story recovery cases in `src/tests/scoreEditHistoryIntegration.test.ts` for exact insertion/deletion/update restoration, undo followed by new edit, undo cap, unavailable commands and Q4 across six views. Prerequisite — T015. Done when pre-change results distinguish supported store behavior from missing score integration. FR-007–FR-009.
- [x] T017 [P] [US2] Add test-first rejection and focus cases in `src/tests/scoreEditRecovery.test.ts` for ambiguous, obsolete and absent targets, invalid input, physical conflicts and keyboard return focus. Prerequisite — T015. Done with expected outputs for every US2 negative path, including non-finite input and Cancel/no-op. FR-004–FR-008, FR-013, FR-015.
- [x] T018 [US2] Connect the existing history entry points and Q4 controls in `src/pages/NotationPage/NotationPage.tsx`, preserve Composer/Piano Roll behavior using `src/stores/composition.store.ts` and `src/pages/ComposerPage/ComposerPage.tsx`. Prerequisite — T016. Done when T016 passes with zero new audition, Seek or reveal and empty selection when restoration has no track. FR-007–FR-009.
- [x] T019 [US2] Complete focus and invalidation feedback in `src/features/notation/ScoreNoteInspector.tsx` and `src/features/notation/ScoreSelectionOverlay.tsx`, including stale opening/Apply, omitted or unplayable source access and authoritative grid/numeric feedback. Prerequisites — T017, T018. Done when T017 passes and applicable rejection has a clear reason without musical changes. FR-004–FR-008, FR-013, FR-015.

**Checkpoint** — Keyboard recovery, atomic history and Q4 pass separately.

## Phase 5: User Story 3 · Synchronization, playback and offline (P2)

**Independent test** — Pause, open an edit, explicitly audition then apply,
resume with new data, switch representations and reload offline. Run startup
races and verify no preview attacks after cancellation or takeover.

- [x] T020 [P] [US3] Add R3 test-first cases in `src/tests/scoreEditAudition.test.ts` for delayed initialization then Cancel, invalidation, replacement, exit and Play, including release tail and unrelated preview isolation. Prerequisite — T019. Done with RED for missing scoped ownership and a bounded fixture. FR-008, FR-014–FR-015.
- [x] T021 [P] [US3] Add story integration checks in `src/tests/scoreEditSynchronization.test.ts` for preparation reuse, stale publications, cursor/Follow isolation, exact persistence shape and shared transport with an edited note. Prerequisite — T019. Done with traced baseline behavior and failing expectations for any new integration gaps. FR-005, FR-008–FR-011, FR-015.
- [x] T022 [US3] Add owned preview request and cancellation in `src/engines/audio/AudioEngine.ts`, `src/stores/audio.store.ts` and `src/stores/sequencer.store.ts`Inspector preview. Implement [data-model.md](data-model.md#11f-data-model) `Inspector preview.audio request identity`, `Inspector preview.source/draft context`, `Inspector preview.authorized preview frequency`. Prerequisite — T020. Done when tests prove authorization after initialization and silence of owned output before playback takes ownership. FR-008, FR-014.
- [x] T023 [US3] Wire explicit Audition and cancellation to the lifecycle in `src/features/notation/ScoreNoteInspector.tsx` and `src/pages/NotationPage/NotationPage.tsx`. Prerequisite — T022. Done when T020 passes end to end and selection and Apply remain silent. FR-008, FR-014–FR-015.
- [x] T024 [US3] Integrate canonical edit and history changes with preparation/session invalidation and passive overlays in `src/pages/NotationPage/NotationPage.tsx` and `src/features/notation/scorePreparationSession.ts` where needed. Preserve storage shape in `src/stores/composition.store.ts`. Prerequisites — T021, T023. Done when T021 passes with no extra preparation or persisted drafts and no stale view data. FR-005, FR-008–FR-011, FR-015.

**Checkpoint** — Shared playback and current views verified, technical and owner
acceptance remain separate.

## Phase 6: Polish & Cross-Cutting Verification

- [x] T025 Verify the full regression inventory, all 15 requirements, 23 scenarios and 6 criteria against `src/tests/` and `specs/003-interactive-score-editing/traceability.md`. Record results in `specs/003-interactive-score-editing/verification.md`. Prerequisite — T024. Done when all 271 baseline tests and their assertions and all required automated results are accounted for. FR-011.
- [x] T026 Verify real desktop browser at 850/1440 CSS px using `specs/003-interactive-score-editing/quickstart.md`, including reduced motion, keyboard and pointer, clipping and prior navigation. Record browser results in `specs/003-interactive-score-editing/verification.md`. Prerequisite — T025. Done with per-case browser evidence or explicit blockers. FR-001, FR-004–FR-006, FR-009, FR-011, FR-013, FR-015.
- [x] T027 Verify Tone schedules and measured Web Audio separately, plus network-blocked production and reload using `package.json` and `specs/003-interactive-score-editing/quickstart.md`. Record results in `specs/003-interactive-score-editing/verification.md`. Prerequisite — T026. Done with expected frequency/transport behavior, startup/cancel tests, external request log and exact persisted round-trip. FR-008, FR-010–FR-011, FR-014.
- [x] T028 Verify independent 10-second draft, selection and cursor windows, then 8/64/256-bar workloads in `specs/003-interactive-score-editing/verification.md`. Prerequisite — T026. Done with preparation/render/write counts, measured edit costs and no new threshold or unrelated optimization. FR-009–FR-011.
- [x] T029 Run ESLint, TypeScript, Vitest, production build and Git whitespace checks using `package.json` and `tsconfig.json`, record in `specs/003-interactive-score-editing/verification.md`. Prerequisites — T027, T028. Done with every technical gate passing or explicitly blocked. FR-011.
- [x] T030 Obtain owner listening confirmation separately using `specs/003-interactive-score-editing/quickstart.md` and record owner evidence in `specs/003-interactive-score-editing/verification.md`. Prerequisite — T027. Done with genuine owner result; pending listening cannot block T028 or T029. FR-008, FR-011, FR-014.
- [x] T031 Close the acceptance matrix in `specs/003-interactive-score-editing/verification.md` against `specs/003-interactive-score-editing/traceability.md`. Prerequisites — T029 and T030. Done only when technical, browser, offline and owner evidence support every mandatory outcome. FR-011.

## Dependencies & Execution Order

```text
T001 → T002 → {T003, T004, T005}
T003 → T006; {T004, T006} → T007; {T005, T007} → T008
T008 → {T009, T010, T011}; T009 → T012; T010 → T013
{T011, T012, T013} → T014 → T015
T015 → {T016, T017}; T016 → T018; {T017, T018} → T019
T019 → {T020, T021}; T020 → T022 → T023; {T021, T023} → T024
T024 → T025 → T026 → {T027, T028}
{T027, T028} → T029; T027 → T030; {T029, T030} → T031
```

### Phase and User Story Dependencies

Setup and foundational contracts precede US1. US2 extends US1 controls.
US3 uses the same stabilized draft/history path. Technical acceptance waits
for integration. Final closure waits for both technical evidence and listening.

### Within Each User Story

Run each story's tests before corresponding implementation. Preserve prior
checkpoint assertions and pass the story independent test before moving on.

### Parallel Opportunities

Independent test files can be prepared concurrently once their common baseline
is ready. No parallel implementation is assumed where engine, page or store
edits overlap. Technical verification and owner listening may proceed once
their own prerequisites are satisfied. Record shared evidence sequentially
in the verification file.

## Parallel Examples

- US1 — T009, T010 and T011 touch distinct test files after T008.
- US2 — T016 and T017 touch distinct test files after T015.
- US3 — T020 and T021 touch distinct test files after T019.

## Implementation Strategy

MVP — Complete Foundation and US1 for single-event score editing across all
approved score representations. Add recovery and history next, then audio,
synchronization and offline validation. Treat the MVP as a checkpoint.
Stage completion requires all six phases.
