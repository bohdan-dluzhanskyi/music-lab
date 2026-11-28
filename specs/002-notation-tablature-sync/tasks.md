---
description: "Dependency-ordered implementation and acceptance tasks for Stage 11E"
---

# Tasks: Standard Notation & Tablature Synchronization

**Input** — [Specification](spec.md), [plan](plan.md), [research](research.md), [data model](data-model.md), [geometry and selection](contracts/geometry-selection.md), [playback and navigation](contracts/playback-navigation.md), [quickstart](quickstart.md).

**Format** — Each task names its prerequisites and affected paths. `[P]` denotes a task that can run alongside the other marked task in its batch after their common prerequisites pass. Names of model fields refer to the [data model](data-model.md) row and field. The paths to new tests and modules are proposed implementation locations.

## Phase 1 · Setup and fixtures

- [x] T001 Verify the published 11D baseline at `6d371985953f8e646541c11712de1f2b4dcad657` with `package.json`, `tsconfig.json` and `src/tests/`. Record 245 passing tests in 22 files and inventory existing tests and assertions for comparison at T023. Store baseline evidence in `specs/002-notation-tablature-sync/verification.md`. Prerequisites — none.
- [x] T002 Add deterministic G/S/D/N/P/A fixture builders in `src/tests/fixtures/notationTablatureSync.ts` using the [quickstart](quickstart.md#fixtures-and-runs). Include musical time, expected stable source IDs, expected diagnostic associations and contrasting viewport/revision inputs. Preserve existing 11D fixtures. Prerequisite — T001.

## Phase 2 · Foundational geometry and lifecycle

**Exit check** — Synthetic timing and interaction metadata identify the current owner, validate independently and represent sparse coverage without guessing a missing target. Existing Piano mapping passes.

- [x] T003 [P] Extend `src/tests/scoreCursor.test.ts` and add `src/tests/notationLayoutIdentity.test.ts` with failing cases for same revision/different mount, mismatched track or request, keyed sparse lookup, absent terminal anchor, incomplete local coverage, independent invalid timing/hit metadata and monotonicity. Retain all accepted Piano assertions. Prerequisite — T002.
- [x] T004 [P] Add source-member association contract tests in `src/tests/notationMemberAssociation.test.ts`. Bind each rendered member explicitly to its supplied source ID before painting, including chord members out of pitch/string order, duplicate pitch and onset, overlapping voices and cross-system tie fragments. Prerequisite — T002.
- [x] T005 Extend `src/engines/notation/scoreGeometry.ts` with owner-checked publication and independent timing and hit validation. Implement sparse keyed measure lookup, covered source intervals, source and written anchor interpolation, and actual end handling without spanning missing intervals. Cite [data-model.md](data-model.md#11e-data-model) `Layout identity.representation`, `Layout identity.track ID`, `Layout identity.preparation request identity`, `Layout identity.renderer mount owner`, `Layout identity.layout revision`, `Representation layout.identity`, `Representation layout.systems and measures`, `Representation layout.source and written time ranges`, `Representation layout.playable interval`, `Representation layout.anchors`, `Representation layout.terminal anchor` and `Representation layout.interaction targets`. Prerequisite — T003.
- [x] T006 Bind source membership at construction in `src/engines/notation/NotationEngine.ts` and `src/engines/notation/TablatureEngine.ts`, keeping the [data-model.md](data-model.md#11e-data-model) `Prepared score.source IDs`, `Prepared score.written ticks and fragments`, `Prepared score.voices` and `Prepared score.continuations` attached to their respective ordered renderer inputs. Support both staff modes and tablature. Deliver associations that pass T004 without changing engraving, tie connectivity or fingering. Prerequisites — T004, T005.
- [x] T007 Add lifecycle tests in `src/tests/notationSynchronizationLifecycle.test.ts` and `src/tests/scorePreparationSession.test.ts`. Assert foundational input equality, cancellation, layout validity and mount ownership only. T003–T007 must pass at this checkpoint with the baseline. Cover remaining [invalidation matrix](research.md#timing-and-invalidation) rows in T008/T009, T012/T013 and T018/T019 before their corresponding integrations. Lock the baseline preparation key and cooperative budgets for [data-model.md](data-model.md#11e-data-model) `Preparation input.track ID`, `Preparation input.stable selected-note collection`, `Preparation input.effective composition length`, `Preparation input.meter` and `Prepared score.diagnostics`. Prerequisite — T006.

## Phase 3 · US1 — Playback synchronization (P1, synchronization MVP)

**Independent test** — Run G in Standard, Tablature and Both with all six transport operations. Compare canonical beat, current geometry and audio session across mode/track changes. Run the accepted Piano cases and verify zero full score rebuilds on cursor-only updates.

- [x] T008 [P] [US1] Add per-renderer contract tests in `src/tests/notationSynchronizationGeometry.test.ts` for exact and approximate notes, rests, empty bars, formatted GhostNotes, missing intervals, wrapping and partial final measures. Verify Standard/Tablature timing against the same fixture as Piano. Test current SVG-to-viewport geometry with viewBox scaling, resize, local overflow and renderer remount. Cover visual invalidation on clef, zoom, split, tuning and fingering changes without repeating shared rhythm preparation. Prerequisite — T007.
- [x] T009 [P] [US1] Add shared transport tests in `src/tests/notationSynchronizationPlayback.test.ts` for Play, Pause, Resume, Stop, Seek, Loop, active session/mix preservation, latest beat after late layout, rapid navigation and zero cursor-triggered full layouts. Assert current beat after late publication and invalidation on changed notes, meter, effective length, track and mode, plus preparation reuse on BPM or mix changes with unchanged input. Verify passive overlays produce zero automatic scroll commands in MVP and Piano retains exactly one reveal owner. Prerequisite — T007.
- [x] T010 [US1] Publish Standard and Tablature timing layouts through `src/engines/notation/NotationEngine.ts`, `src/engines/notation/TablatureEngine.ts` and `src/engines/notation/scoreGeometry.ts`. Join prepared measures by key. Use formatted timed tickables for local bounds; construct source anchors from [data-model.md](data-model.md#11e-data-model) `Prepared score.measures`, `Prepared score.onset groups` and `Representation layout.viewport transform`. Preserve the Piano terminal and monotone behavior. Pass T008. Prerequisites — T008, T009.
- [x] T011 [US1] Integrate independent cursor overlays in `src/features/notation/StaffNotation/PlaybackCursor.tsx`, `src/features/notation/StaffNotation/StaffNotation.tsx`, `src/features/notation/Tablature/Tablature.tsx` and `src/pages/NotationPage/NotationPage.tsx`. Use [data-model.md](data-model.md#11e-data-model) `Sequencer state.position`, `Sequencer state.status`, `Sequencer state.navigation revision` and `Sequencer state.kind` as read-only transport inputs. Publish only current layouts, display both cursors at the current beat, preserve accepted Piano controls, and keep one preparation session across mode changes in `src/features/notation/scorePreparationSession.ts`. Preserve [data-model.md](data-model.md#11e-data-model) `Preparation input.track ID`, `Preparation input.stable selected-note collection`, `Preparation input.effective composition length` and `Preparation input.meter`. Pass T009 and foundational invariants from T007. Separate passive cursor projection before multiple mounts. Standard and Tablature must issue zero automatic scroll commands at this checkpoint. Keep the existing single Piano reveal owner until T021 transfers ownership. Both-mode reveal arbitration remains US3. Prerequisite — T010.

## Phase 4 · US2 — Source event selection (P1)

**Independent test** — Run S and D with playback stopped. Resolve chord members and diagnostics by source ID, reflect selection across notation and Piano Roll, and verify no sound, Seek, navigation activation, persistence change or full rebuild results from Notation selection.

- [x] T012 [P] [US2] Add tests in `src/tests/notationSelectionTargets.test.ts` for indexed head/fret ink, equal pitch/onset, overlaps, chooser ordering, tied fragments, keyboard activation and focus versus selection. Verify distinct original IDs and whole-fragment tab fallback. Exercise pointer hit testing against current transforms, including scaled viewBox, clipping and remount, with expected source IDs. Prerequisite — T011.
- [x] T013 [P] [US2] Add tests in `src/tests/notationSelectionIntegration.test.ts` for single/group diagnostic selection, omitted versus offscreen events, pending/stale layout, source deletion and track reset, transient persistence, passive Piano and Piano Roll reflection, direct Piano Roll audition, and zero full rebuilds or implicit transport actions. Test both chooser opening and confirmation, including equal revision across mount owners, track and mode changes, layout replacement, source deletion, tuning/fingering changes and changed diagnostic membership. Verify stale chooser dismissal and zero side effects. Count zero preparation or layout on selection and focus changes. Prerequisite — T011.
- [x] T014 [US2] Use VexFlow `getHeadInk()` and `getFretInk()` in `src/engines/notation/NotationEngine.ts` and `src/engines/notation/TablatureEngine.ts` with T006 pairings. Emit [data-model.md](data-model.md#11e-data-model) `Note interaction target.layout identity`, `Note interaction target.measure/system`, `Note interaction target.fragment ID`, `Note interaction target.voice`, `Note interaction target.member source ID or ordered candidate IDs`, `Note interaction target.hit region` and `Note interaction target.accessible label`. Do not add glyph hits for rests, omissions or ghosts. Prerequisites — T012, T013.
- [x] T015 [US2] Expose [data-model.md](data-model.md#11e-data-model) `Diagnostic selection target.current prepared input and projection identity`, `Diagnostic selection target.diagnostic association` and `Diagnostic selection target.canonical candidate IDs` from `src/engines/notation/TablatureEngine.ts` to `src/features/notation/Tablature/Tablature.tsx`. Distinguish absent fret assignments from playable members hidden by fragment fallback. Keep [data-model.md](data-model.md#11e-data-model) `Prepared score.diagnostics`, including unplayable and partial diagnostics. Prerequisite — T014.
- [x] T016 [US2] Add keyboard/pointer selection and accessible chooser in `src/features/notation/ScoreSelectionOverlay.tsx` and connect StaffNotation, Tablature and diagnostics through `src/features/notation/StaffNotation/StaffNotation.tsx`, `src/features/notation/Tablature/Tablature.tsx` and `src/pages/NotationPage/NotationPage.tsx`. Validate [data-model.md](data-model.md#11e-data-model) `Canonical selected track and note.selectedTrackId` and `Canonical selected track and note.selectedNoteId` against live source IDs at activation, including chooser completion. Call the existing selection action only. Support single and multiple diagnostic choices and distinct focus and highlight. At opening and confirmation verify mount owner, layout revision, preparation identity, live track and source existence, current diagnostic or rendered-member association and candidate membership. Include projection identity for diagnostics. Dismiss stale open choices. Stale targets cannot open a chooser, select, seek, audition or activate a view. Prerequisite — T015.
- [x] T017 [US2] Complete passive Piano and cross-view selection reflection and absent/viewport/reset behavior in `src/features/notation/ScoreSelectionOverlay.tsx` and `src/pages/NotationPage/NotationPage.tsx`. Verify `src/features/piano-roll/PianoRoll.tsx` and `src/stores/composition.store.ts` retain direct audition, deletion/track resets and existing persistence. Pass T012, T013 and foundational invariants from T007. Prerequisite — T016.

## Phase 5 · US3 — Navigation and Follow Playback (P2)

**Independent test** — Run N at two widths. Use one canonical Seek while stopped or following and verify one scroll transaction, priority and joint visibility, including when layout is pending.

- [x] T018 [P] [US3] Add pure arbitration cases to `src/tests/scoreRevealCoordinator.test.ts` for nearest joint destination, Standard fallback, explicit active view, conflict, single target, missing targets, oversized regions and independent horizontal clipping. Prerequisite — T017.
- [x] T019 [P] [US3] Add transport/reveal tests in `src/tests/notationNavigation.test.ts` for shared suspension/resume, manual vs programmatic input, reduced motion, Pause/Stop, Loop and exact-end normalization, one Seek per measure, pending reveal across layout refresh, stale cancellation and navigation activation independence. Test layout unavailable at an active exact-end Seek with Loop enabled. Hold the controlled clock at the normalized beat through matching late publication and assert one Seek total, both cursors at beat zero, reveal at the beginning, and no obsolete end reveal. In a separate case let the clock advance and verify that overlays publish the latest beat while the still-current explicit reveal retains its normalized destination. Include superseding commands and resize during pending reveal. Cover resume/activation invalidation without a preparation or full layout. Prerequisite — T017.
- [x] T020 [US3] Implement one reveal arbiter in `src/features/notation/StaffNotation/scoreFollow.ts` or adjacent `src/features/notation/scoreRevealCoordinator.ts`. Calculate intersecting legal workspace ranges and nearest joint target, with the documented fallback. Produce one transaction with at most one destination per scroll container. Pass T018. Prerequisites — T018, T019.
- [x] T021 [US3] Move reveal ownership to `src/pages/NotationPage/NotationPage.tsx` and keep `src/features/notation/StaffNotation/PlaybackCursor.tsx` as an isolated projection. Wire [data-model.md](data-model.md#11e-data-model) `Navigation view state.shared Follow state`, `Navigation view state.last explicitly active Standard or Tablature view`, `Navigation view state.latest reveal intent` and `Navigation view state.current scroll transaction`. Add one accessible Follow and explicit representation activation path; preserve accepted Piano reveal semantics and separate the three transient concepts. Prerequisite — T020.
- [x] T022 [US3] Wire pending-safe measure controls in `src/pages/NotationPage/NotationPage.tsx` using existing meter/range helpers from `src/core/notation/measures.ts` and shared Seek in `src/stores/sequencer.store.ts`. Seek once from source time, use resulting transport beat, cancel obsolete reveals, and prevent late layouts from seeking again. Pass T019 and foundational invariants from T007. Distinguish requested beat from the actual beat published for the Seek navigation revision. Store only the actual beat and that revision as the pending reveal target. A later publication must never fall back to the requested end measure after normalization. Prerequisite — T021.

## Phase 6 · Integration, regression and acceptance

- [x] T023 Run full regression through `package.json` and `src/tests/`. Compare assertions against T001. Verify unchanged schema, canonical data, diagnostics and 11D behavior, including edit protection and audio-session ownership. Record in `specs/002-notation-tablature-sync/verification.md`. Prerequisite — T022.
- [x] T024 Execute browser G/S/D/N from `specs/002-notation-tablature-sync/quickstart.md` at 850 and 1440 CSS pixels with pointer, keyboard, visible focus and reduced motion. Record each of 14 scenarios, all 11 requirements and all five criteria in `specs/002-notation-tablature-sync/verification.md`, with independent evidence or PENDING for a remaining gate. Prerequisite — T023.
- [x] T025 Execute audio A and external-network-blocked local production acceptance from `specs/002-notation-tablature-sync/quickstart.md` using `package.json`. Verify real audible continuity, mix and session during mode/track changes, include human listening where required and compare canonical payload before/after and reload. Record evidence and distinctions between listening, schedule and measured signal in `specs/002-notation-tablature-sync/verification.md`. Record audio scheduling, measured signal and human listening separately. Preserve offline production evidence and leave T025 open when mandatory evidence is missing. Prerequisite — T024.
- [x] T026 Execute P from `specs/002-notation-tablature-sync/quickstart.md`. Record separate 10-second cursor-only and selection-only observations, preparation and full-render counters, and automatic scroll counters in `specs/002-notation-tablature-sync/verification.md`. Check zero rebuilds, repeated preparations and competing/redundant scrolling as specified. Report measurements under observed conditions without additional latency or heap thresholds. Prerequisite — T024.
- [x] T027 Run final lint, TypeScript, Vitest and production build from `package.json` and `tsconfig.json`, plus `git diff --check`. Complete the requirement and scenario evidence matrix in `specs/002-notation-tablature-sync/verification.md`. Keep missing audio, browser or offline evidence open. Record technical completion separately from final acceptance. T025 is an independent mandatory acceptance gate, so pending listening cannot block T026 or the technical gates in T027. Require complete mandatory evidence across T023–T027 before final feature GO. Prerequisite — T026.

## Dependencies and parallel execution

```text
T001 → T002 → {T003, T004}
T003 → T005
{T004, T005} → T006 → T007
T007 → {T008, T009} → T010 → T011
T011 → {T012, T013} → T014 → T015 → T016 → T017
T017 → {T018, T019} → T020 → T021 → T022
T022 → T023 → T024 → T025 (audio and offline gate)
T024 → T026 → T027 (independent technical track)
Final acceptance requires T025–T027 and all mandatory evidence.
```

T003/T004 are independent foundation test files. US1 may develop geometry and
transport cases in parallel (T008/T009). US2 may develop target and selection
integration cases in parallel (T012/T013). US3 may develop arbitration and
navigation cases in parallel (T018/T019). Join each pair before shared-file
implementation. The critical sequence starts at baseline/fixtures and passes
through T003/T005, renderer associations and lifecycle before the three stories.
US2 and US3 sequence after the prior checkpoints because their integrations
touch the same NotationPage and renderer boundaries. Their tests exercise
distinct user journeys.

## Implementation strategy and checkpoints

1. Foundation passes with all baseline assertions and every assertion introduced in T003, T004 and T007. Later integration assertions enter only with their story’s test-first tasks.
2. MVP passes the foundation and T008/T009, with passive Standard/Tablature cursors and accepted Piano Follow. Both-mode reveal arbitration enters at US3.
3. Selection checkpoint passes foundation, US1 and T012/T013, including current identity and diagnostics. Navigation tests enter at US3.
4. Navigation checkpoint passes all earlier assertions and T018/T019. Verify the complete invalidation matrix across the active suites. Test-first failures can occur only within the active implementation slice. No completed checkpoint may carry failing or skipped added assertions.
5. Complete technical verification independently of owner listening. Keep final acceptance pending until all required browser, audio and offline evidence passes. Keep 11F, schema changes, audio-pool redesign and unrelated optimization outside 11E.

## Traceability

| Requirements | Implementing and verification tasks |
| --- | --- |
| FR-001, FR-002 | T003, T005, T008–T011, T019, T022, T024–T025 |
| FR-003 | T007, T011, T016–T017, T026 |
| FR-004, FR-005 | T004, T006, T012–T014, T016–T017, T024 |
| FR-006 | T013, T015–T016, T024 |
| FR-007, FR-008 | T018–T022, T024, T026 |
| FR-009 | T003, T005, T007, T009, T011, T013, T016, T019, T021–T024 |
| FR-010, FR-011 | T001, T007, T013, T017, T023–T027 |

| Acceptance scenarios | Task coverage |
| --- | --- |
| US1.1 | T008–T011, T024 |
| US1.2 | T003, T005, T008, T010, T024 |
| US1.3 | T007, T009, T011, T024–T025 |
| US1.4 | T003, T005, T007, T009, T011, T024 |
| US2.1 | T004, T006, T012, T014, T016, T024 |
| US2.2 | T004, T006, T012, T014, T017, T024 |
| US2.3 | T013, T016–T017, T024–T025 |
| US2.4 | T013, T015–T016, T024 |
| US2.5 | T007, T013, T016–T017, T023–T024 |
| US3.1 | T018–T022, T024 |
| US3.2 | T018–T021, T024, T026 |
| US3.3 | T018, T020–T021, T024 |
| US3.4 | T019, T021–T022, T024 |
| US3.5 | T019, T021–T022, T024 |

| Success criteria | Task coverage |
| --- | --- |
| SC-001 | T008–T011, T024–T025 |
| SC-002 | T012–T017, T023–T025 |
| SC-003 | T018–T022, T024, T026 |
| SC-004 | T007, T009, T011, T013, T017, T026 |
| SC-005 | T001, T013, T017, T023–T025, T027 |
