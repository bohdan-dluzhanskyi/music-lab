# 11E verification

## Foundation checkpoint T001–T007

Branch `002-notation-tablature-sync` was created from the published 11D
baseline `6d371985953f8e646541c11712de1f2b4dcad657`. The index was empty and the
nine existing feature documents were preserved. The requirements checklist
passed 16/16 and no implementation hooks were configured.

| Gate | T001 accepted baseline | Foundation |
| --- | --- | --- |
| ESLint | PASS | PASS |
| TypeScript | PASS | PASS |
| Vitest | 245 passed, 22 files | 255 passed, 25 files, zero failing or pending |
| Production build | PASS | PASS |
| Git diff whitespace | PASS | PASS |

Vite reported its existing large-chunk warning. Baseline JS and CSS were
2,070.68 kB and 34.06 kB. Foundation JS and CSS were 2,071.06 kB and 34.06 kB.

### Test-first and lifecycle evidence

- T002 defines deterministic source-note IDs, exact and approximate timing,
  chords and unisons, a cross-system tie, unplayable and partial fixtures, sparse
  owned geometry, two viewport inputs, a counter duration and distinct-pitch
  playback inputs for the later G/S/D/N/P/A runs.
- T003/T004 RED had seven expected failures against the missing ownership,
  sparse mapping and member association contracts. Four existing cursor tests
  passed in the same run. The first post-code run showed that the tie fixture
  needed an explicit narrow Piano layout to force the system break. The final
  fixture checks both Standard and Piano.
- T005 covers equal revisions from different mounts, outdated owner and input,
  independent timing/hit validity, missing intervals and terminal anchors,
  keyed terminal lookup and monotone source-time interpolation. Layout metadata
  remains in SVG-local units and retains viewBox and rendered dimensions.
  Application transform use and the new cursors belong to subsequent checkpoints.
- T006 binds canonical source IDs to the actual constructor order of staff keys
  and tab positions. Tests cover chord membership, equal pitches, overlapping
  voices, ties on both sides of a system boundary, and incomplete or mismatched
  tablature membership. Rest and GhostNote behavior and canonical input stay intact.
- T007 covers the existing preparation key, default cooperative 2,048 work-unit
  slice, unchanged 256/32,768/2,000,000 search limits, stale work cancellation,
  separate owner identity and valid local geometry. The existing one-result
  preparation tests also pass. Foundation does not add tests that require the
  later cursor, selection or navigation integrations.

### Focused browser smoke

The actual Chrome development smoke used an isolated profile against the
Foundation code. Standard, Tablature, Both and Piano rendered. It checked
split and zoom, cross-system Standard/Piano ties, range and cents, partial
rhythm diagnostics, rapid view/track changes and canonical persistence. A
debugger probe on the actual loaded Vite module found one preparation for a
new track in Both and no extra preparation on presentation changes. The first
probe import omitted Vite's resource URL variant and missed the breakpoint.
The repeat attached to the loaded resource and passed. The existing favicon
404 remained the sole console error in the smoke. The log and screenshots are
outside Git at `/tmp/music-lab-11e-foundation-smoke.log` and
`/tmp/music-lab-11e-foundation-*.png`.

The accepted Piano cursor assertions are intact and pass. No changes were made
to preparation code or budgets, composition schema or persistence, libraries,
audio engine, Sequencer, or edit protection. Full browser, audio and offline
11E acceptance remains pending. T008–T027 remain open.

### Baseline inventory

The inventory matches passing Vitest test names by suite and verifies every
original test source line is retained in order. The full test names, original
assertion locations and source hashes are in
`/tmp/music-lab-11e-baseline-inventory.json`. Baseline and Foundation Vitest
reports are `/tmp/music-lab-11e-baseline-tests.json` and
`/tmp/music-lab-11e-foundation-tests.json`. The RED log is
`/tmp/music-lab-11e-foundation-red.log`.

| Baseline suite | Tests |
| --- | ---: |
| `src/tests/audio.test.ts` | 11 |
| `src/tests/composition.test.ts` | 21 |
| `src/tests/compositionEditGate.test.ts` | 1 |
| `src/tests/compositionEditProtection.test.ts` | 6 |
| `src/tests/core.test.ts` | 21 |
| `src/tests/generators.test.ts` | 26 |
| `src/tests/geometry.test.ts` | 14 |
| `src/tests/mathematicsTransfer.test.ts` | 4 |
| `src/tests/notation.test.ts` | 21 |
| `src/tests/notationEngine.test.ts` | 20 |
| `src/tests/notationPlacement.test.ts` | 9 |
| `src/tests/notationRhythm.test.ts` | 3 |
| `src/tests/pianoNotationRendering.test.ts` | 5 |
| `src/tests/pianoStaffProjection.test.ts` | 7 |
| `src/tests/scoreCursor.test.ts` | 4 |
| `src/tests/scoreFollow.test.ts` | 3 |
| `src/tests/scoreNotationCompatibility.test.ts` | 3 |
| `src/tests/scorePreparationSession.test.ts` | 3 |
| `src/tests/sequencer.integration.test.ts` | 6 |
| `src/tests/setup.test.ts` | 2 |
| `src/tests/tablature.test.ts` | 22 |
| `src/tests/theory.test.ts` | 33 |

## Playback MVP checkpoint T008–T011

Completed on branch `002-notation-tablature-sync` at the unchanged published 11D
base `6d371985953f8e646541c11712de1f2b4dcad657`. The accepted Foundation
changes were preserved. No application source changes were needed to resume
verification. T012–T027 remain open.

| Gate | Foundation | Playback MVP |
| --- | --- | --- |
| ESLint, TypeScript, production build and Git whitespace | PASS | PASS |
| Vitest | 255 passed, 25 files | 259 passed, 27 files, zero failed or skipped |

All 255 prior passing test identities were matched against the final report.
Four new cases cover formatted Standard and Tablature timing, per-view
ownership, sparse coverage, monotonicity and shared transport/lifecycle. The
test-first run yielded two failing geometry cases because the Tablature timing
entry point was absent. The playback suite could not load because passive
projection was absent. The RED log is
`/tmp/music-lab-11e-mvp-red.log`; machine-readable suite reports are
`/tmp/music-lab-11e-mvp-before.json` and `/tmp/music-lab-11e-mvp-after.json`.

### Chrome and Web Audio

A separate Chrome profile ran the local development build at widths 850 and
1050 CSS px. A readable CDP script was executed after browser launch approval.
Standard, Tablature and Both consumed shared source time across all six
transport operations. Exact and approximated onsets, rest/empty measures,
tablature ghost timing and a 33.5-beat partial terminal measure were exercised.
At the end the Sequencer published the actual boundary before Loop returned
to beat zero. In an injected missing-geometry interval the cursor was hidden
and recovered on valid coverage. Delayed layout, rapid mode/track changes and
successive seeks did not publish the obsolete target. Existing Piano Follow
scrolled on an explicit score seek and Stop reset its cursor. Piano remained
the only automatic reveal owner.

| Browser observation | Result |
| --- | --- |
| 10-second Both cursor-only window | 600 paired observations at identical source beats across systems 0 and 1 |
| Full score renders during the window | 0 |
| Shared preparation calls during the window | 0 |
| Automatic scroll calls from passive views | 0 |
| Audio graph starts through view and displayed-track changes | 1 initial start, 0 unintended restarts |
| Shared preparation after mode, clef, tuning, fret stretch, split, zoom and viewport changes | No extra preparations |
| Preparation invalidation | One request per track, effective length, meter or selected-note collection replacement; zero for BPM and mix with unchanged preparation input |

Live Tone scheduling showed the unmuted 110 Hz track and no attack for the
muted 222 Hz track. The separate actual Web Audio recording decoded to
11.94 s at 44.1 kHz. In the sampled 2–9 s window the minimum RMS across
100 ms windows was 0.0144. This is recorded signal evidence alongside the
single-start and track-mix observations. It is not owner listening or full
11E offline acceptance. The persisted canonical payload matched the fixture
before and after interaction. The only browser console errors were known
favicon 404 requests. Vite reported the existing large-chunk warning.
Production output was 2,078.66 kB JS (977.49 kB gzip) and 34.27 kB CSS
(5.48 kB gzip).

Evidence remains outside the repository at
`/tmp/music-lab-11e-mvp-browser.mjs`, `/tmp/music-lab-11e-mvp-browser.json`,
`/tmp/music-lab-11e-mvp-both.png` and `/tmp/music-lab-11e-mvp-audio.webm`.

## Source Event Selection checkpoint (T012–T017)

T012–T017 passed the selection checkpoint. T018–T027 remain open.

### Automated verification

| Gate | Result |
| --- | --- |
| Test-first RED | Two new suites failed to load because the selection target module was absent. No cases executed in that run. |
| Vitest GREEN | 264 tests passed in 29 files, with zero failures or skips. All 259 Playback MVP test identities were preserved. |
| ESLint, TypeScript, production build and Git whitespace | PASS |

The new Vitest cases cover indexed member IDs and overlaps, source continuity
across tied fragments, keyboard activation keys, open/confirm association and
identity checks, mixed whole-fragment fallback, track and deletion resets,
and preservation of composition, history and transport on selection. The RED
log is `/tmp/music-lab-11e-selection-red.log`. The GREEN report is
`/tmp/music-lab-11e-selection-tests.json`.

### Chrome verification

A separate Chrome profile exercised the local development build at viewport
widths of 850 and 1020 CSS px. Real pointer input selected a notehead, opened
the chooser at overlapping equal-pitch heads, and selected a fret after
horizontal scrolling. Tab moved visible focus without changing selection.
Enter activated the focused note. Chord members stayed individually selectable,
and a source tied across systems highlighted all represented fragments.

Single and grouped Tablature diagnostics selected canonical IDs without
publishing fret hits for missing positions. Unit coverage distinguished a missing
position from an assigned member hidden by whole-fragment fallback. An omitted
source had an unavailable indication and no hit. An offscreen source retained
its selection without automatically scrolling.

The same selection reflected in Standard, Tablature, Both, Piano and Piano Roll.
Piano pointer targeting remained aligned after zoom and a viewport resize.
Piano Roll mounted without an audition request and a direct click issued one
request to its existing audio action. Track switching and source deletion
cleared selection. Mode, tuning, fret stretch and track changes dismissed the
old chooser. Pending drawing exposed no old targets and rejected obsolete
activation before the new publication. Unit checks rejected equal revisions
from different owners and changes in preparation or candidate membership.

| Separate 10-second selection-only window in Both | Observed |
| --- | --- |
| Selection actions | 74 |
| Full score renders | 0 |
| Additional preparations | 0 |
| Tone attacks | 0 |
| Seek commands | 0 |
| Automatic scroll commands | 0 |
| Canonical composition and persisted payload | Unchanged, including byte equality of the stored payload |

The Playback MVP regression also passed on this code. It observed 601 paired
cursor updates across two systems in 10 seconds with zero full renders, extra
preparations or passive scroll commands. View and displayed-track changes
did not restart the audio session. Existing Piano Follow passed.

The existing favicon 404 and Vite large-chunk warning were the only observed
browser or build warnings. Production output was 2,085.49 kB JS (979.53 kB
gzip) and 35.24 kB CSS (5.66 kB gzip).

Browser artifacts are outside the repository at
`/tmp/music-lab-11e-selection-browser.mjs`,
`/tmp/music-lab-11e-selection-browser.json`,
`/tmp/music-lab-11e-selection-chooser.png` and
`/tmp/music-lab-11e-selection-regression-browser.json`.

## Shared Navigation & Follow checkpoint (T018–T022)

T018–T022 passed the navigation checkpoint. T023–T027 remain open.

| Gate | Result |
| --- | --- |
| Test-first RED | Both new suites failed to import the absent coordinator. No cases executed in the RED run. |
| Vitest GREEN | 271 passed in 31 files, with zero failures or skips. All 264 prior passing test identities remained present. |
| ESLint, TypeScript, production build and Git whitespace | PASS |

The unit tests cover intersecting vertical reveal ranges, independent horizontal
destinations, priority and fallback, range clamping, transport and Follow
transitions, superseding intents and actual exact-end normalization with the
existing Sequencer store. The RED log is
`/tmp/music-lab-11e-navigation-red.log`. The full Vitest report is
`/tmp/music-lab-11e-navigation-tests.json`.

### Chrome verification

Chrome 158.0.8127.38 ran the local development build with an isolated profile
and reduced motion. At 850 and 1440 CSS px, conflicting targets used the
chosen priority. Changing priority alone issued zero Seek, scroll, render or
preparation calls. Each explicit measure request issued exactly one Seek.
Repeating a request for the already-visible target did not scroll. Manual
wheel input in either view suspended shared Follow. Resume restored it, a
measure Seek still revealed with Follow off, and Stop returned to the beginning
while suspended. Pause preserved the viewport. A taller 1440 px-wide viewport
showed both targets and the repeat reveal stayed in place. With the Standard
target missing, the valid Tablature target was revealed. Piano navigation
and its 105% zoom remained usable. Scroll commands in the two width runs
used instant motion.

| Width (CSS px) | Seek commands | Coordinator decisions | Scroll commands | Full renders | Preparations | Audio starts |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 850 | 4 | 8 | 7 | 0 | 0 | 0 |
| 1440 | 4 | 8 | 3 | 0 | 0 | 0 |

A decision can leave the viewport unchanged or issue one scroll per affected
container. The totals include Follow and Stop actions as well as explicit
measure requests.

### Normalized Seek and regressions

With active Loop and both layouts pending, requesting beat 64 produced one
Seek at each of two independent trials. Both published navigation revisions
had resulting beat zero. Each trial made one reveal decision and one scroll
to the beginning after publication. The cursors showed 0 in the held-clock
trial and 0.75 in the advanced-clock trial. Each Seek produced its single
expected audio restart. Layout remount produced two renders and zero shared
preparations per trial. Two rapid Seek commands to 56 and 8 during delayed
publication and resize caused two Seek calls total and revealed beat 8.
Natural Loop also published beat zero.

| Observation | Result |
| --- | --- |
| 10-second cursor-only run with Follow enabled | 590 paired updates across four systems, 3 decisions and 5 scroll commands |
| Competing commands or redundant scrolls in that window | 0 |
| Additional preparations, full renders, Seek or audio restarts in that window | 0 each |
| Separate 10-second selection-only run | 74 selections, zero full renders, preparations, automatic scrolls, audio attacks or Seek |
| Playback MVP regression | PASS, 600 paired samples across two systems with Follow off, continued audio through mode/track changes, Piano navigation and Loop |
| Canonical composition and persisted payload | Canonical equality and byte-equal persisted payload in navigation run |

The known favicon 404 and Vite chunk-size warning remain. Production output
was 2,089.80 kB JS (980.92 kB gzip) and 34.82 kB CSS (5.60 kB gzip).
Owner listening and offline acceptance remain pending for their planned
acceptance phase.

Browser scripts and evidence remain outside the repository at
`/tmp/music-lab-11e-navigation-browser.mjs`,
`/tmp/music-lab-11e-navigation-browser.json`,
`/tmp/music-lab-11e-nav-selection-browser.json` and
`/tmp/music-lab-11e-nav-playback-browser.json`.

## Final acceptance run (T023–T027)

Stage 11E received FINAL GO from the project owner on 2026-11-29.
All 27 tasks, 11 requirements, 14 acceptance scenarios and five success
criteria passed. T025 combines offline production, audio scheduling,
measured audio and the separate owner listening results below.

### Regression and technical gates

ESLint, TypeScript, Vitest, production build, and Git whitespace checks
passed. Vitest reported 271 passed in 31 files, with zero failures or skips.
Suite and test identity comparison found all 271 prior passing tests,
including the original 245 in 22 files. A source comparison against the 11D
baseline found every original test source line and assertion retained in
order. The unchanged code audit covered dependencies, schema, persistence,
score preparation, audio and edit protection. The regression includes exact
source fields, the four preparation classifications, unchanged
256/32,768/2,000,000 search budgets and 2,048-unit slices, diagnostics, fingering,
cross-system ties, session ownership and stale-work cancellation.

The final build produced 2,090.34 kB JS (981.06 kB gzip) and 34.85 kB CSS
(5.62 kB gzip). Vite's large-chunk warning and the favicon 404 are known.
There were no new warnings. The intentionally blocked network probe is
identified separately in the production trace.

During the final Chrome run an injected layout gap showed that FR-007
availability was only announced if both views were missing. The final change
labels the unavailable representation when the other can reveal the measure,
retains the common message when neither can, and reserves status space so
announcements do not shift the drawing. At both widths the focused regression
checked Standard missing with a valid Tablature fallback and both layouts
missing. Each case issued one Seek.

### Acceptance scenarios

Real Chrome 158.0.8127.38 ran G, S/D and N at 850 and 1440 CSS px with fresh
profiles and reduced motion. Evidence includes keyboard activation with
visible focus, pointer overlap and fret ink, horizontal clipping, resize,
Piano zoom and remount. The production check used the same Chrome build with
cache disabled, external page requests blocked and service workers bypassed.

| Scenario | Requirements | Result | Final evidence |
| --- | --- | --- | --- |
| US1.1 | FR-001, FR-002 | PASS | G checked transport routes and shared source beats in Standard, Tablature and Both. Both widths recorded paired playback updates. |
| US1.2 | FR-002, FR-010 | PASS | G used exact and off-grid onsets, rests, empty bars and a 33.5-beat terminal anchor, including Loop after the actual end. |
| US1.3 | FR-001, FR-003 | PASS | G counted one initial session through view/track switching. A measured a continuous signal and an unchanged mix in the switch window. Owner listening checks 2 and 3 confirmed continuity. |
| US1.4 | FR-009 | PASS | G/N exercised rapid Seek and Loop with delayed and obsolete layouts. Current cursors resumed without stale publication. |
| US2.1 | FR-004, FR-005 | PASS | S resolved chord members, equal-pitch overlap and chooser candidates by exact ID. Tab focus and selected state were distinct. |
| US2.2 | FR-004, FR-005 | PASS | S checked every visible tied fragment across systems and kept independent source IDs. |
| US2.3 | FR-005 | PASS | S/D kept selection across Standard, Tablature, Both, Piano and Piano Roll. Missing and offscreen selections retained source identity. |
| US2.4 | FR-006, FR-010 | PASS | D selected one or several diagnostic candidates by pointer and keyboard. No unavailable fret glyph was present. Whole-fragment fallback also has targeted unit coverage. |
| US2.5 | FR-005, FR-009, FR-010 | PASS | D rejected stale menus after remount, tuning, fingering and group membership changes, and verified resets on track/deletion. A selected during playback without resetting transport or changing the stored composition. Initialization and edit protection also have automated regression coverage. |
| US3.1 | FR-002, FR-007, FR-008 | PASS | N used one Seek per command at both widths. Both cursors moved on canonical beat. One missing view was named, and the valid target remained available. |
| US3.2 | FR-008 | PASS | N used instant motion with reduced motion. Repeating a reveal for the visible target issued no scroll. Programmatic movement preserved Follow. |
| US3.3 | FR-008 | PASS | N checked Standard default, explicit priority, a tall joint viewport and a single usable target. Activation alone changed no transport or rendering counters. |
| US3.4 | FR-007, FR-008, FR-009 | PASS | N covered wheel suspension from each view, explicit resume, Follow off, resize during pending Seek and M3. |
| US3.5 | FR-001, FR-008 | PASS | N observed the same viewport at Pause and a reveal at the beginning after Stop during suspended Follow. |

### Functional and success-criterion coverage

| Requirement | Result | Evidence |
| --- | --- | --- |
| FR-001 | PASS | US1.1, US3.5 and measured continuity passed. US1.3 passed with owner listening and the measured signal. |
| FR-002 | PASS | G and N showed paired shared position, covered terminal time and no fabricated cursor in a missing interval. |
| FR-003 | PASS | Shared preparation invalidation checks and independent P windows passed. |
| FR-004 | PASS | Source-ID hit tests, browser keyboard focus, chord and overlap chooser checks. |
| FR-005 | PASS | S/D and production playback selection preserved the transient source selection and emitted no implicit transport command. |
| FR-006 | PASS | Single and grouped diagnostics, exact candidate IDs, absent glyph and canonical equality. |
| FR-007 | PASS | Explicit Seek, Loop normalization and gap-status regression at both widths. |
| FR-008 | PASS | Shared Follow, fallback, priority, Pause/Stop and coordination counters. |
| FR-009 | PASS | Hiding on pending or obsolete ownership, including stale choices, layout remount and superseding Seek. |
| FR-010 | PASS | Canonical data equality, all four classifications, existing gates, mix ownership and offline production. |
| FR-011 | PASS | Retained baseline, expanded regression, real Chrome, measured audio and offline production passed. The owner also passed all eleven listening checks. |

| Criterion | Result | Evidence |
| --- | --- | --- |
| SC-001 | PASS | G paired positions and zero unintended session restarts in the switch window. A measured continuity. Owner listening checks 2 and 3 confirmed continuity. |
| SC-002 | PASS | S/D source IDs, native keyboard, no fabricated frets and no unintended edits or transport actions. |
| SC-003 | PASS | N exact Seek counts, both priorities and visibility cases, reduced motion, suspension, resume, Pause and Stop. No competing or redundant scroll in the observation. |
| SC-004 | PASS | Zero score rebuilds and shared preparation in both independent 10-second observations. Presentation-only invalidation reused shared preparation. |
| SC-005 | PASS | Canonical and persisted equality, diagnostics, edit protection, offline production reload and all 245 baseline tests. |

H1 was exercised with passive cursors and one coordinator, including one
decision across multiple scroll containers. H2 was covered by the retained
foundation tests and later transport, selection and navigation suites. H3 was
exercised by completing P and the technical gates while listening remained
open during technical verification. M1 was checked with real transformed hit regions after scroll, resize and
zoom. M2 rejected obsolete diagnostic membership, owner, tuning, fingering,
track, mode, layout and deletion targets. M3 ran with held and advanced clocks
at both widths. Each of the four runs issued one Seek and one reveal to the
beginning. The cursors displayed 0 or 0.75 according to the live clock.

### Production audio and offline evidence

- Scheduling evidence. Chrome intercepted exact Web Audio parameter values
  of 110 Hz and 440 Hz from Tone playback. The two runs logged 5 writes at
  110 Hz and 30/29 at 440 Hz. Parameter writes are not attack counts. In G,
  instrumented Tone attacks included the held 110 Hz track and excluded the
  muted 222 Hz track. Audited mode and displayed-track switches did not start
  a new Sequencer session.
- Measured signal. A downstream analyser sampled 8,192 frames at 44.1 kHz
  roughly every 70 ms. The minimum RMS across view/track switch windows was
  0.02142 on both widths. Pause and Stop reached zero in the measured windows.
  Resume, Seek and Loop produced signal. Spectral peaks confirmed the expected
  mute and solo routing. G also recorded about 11.76 and 11.94 seconds of
  Web Audio and measured minimum 100 ms RMS about 0.01445 and 0.01447 over its
  sampled 2–9 second windows. These windowed measurements cannot exclude
  shorter glitches or replace listening.
- Offline production. The HTTP allowlist contained only
  `http://127.0.0.1:4174`. The initial request and bundled JS/CSS returned 200.
  The app attempted zero external HTTP(S) requests. A deliberate request to
  `https://music-lab-offline-test.invalid/sentinel` failed with
  `ERR_BLOCKED_BY_CLIENT`. Fresh-profile boot, playback, session switching,
  selection, grouped diagnostics, measure navigation with Follow off, and
  reload were exercised with the block active. The fixture payload remained
  byte-identical after the interaction/reload check. Reload cleared the
  transient note selection.
### Owner listening evidence

The project owner manually listened to the production fixture and reported
the following results on 2026-11-29. Owner remarks: None.

| Check | Listening action | Owner result |
| --- | --- | --- |
| 1 | Start playback in Notation Both | PASS |
| 2 | Switch Standard, Tablature and Both during playback | PASS |
| 3 | Switch the displayed track during playback | PASS |
| 4 | Pause and resume | PASS |
| 5 | Seek to measure 3 | PASS |
| 6 | Select a note during playback without an extra attack or jump | PASS |
| 7 | Stop | PASS |
| 8 | Mute Lead 440 Hz | PASS |
| 9 | Solo Lead 440 Hz | PASS |
| 10 | Loop from measure 6 | PASS |
| 11 | Reload and play in the isolated profile | PASS |

The owner report confirms perceived behavior for the listening fixture.
Frequency values and windowed signal evidence come from the separate
instrumented runs above.

### Performance evidence

| 10-second observation | Cursor updates | Selections | Full renders | Extra preparations | Seek | Reveal decisions | Scroll commands | Unexpected audio starts or attacks |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Both with Follow, 850 CSS px | 601 paired, four systems | 0 | 0 | 0 | 0 | 3 | 3 | 0. One expected 330 Hz Tone attack. |
| Both, selection only, 850 CSS px | Stopped | 73 | 0 | 0 | 0 | 0 | 0 | 0 |
| Both, selection only, 1440 CSS px | Stopped | 74 | 0 | 0 | 0 | 0 | 0 | 0 |

A separate Follow-off playback run had 600/598 paired updates at 850/1440
CSS px and zero full renders or preparations. With Follow enabled, there
were zero repeated or competing commands in the measured window. The
coordinator can legitimately issue one command per affected scroll container
in a decision. The 850 px navigation scenario issued four Seeks, eight
decisions and seven scroll commands. The 1440 px scenario issued four Seeks,
eight decisions and three scroll commands. Neither caused extra score
preparation, full rendering or audio starts. The measurements are counts in
isolated Chrome development runs, with reduced motion and instrumented
renderer/Tone calls. They set no latency, heap or throughput thresholds.

### Evidence artifacts

- Vitest and baseline comparison used `/tmp/music-lab-11e-final-tests.json`.
- Playback and selection at each width are in
  `/tmp/music-lab-11e-final-playback-browser.json-850`,
  `/tmp/music-lab-11e-final-playback-browser.json-1440`,
  `/tmp/music-lab-11e-final-selection-browser.json-850` and
  `/tmp/music-lab-11e-final-selection-browser.json-1440`.
- Navigation and the focused FR-007 regression are in
  `/tmp/music-lab-11e-final-navigation-browser.json` and
  `/tmp/music-lab-11e-final-gap-status.json`.
- Production network and instrumented audio logs are in
  `/tmp/music-lab-11e-final-production-850.json` and
  `/tmp/music-lab-11e-final-production-1440.json`.
