# 11F Implementation Verification

## Analysis and baseline

Spec Kit consistency analysis covered the spec, plan, two contracts, model,
research, quickstart, checklist, tasks and implementation/verification mapping.
All 15 requirements, 23 scenarios and 6 criteria map to valid task IDs. No
material product conflict or Constitution exception was identified. The gates
remain separate for shape, baseline, technical verification and owner listening.
The published start point was `1a30a850a88a038723c3cf866a16f06963a663ca`.

The 11E baseline was 271 passing tests in 31 files. The final full run passed
287 in 41 files with no failures or skips. Every baseline passing test identity
is present and the tracked test files and assertions were left intact.
ESLint, TypeScript, production build and Git whitespace checks passed.
Production output was 2,106.73 kB JS (985.71 kB gzip) and 35.29 kB CSS
(5.67 kB gzip). The known Vite chunk warning and favicon 404 remain.
Vitest has no browser local storage for some store tests. The persistence
round-trip is covered in Chrome.

Foundation, reverse geometry, contextual fingering and preview ownership had
RED runs against missing behavior before the associated contracts were added.
For integration suites written after wiring, their RED was replayed against
an extracted copy of the published baseline. The replay was not chronological
TDD. Both the replay and the final GREEN were executed.

## Technical acceptance

This matrix reports technical evidence. Owner listening and final closure are
separate gates.

| Requirement | Result | Verification                                                                       |
| ----------- | ------ | ---------------------------------------------------------------------------------- |
| FR-001      | PASS   | Shared inspector, all four score modes, keyboard and pointer entry on both widths  |
| FR-002      | PASS   | Insertion/Cancel, empty track, fresh ID and single-source deletion                 |
| FR-003      | PASS   | Domain and browser exact field comparisons and atomic update                       |
| FR-004      | PASS   | Explicit coincident and tied IDs, existing chooser regression and stale-hit checks |
| FR-005      | PASS   | Exact source values, diagnosable unavailable events and retained notation tests    |
| FR-006      | PASS   | Grid midpoint, snapped zero, exact off-grid edit and untouched timing              |
| FR-007      | PASS   | One transaction, no-op and rejected behavior, redo invalidation and exact restore  |
| FR-008      | PASS   | Edit gate, fresh reopen, revised source playback and sustained Seek                |
| FR-009      | PASS   | Q4 in six views, one preparation on edit and 11E Follow regression                 |
| FR-010      | PASS   | Network-blocked production, exact round-trip and cleared selection                 |
| FR-011      | PASS   | Baseline comparison and independent technical gates                                |
| FR-012      | PASS   | 447 Hz, relative octave, 440 Hz absolute and tiny intentional difference           |
| FR-013      | PASS   | Contextual constraint tests and browser equivalent/absolute pair actions           |
| FR-014      | PASS   | Explicit audition, scoped cancel, late request replacement and playback takeover   |
| FR-015      | PASS   | State, selection and lock ABA, geometry owner retirement and mutation boundary     |

| Scenario | Result | Verification                                                                        |
| -------- | ------ | ----------------------------------------------------------------------------------- |
| US1.1    | PASS   | 447 Hz event changed without changing unintended values                             |
| US1.2    | PASS   | Exact 447.000001 Hz and consistent metadata                                         |
| US1.3    | PASS   | Fresh ID on insertion and one selected ID on deletion                               |
| US1.4    | PASS   | Coincident member and cross-bar tie addressed by source ID                          |
| US1.5    | PASS   | Empty track starts at zero, a visual draft and Cancel write nothing                 |
| US1.6    | PASS   | Exact timing edits, grid tests and untouched off-grid fields                        |
| US1.7    | PASS   | Relative, absolute, explicit fret and equivalent fingering                          |
| US2.1    | PASS   | Explicit ID targeting, chooser regression and keyboard controls                     |
| US2.2    | PASS   | Approximated, omitted and unplayable source paths and exact values                  |
| US2.3    | PASS   | Invalid, cancelled, locked and stale commands preserve state                        |
| US2.4    | PASS   | Exact snapshot comparison under existing Undo and Redo                              |
| US2.5    | PASS   | Atomic multiple fields, one history entry and no-op preservation                    |
| US2.6    | PASS   | Store/gate transitions, explicit cancellation and geometry retirement               |
| US2.7    | PASS   | Browser insertion undo and exact Redo                                               |
| US2.8    | PASS   | Browser deletion undo restores the same ID and exact values                         |
| US2.9    | PASS   | Automated multi-property exact restoration                                          |
| US2.10   | PASS   | Browser selection reset in all six views and existing reveal contract               |
| US2.11   | PASS   | Unavailable history keeps the same state                                            |
| US3.1    | PASS   | Gate tests and Play race with draft invalidation                                    |
| US3.2    | PASS   | Browser edited held note, Seek reattack, Pause and resume                           |
| US3.3    | PASS   | Shared views, retained tests, unchanged cursor and Follow behavior                  |
| US3.4    | PASS   | Network-blocked reload with byte-equal stored state and no transient note selection |
| US3.5    | PASS   | Explicit measured preview and cancellation plus owned request unit checks           |

| Criterion | Technical result | Verification                                                           |
| --------- | ---------------- | ---------------------------------------------------------------------- |
| SC-001    | PASS             | View/action suites with source-field comparison                        |
| SC-002    | PASS             | Exact values and stable note/track IDs                                 |
| SC-003    | PASS             | No musical or history mutation in rejection fixtures                   |
| SC-004    | PASS             | Native Enter/Space and text input, history and precise restore tests   |
| SC-005    | PASS             | Transport and scroll regression plus local reload                      |
| SC-006    | PASS             | 271 retained baseline cases and browser/offline technical verification |

## R1–R5 and browser evidence

- R1. Guarded Apply rejects stale composition, selection and draft ownership.
  Synchronous observation prevents restored snapshot or lock cycling from
  reviving a draft. Chrome reproduced a track-selection ABA and playback
  invalidation.
- R2. Automated cases cover shared boundaries, ambiguous and clipped flat
  intervals, no coverage, and final end versus visual padding. Chrome used a
  real pointer and live coordinates in Standard, Tablature, Both and Piano at
  850 and 1440 CSS px. A Piano zoom retires the captured visual target.
- R3. Controlled Tone startup checks drained pending requests for cancellation,
  replacement and permission change. Owner-scoped disposal does not release
  the ordinary preview path. Chrome verified explicit sound, near-zero sampled
  signal after Cancel, playback invalidation and reattack after Seek.
- R4. Reentrant numbering, held string, stretch and a feasible pair omitted
  from the ten displayed alternatives passed. The browser equivalent pair
  retained 447 Hz. Explicit string/fret assignment applied 440 Hz.
- R5. The 447 Hz fixture retained its source on non-pitch edits. Relative
  octave cases reached 894 and 223.5 Hz. Explicit absolute A4 reached 440 Hz.
  447.000001 Hz and a tiny timing difference committed. Midpoint, snapped zero,
  non-finite end and exact history cases passed.

Chrome 158.0.8127.38 used separate profiles, 850/1440 CSS px and reduced motion.
Native Enter, Space and text input covered selection, insert, update, delete,
Cancel and history at both widths. The accepted 11E browser Follow and M3
regression was rerun on the 11F code and passed. Numeric score and timeline
guards prevent a far-future valid source onset from constructing an unbounded
navigation or editing grid. These are display limits and preserve source time.

## Audio and offline

**Scheduling.** Tone/Web Audio parameter writes included 447 Hz for the fixture,
440 Hz and the 110 Hz original held note. After editing the held note and seeking
inside its span, the probe observed another 447 Hz write. The scheduling test
also retains the source ID and edited timing/velocity.

**Measured signal.** The Web Audio analyser sampled 2,048 frame windows
approximately every 30 ms. Peak sampled RMS was 0.11577 in both production
runs. Post-cancellation samples were below 0.000001. The probe and unit
ownership cases support the intended takeover behavior. Windowed samples do
not establish sample-accurate silence throughout every transition.

**Offline production.** Only the loopback preview was allowed and the browser
cache was disabled. The deliberately external sentinel was blocked, with zero
application requests to external origins. Both widths reloaded the same local
composition payload and cleared transient note selection.

**Human listening.** The owner passed all eight checks on 2026-11-29. See the separate owner report below.

## Performance

10-second windows in isolated, instrumented Chrome development profiles on
850 CSS px. The fixture keeps a small set of exact and approximate events and
varies the measure count, so the results are not a dense-score benchmark.
Development profiles ran concurrently. The edit observation includes
driver polling and is not an isolated application latency measurement.

| Measures | Draft changes | Selection actions | Cursor attribute changes | One edit observed settling | Long task observed |
| -------- | ------------: | ----------------: | -----------------------: | -------------------------: | ------------------ |
| 8        |            96 |                93 |                     1200 |                     145 ms | None reported      |
| 64       |            95 |                93 |                     1202 |                     174 ms | None reported      |
| 256      |            94 |                88 |                     1214 |                     328 ms | 97 ms              |

Each independent window showed zero shared preparations, full drawing
replacements, Seek, explicit scroll calls and session starts. Draft-only and
cursor-only windows had zero composition storage writes. Selection-only
retained the existing persistence middleware behavior of one write per action,
with transient selection excluded from saved state. Draft and selection
windows registered no attacks. The cursor fixture registered five scheduled
attacks and no additional session start. Each measured effective edit started
one shared preparation. These measurements introduce no new performance
threshold. A separate same-turn Apply → Undo returned the exact starting
payload at 8/64/256 measures with zero preparations and no reported long tasks.
Driver-observed completion was 7.7/8.6/16.0 ms respectively. Existing long-score SVG cost, audio-pool limits and chunk warning
remain tracked separately.

## Evidence paths and closure

- Vitest and RED logs: `/tmp/music-lab-11f-tests.json`,
  `/tmp/music-lab-11f-foundation-red.log`, `/tmp/music-lab-11f-score-red.log`,
  `/tmp/music-lab-11f-audio-red.log` and
  `/tmp/music-lab-11f-integration-baseline-red.log`.
- Chrome: `/tmp/music-lab-11f-browser-850-8.json`,
  `/tmp/music-lab-11f-browser-1440-8.json`,
  `/tmp/music-lab-11f-placement-850.json`, `/tmp/music-lab-11f-placement-1440.json`,
  `/tmp/music-lab-11f-keyboard-850.json` and `/tmp/music-lab-11f-keyboard-1440.json`.
- Performance: `/tmp/music-lab-11f-performance-8.json`,
  `/tmp/music-lab-11f-performance-64.json` and `/tmp/music-lab-11f-performance-256.json`.
  Apply → Undo logs are `/tmp/music-lab-11f-rapid-8.json`,
  `/tmp/music-lab-11f-rapid-64.json` and `/tmp/music-lab-11f-rapid-256.json`.
- T030 and T031 closed on 2026-11-29.

## Owner Acceptance — T030

**Date:** 2026-11-29
**Evidence source:** Project owner's manual acceptance report.
**Method:** Subjective listening and manual interaction with the application.

| ID | Acceptance check | Result |
| --- | --- | --- |
| 01 | Note selection and editor interaction | PASS |
| 02 | Audition and Cancel | PASS |
| 03 | Frequency modification | PASS |
| 04 | Transition from audition to composition playback | PASS |
| 05 | Seek and sustained note playback | PASS |
| 06 | Pause, Play and Stop | PASS |
| 07 | Undo and restored playback | PASS |
| 08 | Offline playback after reload | PASS |

**Result:** 8/8 checks passed.

**Owner observations:** No remarks or detected defects.

T030 owner acceptance is complete.

These subjective observations supplement the previously recorded automated and instrumental verification. They do not constitute new spectral measurements, latency measurements or automated test execution.

## Final acceptance — T031

On 2026-11-29 the final cycle passed ESLint, TypeScript, Vitest (287 tests
in 41 files), the production build and Git whitespace checks. The production
entry was 2,106.73 kB JS (985.71 kB gzip) and 35.29 kB CSS (5.67 kB gzip).
The existing Vite chunk warning and previously observed favicon 404 remain.
The browser, scheduling, signal, offline and workload evidence above was
retained from technical acceptance. The production asset hashes matched
the technically verified build.

The matrix and [traceability](traceability.md) cover 31/31 tasks, 15/15
functional requirements, 23/23 acceptance scenarios and 6/6 success criteria.
The owner's 8/8 checks supplement FR-008 (edit and playback transition),
FR-011 (closure evidence), FR-014 (Audition and Cancel), US3.2 and US3.5
(preview, playback and Seek), SC-005 (audio behavior) and SC-006 (full
verification). Owner listening is subjective evidence.
