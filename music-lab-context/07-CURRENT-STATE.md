# Current State

Snapshot 2026-11-29. Stage 11F is accepted on main at feature commit
`d1fa33b150776461b11acb0a6f2eb88f80b6b39c`. The following documentation commit
contains this handover. The [manifest](MANIFEST.md) records local edits excluded
from the published snapshot.

| Evidence        | Last recorded result                                                                                                                                                                                                              |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Published 11D   | Complete and accepted, 45/45 tasks, 22/22 scenarios, 7/7 criteria and owner listening.                                                                                                                                            |
| Published 11E   | Complete and accepted, 27/27 tasks, 11/11 requirements, 14/14 scenarios, 5/5 criteria, 11/11 owner checks, 271 tests in 31 files.                                                                                                 |
| Accepted 11F | 31/31 tasks, including owner listening and final acceptance. |
| 11F scope       | 15/15 requirements, 23/23 scenarios and 6/6 criteria passed technically. The spec covers single-event insertion, update, deletion, pitch and timing, diagnostics, history, shared transport and offline preservation.             |
| Automated       | 287 Vitest tests in 41 files, zero failures or skips. All 271 baseline tests and previous assertions retained. ESLint, TypeScript, production build and whitespace checks passed.                                                 |
| Browser         | Chrome 158.0.8127.38, 850 and 1440 CSS px, pointer and keyboard, four score modes, Q4 across six views, stale drafts, offline reload. 11E Follow and normalized Seek regression passed on 11F.                                    |
| Audio | Scheduling and windowed Web Audio RMS evidence remain separate from the owner’s manual 8/8 PASS on 2026-11-29, with no remarks. |
| Offline         | Local production allowlist and blocked external probe. Zero external app requests, byte-equal canonical payload after reload and transient selection cleared.                                                                     |
| Performance     | 8/64/256 bars. Isolated 10-second draft, selection and cursor windows had zero extra preparations or full drawing replacements. 256-bar edit observed a 97 ms main-thread task in this workload. See verification for conditions. |
| Configuration   | No dependency or schema change. Known Vite chunk warning and favicon 404.                                                                                                                                                         |

The final cycle reran lint, TypeScript, Vitest, the build and whitespace
checks. The production asset hashes matched the previous technical evidence.
Browser, signal and performance measurements are reused. See the
[11F verification](../specs/003-interactive-score-editing/verification.md).

## First task for Stage 12

Draft a manual specification for versioned local projects and supported
file exchange. Define what round trips preserve, how invalid or unsupported
inputs are reported, and the compatibility, migration and recovery policy.
Cover ADR-004 tempo consent and coordinate provenance with ADR-005 and
Stage 14. The exact formats and versioned envelope still require approval.
Read these files before drafting:

- [Composition store](../src/stores/composition.store.ts) and [project store](../src/stores/project.store.ts).
- [Composition types](../src/core/types/composition.types.ts), [music types](../src/core/types/music.types.ts), and [composition validation](../src/core/composition/composition.ts).
- [Mathematics transfer](../src/pages/MathematicsPage/MathematicsPage.tsx), [Composer](../src/pages/ComposerPage/ComposerPage.tsx), and [Sequencer](../src/engines/audio/Sequencer.ts).
- [Roadmap](../docs/roadmap.md) and [technical debt](../docs/technical-debt.md).
