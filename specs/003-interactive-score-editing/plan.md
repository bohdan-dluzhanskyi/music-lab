# Implementation Plan: Interactive Score Editing

**Feature context** — `003-interactive-score-editing`\
**Working branch** — `main`\
**Date** — 2026-11-29\
**Spec** — [Approved specification](spec.md)

## Summary

Expose a shared transient note inspector and explicit insertion targets in Standard,
Tablature, Both and Piano. Convert one confirmed intent into one guarded canonical
composition mutation. Reuse the existing history, selection, preparation, playback
and preview owners. The plan leaves the approved specification and earlier contracts intact.

## Technical Context

| Area | Baseline and decision |
| --- | --- |
| Repository | HEAD, local main and fetched-tracking reference origin/main are at `1a30a850a88a038723c3cf866a16f06963a663ca`. Only the feature documents were untracked at entry. |
| Runtime | Existing desktop-oriented browser app, TypeScript, React, SCSS, Zustand, Vite, VexFlow and Tone.js. Vitest for existing and new automated coverage. Retain dependencies. |
| Data | Existing local persistence v1. Only canonical composition and selected track are persisted. Drafts, preview ownership and geometry stay transient. |
| Baseline validation | 271 passing tests in 31 files. Every passing identity from the 11E publication report appears. Requirements checklist is 16/16. |
| Scope | One event per transaction. No dragging, bulk edits, fingering overrides in saved data, arbitrary tuplets, project migration, exchange, analysis, experiments, new instruments, desktop packaging or unrelated optimization. |
| Workloads | Verify the independent 10-second counters and 8/64/256-bar workloads in [quickstart](quickstart.md). Existing preparation budgets remain. |

## Constitution Check

| Principle | Pre-design gate and post-design verification |
| --- | --- |
| I. Mathematical Accuracy | Document units, limits, reference, rounding rule and cents tolerance. Exercise domain boundaries and deterministic fixtures. |
| II. Scientific Integrity | Preserve original source inputs, record fixture and environment, and distinguish scheduling, signal measurements and owner judgment. Provenance storage remains under ADR-005. |
| III. Single Source of Truth | Use composition ownership and explicit IDs. Inspector, inspector preview and layout are derivations. Verify history, ties and coincident notes. |
| IV. Frequency and Time Preservation | Use Hz and quarter-note beats and apply explicit grid only to edited timing. Compare unchanged fields exactly and expose approximation. |
| V. Domain Independence | Pure musical rules in core. Stores enforce a canonical mutation boundary. Engines publish geometry or run audio. UI owns interaction and drafts. Verify imports remain acyclic. |
| VI. Unified Playback | Use the single Sequencer, existing lock and cursor isolation. Verify startup races, explicit resume and sustained Seek. |
| VII. Musical and Instrumental Correctness | Validate selected tuning and contextual fingering. Distinguish feedback from canonical pitch changes and preserve current rhythm classifications. |
| VIII. Offline First and Data Ownership | Keep existing versioned local schema. Exercise production reload with external requests blocked. Existing migration work remains stage 12. |
| IX. Audio Quality | Reuse preview resources and existing bounded playback voices. Test owned cancellation, exact scheduling and non-overlap on Play. |
| X. Quality and Testing | Preserve 271 tests and assertions. Cover new domain, integration, keyboard, browser and audio cases, plus final technical gates. |
| XI. Performance and Scalability | Isolate draft, selection and playback changes. Compare preparation and render counters on representative workloads. |
| XII. User Experience and Design | Use existing tokens, labelled inputs with units, visible focus, keyboard equivalence and explicit diagnostics. |
| XIII. Specification-Driven Development | Scope constrained to Q1–Q4 and FR-001–015. Trace every approved scenario and criterion before implementation. Record limitations separately. |
| XIV. Architecture and Technology Governance | Use existing modules and libraries. No dependency or schema exception requested. |

Pre-design gate passes. Phase 1 design re-check passes against the contracts
below, with implementation and acceptance evidence to be collected at later stages.

## Project Structure

### Documentation (this feature)

- [Research](research.md), [data model](data-model.md) and [validation guide](quickstart.md)
- [Editing transaction and history contract](contracts/edit-transaction.md)
- [Score interaction and audition contract](contracts/score-interaction.md)
- [Requirements-to-verification traceability](traceability.md)

### Source Code (repository root)

| Existing area | Reuse and planned responsibility |
| --- | --- |
| [Composition core](../../src/core/composition) and [music core](../../src/core/music) | Reuse note validation, extent, snapping and pitch conversion. Expose shared pure validation without allocating a new ID for updates. |
| [Composition store](../../src/stores/composition.store.ts) | Reuse history and persistence. Add synchronous guarded score edit entry using the same commit mechanics and selection owners. |
| [Notation page](../../src/pages/NotationPage) and [notation feature](../../src/features/notation) | Own a shared draft, inspector, keyboard/pointer entry, score history controls and accessible feedback. Reuse selection overlay concepts and shared reveal. |
| [Notation engines](../../src/engines/notation) | Reuse current source associations, layout ownership and time anchors. Provide a bounded, uniquely invertible insertion query. |
| [Audio store](../../src/stores/audio.store.ts), [edit gate](../../src/stores/compositionEditGate.ts) and [Sequencer store](../../src/stores/sequencer.store.ts) | Retain playback ownership. Provide inspector-owned cancellation in the existing preview path. |
| [Tests](../../src/tests) | Add domain, transaction, lifecycle, geometry and integration verification. Keep existing tests and assertions. |

## Phase 0 · Research

[Research](research.md) documents existing behavior and rejected alternatives.
The key implementation gaps are no-op history handling, safe inverse score-time
lookup and cancellation of an asynchronous preview request. No product conflict
was identified. The supported tuning is the existing 12-TET A4 = 440 Hz.

## Phase 1 · Design

Use the [data model](data-model.md) and contracts as implementation boundaries.
The [invalidation matrix](data-model.md#invalidation-matrix) defines which
actions replace derived work and which stay isolated. [Quickstart](quickstart.md)
and [traceability](traceability.md) define expected evidence. No tasks or source
changes are part of this planning output.
