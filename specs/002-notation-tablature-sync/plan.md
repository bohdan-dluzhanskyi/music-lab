# Implementation Plan: Standard Notation & Tablature Synchronization

**Branch** — Planning workspace `main`. Spec Kit feature context `002-notation-tablature-sync`\
**Date** — 2026-11-28\
**Input** — [Approved 11E specification](spec.md)

## Summary

Extend the 11D shared score and transport to Standard and Tablature cursors, source-note selection and coordinated navigation. Each renderer reports its own layout and interaction targets. NotationPage owns one reveal coordinator and uses the existing preparation session, composition selection and Sequencer. Preserve Piano playback and add passive Piano selection reflection.

## Technical Context

| Area | Context |
| --- | --- |
| Languages and dependencies | Existing TypeScript, React, Zustand, VexFlow 5.11.0 and Tone.js. Existing Vite, SCSS, Vitest and ESLint. |
| Storage | Existing version-1 composition and selected-track payload. Note selection, layout and navigation are transient. |
| Target | Desktop browser, including local production with external network blocked. |
| Baseline | Published 11D at `6d371985953f8e646541c11712de1f2b4dcad657`, 245 tests in 22 files. |
| Performance | Zero extra preparation on unchanged input, zero full rebuilds during cursor-only or selection-only observations, zero competing automatic reveals. Measure costs and report ranges without inventing latency gates. |
| Scope | Three stories, eleven requirements, fourteen scenarios and five criteria. No new dependency, storage field, rhythm algorithm, audio-pool change, editing capability or unrelated optimization. |

## Constitution Check

| Principles | Pre-research gate | Post-design review |
| --- | --- | --- |
| I–IV · Accuracy, integrity, source of truth and exact musical data | Pass. Extend derived display only. | Pass. Source beat and ID preserve identity and timing. Existing exact/optimal/bounded/partial classifications remain intact. |
| V–VII · Domain independence, unified playback and musical correctness | Pass. Keep domain and engine boundaries and reuse transport. | Pass. Layout metadata is renderer-owned. Shared pitch IDs, diagnostics and projection rules remain grounded in existing source events. |
| VIII–IX · Offline and audio | Pass. Local assets and accepted audio route. | Pass. No schema or engine change. Real audio and network-blocked production checks remain acceptance obligations. |
| X–XII · Quality, performance and UX | Pass. Retain the regression baseline and define direct evidence. | Pass. Keyboard/focus, revision races, browser counters, two viewport widths and independent audio evidence are covered in quickstart. |
| XIII–XIV · Spec Kit and governance | Pass. Approved Q1/Q2 and established stack. | Pass. Design stays in 11E and retains ADR-001–003, with ADR-004/005 and 11F left in their approved stages. |

Review baseline [11D design](../001-piano-grand-staff/plan.md), [rendering](../001-piano-grand-staff/contracts/notation-rendering.md), [playback](../001-piano-grand-staff/contracts/playback.md) and [verification](../001-piano-grand-staff/verification.md). Current planning gates concern design completeness. Runtime acceptance follows implementation.

## Project Structure

| Location | Responsibility |
| --- | --- |
| `src/core/notation/` | Existing score preparation, Piano projection and tablature fingering. Carry written fragments and canonical IDs through existing projections. |
| `src/engines/notation/scoreGeometry.ts` | Compatible layout envelope, owner/revision validation and canonical-beat lookup. Reuse the Piano map through the same boundary. |
| `src/engines/notation/NotationEngine.ts`, `TablatureEngine.ts` | Report layout and indexed pointer targets after formatting. Preserve existing drawing, string constraints and diagnostics. |
| `src/features/notation/StaffNotation/`, `src/features/notation/Tablature/` | Publish owned layouts, render isolated cursor and selection affordances, provide accessible target activation. |
| `src/pages/NotationPage/` | Retain a single preparation session. Coordinate Follow, explicit view activation, measure navigation and layout ownership. Keep pure reveal arbitration adjacent to the existing notation feature. |
| `src/stores/`, `src/features/piano-roll/` | Use existing Sequencer and selection actions. Preserve direct Piano Roll audition and note-selection resets. |
| `src/tests/` | Retain baseline assertions, add domain and integration cases, and pair them with browser/audio evidence. |

### Documentation

- [Research](research.md)
- [Data model](data-model.md)
- [Geometry and interaction contract](contracts/geometry-selection.md)
- [Playback and navigation contract](contracts/playback-navigation.md)
- [Validation quickstart and traceability](quickstart.md)

## Phase 0 · Research

Confirm installed VexFlow member geometry, existing renderer limitations, ownership and invalidation. Use dependency-local APIs and isolated probes. Record evidenced capability and acceptance risks in [research](research.md).

## Phase 1 · Design

1. Extend the renderer boundary for Standard and Tablature geometry and compatible Piano hit targets. Validate canonical intervals and ownership before publishing.
2. Layer cursor and selection independently of full rendering. Route notation selection through the existing source-note action with current-event and revision guards.
3. Keep Standard and Tablature projections passive in the MVP while Piano retains the sole 11D reveal owner. Transfer ownership atomically when introducing the US3 coordinator. Centralize reveal arbitration. Keep shared Follow, view activation and musical position independent. Treat explicit measure navigation as one Seek followed by a display reveal.
4. Apply test-first integration coverage within each story and run its passing checkpoint suite. Cover contracts and baseline regressions through [quickstart](quickstart.md). Technical gates and performance run independently of mandatory human listening. Close the feature only with all mandatory evidence.

Primary risks are source membership order, missing geometry around GhostNotes and omissions, conflicting reveal bounds, version collisions after remount, and accidental expensive subscriptions. Contracts define testable fallbacks. No architecture exception or product blocker was identified in planning.
