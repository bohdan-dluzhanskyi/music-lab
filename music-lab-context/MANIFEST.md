# Snapshot Manifest

- Date — 2026-11-29 (Europe/Kiev).
- Branch — main.
- Accepted 11F implementation commit — `d1fa33b150776461b11acb0a6f2eb88f80b6b39c`.
- Handover revision — the subsequent Git commit containing this manifest.
  The exact verified local and remote tip is in the archive ZIP comment.
- Acceptance — 31/31 tasks, 15/15 requirements, 23/23 scenarios, 6/6 criteria,
  8/8 owner checks, and 287 tests in 41 files.
- The source archive uses the handover commit tree with tracked coverage
  excluded. It excludes unstaged edits, Git metadata, the ignored local
  Spec Kit pointer, dependencies, build output and temporary evidence.

## Local changes excluded from publication

```text
 M .agents/skills/speckit-analyze/SKILL.md
 M .agents/skills/speckit-checklist/SKILL.md
 M .agents/skills/speckit-clarify/SKILL.md
 M .agents/skills/speckit-constitution/SKILL.md
 M .agents/skills/speckit-converge/SKILL.md
 M .agents/skills/speckit-implement/SKILL.md
 M .agents/skills/speckit-plan/SKILL.md
 M .agents/skills/speckit-specify/SKILL.md
 M .agents/skills/speckit-tasks/SKILL.md
 M .specify/integration.json
 M .specify/templates/constitution-template.md
 M .specify/templates/plan-template.md
 M .specify/templates/spec-template.md
 M .specify/templates/tasks-template.md
 M .specify/workflows/speckit/workflow.yml
 M .specify/workflows/workflow-registry.json
 M README.md
 M coverage/clover.xml
 M coverage/coverage-final.json
 D coverage/geometry/index.html
 D coverage/geometry/noteClock.ts.html
 D coverage/geometry/spiral.ts.html
 M coverage/index.html
 D coverage/mathematics/angles.ts.html
 D coverage/mathematics/constants.ts.html
 D coverage/mathematics/fibonacci.ts.html
 D coverage/mathematics/index.html
 D coverage/music/constants.ts.html
 D coverage/music/frequency.ts.html
 D coverage/music/harmonics.ts.html
 D coverage/music/index.html
 D coverage/music/intervals.ts.html
 D coverage/music/notes.ts.html
 M docs/architecture.md
 M docs/decisions/README.md
 M docs/research/README.md
 M docs/research/experiment-001.md
 M docs/research/experiment-002.md
 M docs/research/experiment-003.md
 M docs/research/experiment-005.md
 M docs/research/hypotheses.md
 M docs/roadmap.md
 M docs/scientific-foundations.md
 M docs/technical-debt.md
 M specs/001-piano-grand-staff/contracts/playback.md
 M specs/001-piano-grand-staff/data-model.md
 M specs/001-piano-grand-staff/plan.md
 M specs/001-piano-grand-staff/quickstart.md
 M specs/001-piano-grand-staff/research.md
 M specs/001-piano-grand-staff/spec.md
 M specs/001-piano-grand-staff/tasks.md
 M specs/001-piano-grand-staff/verification.md
 M specs/002-notation-tablature-sync/data-model.md
 M specs/002-notation-tablature-sync/plan.md
 M specs/002-notation-tablature-sync/quickstart.md
 M specs/002-notation-tablature-sync/research.md
 M specs/002-notation-tablature-sync/spec.md
 M specs/002-notation-tablature-sync/tasks.md
 M specs/002-notation-tablature-sync/verification.md
 M specs/003-interactive-score-editing/data-model.md
 M specs/003-interactive-score-editing/plan.md
 M specs/003-interactive-score-editing/quickstart.md
 M specs/003-interactive-score-editing/spec.md
 M specs/003-interactive-score-editing/traceability.md
 M src/core/composition/scoreEdit.ts
 M src/core/notation/chordFingering.ts
 M src/core/notation/tablature.ts
 M src/engines/audio/AudioEngine.ts
 M src/engines/notation/NotationEngine.ts
 M src/engines/notation/TablatureEngine.ts
 M src/engines/notation/scoreGeometry.ts
 M src/engines/notation/selectionTargets.ts
 M src/features/composer/Timeline.tsx
 M src/features/notation/ScoreNoteInspector.tsx
 M src/features/notation/ScoreSelectionOverlay.tsx
 M src/features/notation/StaffNotation/MeasureNavigation.tsx
 M src/features/notation/StaffNotation/PlaybackCursor.tsx
 M src/features/notation/StaffNotation/StaffNotation.tsx
 M src/features/notation/StaffNotation/scoreRevealCoordinator.ts
 M src/features/notation/StaffNotation/useScoreReveal.ts
 M src/features/notation/Tablature/Tablature.tsx
 M src/features/notation/scoreEditDraft.ts
 M src/features/notation/useScoreEditor.ts
 M src/features/piano-roll/PianoRoll.tsx
 M src/pages/NotationPage/NotationPage.scss
 M src/pages/NotationPage/NotationPage.tsx
 M src/pages/PianoRollPage/PianoRollPage.tsx
 M src/stores/composition.store.ts
 M src/stores/compositionEditGate.ts
 M src/tests/fixtures/interactiveScoreEditing.ts
 M src/tests/notationNavigation.test.ts
 M src/tests/notationSelectionIntegration.test.ts
 M src/tests/notationSelectionTargets.test.ts
 M src/tests/scoreEditAudition.test.ts
 M src/tests/scoreEditDraft.test.ts
 M src/tests/scoreEditFingering.test.ts
 M src/tests/scoreEditHistoryIntegration.test.ts
 M src/tests/scoreEditInteraction.test.ts
 M src/tests/scoreEditRecovery.test.ts
 M src/tests/scoreEditSynchronization.test.ts
 M src/tests/scoreEditTransaction.test.ts
 M src/tests/scoreEditValues.test.ts
 M src/tests/scoreInsertionGeometry.test.ts
 M src/tests/scoreRevealCoordinator.test.ts
```

## Context archive (16 entries)

```text
music-lab-context/00-INDEX.md
music-lab-context/01-PROJECT.md
music-lab-context/02-ARCHITECTURE.md
music-lab-context/03-CODE-MAP.md
music-lab-context/04-DATA-MODELS.md
music-lab-context/05-SCIENTIFIC-CONTEXT.md
music-lab-context/06-ROADMAP.md
music-lab-context/07-CURRENT-STATE.md
music-lab-context/08-DECISIONS-AND-TECHNICAL-DEBT.md
music-lab-context/09-DESIGN-SYSTEM.md
music-lab-context/10-TESTING-AND-VERIFICATION.md
music-lab-context/11-DEVELOPMENT-GUIDE.md
music-lab-context/12-CHANGELOG.md
music-lab-context/MANIFEST.md
music-lab-context/acceptance/music-lab-11f-owner-fixture.json
music-lab-context/acceptance/music-lab-11f-owner-listening.md
```

## Source archive (292 entries)

```text
.agents/skills/speckit-analyze/SKILL.md
.agents/skills/speckit-checklist/SKILL.md
.agents/skills/speckit-clarify/SKILL.md
.agents/skills/speckit-constitution/SKILL.md
.agents/skills/speckit-converge/SKILL.md
.agents/skills/speckit-implement/SKILL.md
.agents/skills/speckit-plan/SKILL.md
.agents/skills/speckit-specify/SKILL.md
.agents/skills/speckit-tasks/SKILL.md
.gitignore
.prettierignore
.prettierrc.json
.specify/.gitignore
.specify/init-options.json
.specify/integration.json
.specify/integrations/codex.manifest.json
.specify/integrations/speckit.manifest.json
.specify/memory/.constitution-template.json
.specify/memory/constitution.md
.specify/scripts/bash/check-prerequisites.sh
.specify/scripts/bash/common.sh
.specify/scripts/bash/create-new-feature.sh
.specify/scripts/bash/markdown_sections.py
.specify/scripts/bash/resolve-template.sh
.specify/scripts/bash/setup-plan.sh
.specify/scripts/bash/setup-tasks.sh
.specify/templates/checklist-template.md
.specify/templates/constitution-template.md
.specify/templates/plan-template.md
.specify/templates/spec-template.md
.specify/templates/tasks-template.md
.specify/workflows/speckit/workflow.yml
.specify/workflows/workflow-registry.json
README.md
docs/architecture.md
docs/decisions/README.md
docs/decisions/adr-001-exact-musical-data-preservation.md
docs/decisions/adr-002-playback-editing-policy.md
docs/decisions/adr-003-seek-behaviour.md
docs/decisions/adr-004-mathematics-transfer-tempo.md
docs/decisions/adr-005-generation-provenance.md
docs/decisions/adr-006-repository-hygiene.md
docs/experiments.md
docs/research/README.md
docs/research/experiment-001.md
docs/research/experiment-002.md
docs/research/experiment-003.md
docs/research/experiment-004.md
docs/research/experiment-005.md
docs/research/hypotheses.md
docs/roadmap.md
docs/scientific-foundations.md
docs/technical-debt.md
docs/vision.md
eslint.config.js
index.html
music-lab-context/00-INDEX.md
music-lab-context/01-PROJECT.md
music-lab-context/02-ARCHITECTURE.md
music-lab-context/03-CODE-MAP.md
music-lab-context/04-DATA-MODELS.md
music-lab-context/05-SCIENTIFIC-CONTEXT.md
music-lab-context/06-ROADMAP.md
music-lab-context/07-CURRENT-STATE.md
music-lab-context/08-DECISIONS-AND-TECHNICAL-DEBT.md
music-lab-context/09-DESIGN-SYSTEM.md
music-lab-context/10-TESTING-AND-VERIFICATION.md
music-lab-context/11-DEVELOPMENT-GUIDE.md
music-lab-context/12-CHANGELOG.md
music-lab-context/MANIFEST.md
music-lab-context/acceptance/music-lab-11f-owner-fixture.json
music-lab-context/acceptance/music-lab-11f-owner-listening.md
package-lock.json
package.json
public/favicon.svg
public/icons.svg
specs/001-piano-grand-staff/checklists/requirements.md
specs/001-piano-grand-staff/contracts/notation-rendering.md
specs/001-piano-grand-staff/contracts/playback.md
specs/001-piano-grand-staff/data-model.md
specs/001-piano-grand-staff/plan.md
specs/001-piano-grand-staff/quickstart.md
specs/001-piano-grand-staff/research.md
specs/001-piano-grand-staff/spec.md
specs/001-piano-grand-staff/tasks.md
specs/001-piano-grand-staff/verification.md
specs/002-notation-tablature-sync/checklists/requirements.md
specs/002-notation-tablature-sync/contracts/geometry-selection.md
specs/002-notation-tablature-sync/contracts/playback-navigation.md
specs/002-notation-tablature-sync/data-model.md
specs/002-notation-tablature-sync/plan.md
specs/002-notation-tablature-sync/quickstart.md
specs/002-notation-tablature-sync/research.md
specs/002-notation-tablature-sync/spec.md
specs/002-notation-tablature-sync/tasks.md
specs/002-notation-tablature-sync/verification.md
specs/003-interactive-score-editing/checklists/requirements.md
specs/003-interactive-score-editing/contracts/edit-transaction.md
specs/003-interactive-score-editing/contracts/score-interaction.md
specs/003-interactive-score-editing/data-model.md
specs/003-interactive-score-editing/plan.md
specs/003-interactive-score-editing/quickstart.md
specs/003-interactive-score-editing/research.md
specs/003-interactive-score-editing/spec.md
specs/003-interactive-score-editing/tasks.md
specs/003-interactive-score-editing/traceability.md
specs/003-interactive-score-editing/verification.md
src/App.tsx
src/app/navigation.ts
src/app/router.tsx
src/assets/hero.png
src/assets/vite.svg
src/components/Header/Header.scss
src/components/Header/Header.tsx
src/components/Sidebar/Sidebar.scss
src/components/Sidebar/Sidebar.tsx
src/components/StatusBar/StatusBar.scss
src/components/StatusBar/StatusBar.tsx
src/components/Transport/Transport.scss
src/components/Transport/Transport.tsx
src/core/composition/composition.ts
src/core/composition/generators.ts
src/core/composition/hybrid.ts
src/core/composition/quantization.ts
src/core/composition/rhythm.ts
src/core/composition/scoreEdit.ts
src/core/composition/sequence.ts
src/core/geometry/angleSequence.ts
src/core/geometry/chordGeometry.ts
src/core/geometry/lissajous.ts
src/core/geometry/noteClock.ts
src/core/geometry/spiral.ts
src/core/mathematics/angles.ts
src/core/mathematics/constants.ts
src/core/mathematics/fibonacci.ts
src/core/music/chords.ts
src/core/music/circleOfFifths.ts
src/core/music/constants.ts
src/core/music/frequency.ts
src/core/music/harmonics.ts
src/core/music/harmony.ts
src/core/music/intervals.ts
src/core/music/keys.ts
src/core/music/notes.ts
src/core/music/progressions.ts
src/core/music/quantization.ts
src/core/music/scales.ts
src/core/music/transposition.ts
src/core/notation/chordFingering.ts
src/core/notation/duration.ts
src/core/notation/fingering.ts
src/core/notation/measures.ts
src/core/notation/pianoStaffProjection.ts
src/core/notation/pitch.ts
src/core/notation/placement.ts
src/core/notation/rhythm.ts
src/core/notation/score.ts
src/core/notation/tablature.ts
src/core/notation/tunings.ts
src/core/notation/voices.ts
src/core/types/audio.types.ts
src/core/types/composition.types.ts
src/core/types/music.types.ts
src/core/types/notation.types.ts
src/core/types/theory.types.ts
src/engines/audio/AudioEngine.ts
src/engines/audio/Sequencer.ts
src/engines/audio/constants.ts
src/engines/notation/NotationEngine.ts
src/engines/notation/TablatureEngine.ts
src/engines/notation/constants.ts
src/engines/notation/scoreGeometry.ts
src/engines/notation/selectionTargets.ts
src/engines/notation/singleStaffTiming.ts
src/features/composer/Timeline.tsx
src/features/composer/TrackList.tsx
src/features/composer/timelineDisplay.ts
src/features/frequency/FrequencyConverter.scss
src/features/frequency/FrequencyConverter.tsx
src/features/geometry/AngleGenerator.tsx
src/features/geometry/HarmonicGeometry.tsx
src/features/geometry/LissajousView.tsx
src/features/geometry/NoteClock.tsx
src/features/geometry/SpiralView.tsx
src/features/mathematics/SequencePreview.tsx
src/features/mathematics/transferSequence.ts
src/features/notation/NotationToolbar/NotationToolbar.scss
src/features/notation/NotationToolbar/NotationToolbar.tsx
src/features/notation/NoteInspector/NoteInspector.scss
src/features/notation/NoteInspector/NoteInspector.tsx
src/features/notation/ScoreNoteInspector.tsx
src/features/notation/ScoreSelectionOverlay.scss
src/features/notation/ScoreSelectionOverlay.tsx
src/features/notation/StaffNotation/MeasureNavigation.tsx
src/features/notation/StaffNotation/PassivePlaybackCursor.scss
src/features/notation/StaffNotation/PassivePlaybackCursor.tsx
src/features/notation/StaffNotation/PlaybackCursor.tsx
src/features/notation/StaffNotation/StaffNotation.scss
src/features/notation/StaffNotation/StaffNotation.tsx
src/features/notation/StaffNotation/passiveCursorProjection.ts
src/features/notation/StaffNotation/scoreFollow.ts
src/features/notation/StaffNotation/scoreRevealCoordinator.ts
src/features/notation/StaffNotation/useScoreReveal.ts
src/features/notation/Tablature/Tablature.scss
src/features/notation/Tablature/Tablature.tsx
src/features/notation/scoreEditDraft.ts
src/features/notation/scorePreparationSession.ts
src/features/notation/useScoreEditor.ts
src/features/piano-roll/NoteInspector.tsx
src/features/piano-roll/PianoRoll.tsx
src/features/sound/PianoKeyboard/PianoKeyboard.scss
src/features/sound/PianoKeyboard/PianoKeyboard.tsx
src/features/sound/SoundLab/SoundLab.scss
src/features/sound/SoundLab/SoundLab.tsx
src/features/theory/CircleOfFifths/CircleOfFifths.scss
src/features/theory/CircleOfFifths/CircleOfFifths.tsx
src/features/theory/TheoryLab/TheoryLab.scss
src/features/theory/TheoryLab/TheoryLab.tsx
src/layouts/AppLayout/AppLayout.scss
src/layouts/AppLayout/AppLayout.tsx
src/main.tsx
src/pages/ComposerPage/ComposerPage.scss
src/pages/ComposerPage/ComposerPage.tsx
src/pages/GeometryPage/GeometryPage.scss
src/pages/GeometryPage/GeometryPage.tsx
src/pages/MathematicsPage/MathematicsPage.scss
src/pages/MathematicsPage/MathematicsPage.tsx
src/pages/NotationPage/NotationPage.scss
src/pages/NotationPage/NotationPage.tsx
src/pages/OverviewPage/OverviewPage.scss
src/pages/OverviewPage/OverviewPage.tsx
src/pages/PianoRollPage/PianoRollPage.tsx
src/pages/SoundPage/SoundPage.tsx
src/pages/TheoryPage/TheoryPage.tsx
src/pages/WorkspacePage/WorkspacePage.tsx
src/stores/audio.store.ts
src/stores/composition.store.ts
src/stores/compositionEditGate.ts
src/stores/project.store.ts
src/stores/sequencer.store.ts
src/styles/abstracts/_variables.scss
src/styles/base/_global.scss
src/styles/base/_reset.scss
src/styles/main.scss
src/tests/audio.test.ts
src/tests/composition.test.ts
src/tests/compositionEditGate.test.ts
src/tests/compositionEditProtection.test.ts
src/tests/core.test.ts
src/tests/fixtures/interactiveScoreEditing.ts
src/tests/fixtures/notationTablatureSync.ts
src/tests/fixtures/pianoGrandStaff.ts
src/tests/generators.test.ts
src/tests/geometry.test.ts
src/tests/mathematicsTransfer.test.ts
src/tests/notation.test.ts
src/tests/notationEngine.test.ts
src/tests/notationLayoutIdentity.test.ts
src/tests/notationMemberAssociation.test.ts
src/tests/notationNavigation.test.ts
src/tests/notationPlacement.test.ts
src/tests/notationRhythm.test.ts
src/tests/notationSelectionIntegration.test.ts
src/tests/notationSelectionTargets.test.ts
src/tests/notationSynchronizationGeometry.test.ts
src/tests/notationSynchronizationLifecycle.test.ts
src/tests/notationSynchronizationPlayback.test.ts
src/tests/pianoNotationRendering.test.ts
src/tests/pianoStaffProjection.test.ts
src/tests/scoreCursor.test.ts
src/tests/scoreEditAudition.test.ts
src/tests/scoreEditDraft.test.ts
src/tests/scoreEditFingering.test.ts
src/tests/scoreEditHistoryIntegration.test.ts
src/tests/scoreEditInteraction.test.ts
src/tests/scoreEditRecovery.test.ts
src/tests/scoreEditSynchronization.test.ts
src/tests/scoreEditTransaction.test.ts
src/tests/scoreEditValues.test.ts
src/tests/scoreFollow.test.ts
src/tests/scoreInsertionGeometry.test.ts
src/tests/scoreNotationCompatibility.test.ts
src/tests/scorePreparationSession.test.ts
src/tests/scoreRevealCoordinator.test.ts
src/tests/sequencer.integration.test.ts
src/tests/setup.test.ts
src/tests/tablature.test.ts
src/tests/theory.test.ts
tsconfig.app.json
tsconfig.json
tsconfig.node.json
vite.config.ts
```
