# 11E validation quickstart

## Prerequisites and gates

Begin with the existing repository dependencies and the approved 11D baseline of
245 tests in 22 files. Keep its tests and assertions intact. Run the existing gates
after implementation.

```sh
npm run lint
npx tsc -b
npm run test:run
npm run build
npm run preview -- --host 127.0.0.1
git diff --check
```

Use a disposable desktop Chrome profile and record browser version, viewport,
zoom, motion setting, build and fixture. Use widths 850 and 1440 CSS pixels and
record actual system wrapping. Repeat a reveal in a viewport where both targets
fit and where they do not. Allow only the local preview origin, disable external
cache, and record attempted external requests. Start actual audio via Play.
Record listening observations separately from tone scheduling and measured signal.

## Fixtures and runs

| Code | Fixture and procedure | Evidence to retain |
| --- | --- | --- |
| G | Existing 11D saved multitrack fixture plus known source beats covering exact and approximated onsets, empty bars, rests, final partial measure and a missing layout interval. Run all six transport controls in Standard, Tablature and Both. Switch mode and track during playback, then race Seek, Loop and geometry replacement. | Beat and layout identity samples, monotone segments and terminal assertions, session continuity, gap fallback and zero stale publications. |
| S | One chord with distinct heads, overlapping voices, same-pitch simultaneous and repeated notes with different IDs, plus ties within and across systems. Select each via pointer and keyboard. Compare Standard, Tablature, Both, Piano and Piano Roll. At both widths verify expected source IDs after zoom, vertical and horizontal scrolling, resizing and remount. | Expected/actual source IDs per action, linked fragment IDs, focus versus selection screenshots, and direct versus passive Piano Roll audition observations. |
| D | Single and grouped unplayable diagnostics, ghosted fragments with a hidden playable member, an omitted note and a valid selected note outside the viewport. Try stale diagnostic and glyph targets at chooser opening and again before confirmation after remount, track/mode/layout changes, tuning/fingering changes and diagnostic membership changes. Remove the selected note and an unrelated note with editing allowed. Reload the saved project. | Diagnostic candidate IDs, absent glyph and canonical equality, no fabricated frets, no implicit audio or Seek, reset and transient persistence assertions. |
| N | Both at required widths with layouts providing joint, conflicting, single and missing targets. Activate each view explicitly, test Standard fallback, repeat with shared Follow off, suspended and resumed. Exercise keyboard, wheel, touch or scrollbar inputs, programmatic scroll, reduced motion, Pause, Stop and Loop. Issue a measure seek before geometry becomes available, then supersede one request. During active playback with Loop enabled and geometry pending, request the actual end and assert beat-zero reveal on late publication and exactly one Seek. With the source clock held at normalization, both cursors show zero. In a separate run advance the source clock before publication and verify both cursors show the latest beat. | Seek count, source beat, target visibility, chosen priority, scroll counts and no stale or competing commands. |
| P | Count shared preparation and full score renders across mode, track, clef and layout, zoom and tuning changes using the invalidation matrix. Run 10 seconds of cursor-only playback with at least one system change and 10 seconds of selection-only actions on unchanged geometry. | Zero extra preparation for unchanged input, zero full score rebuilds in either observation, per-view overlay samples and initial/relayout notes. Keep the accepted 11D workload invariants. |
| A | Listen to a distinctive multitrack mix while changing view and displayed track. Pause/resume and seek into a sustained note. Run the Steps G/S/N from local production in the isolated profile with external networking blocked, including reload. Compare stored payload before and after. | Audible continuity and absence of restart, active session and input pitch records, no implicit audition through Notation, exact canonical equality and offline request log. |

## Traceability

Scenario IDs are story and ordinal as shown in [the specification](spec.md).
Each scenario requires the observable result in its Given/When/Then text.

| Scenario | Requirements | Validation and evidence |
| --- | --- | --- |
| US1.1 | FR-001, FR-002 | G live transport in all view modes and paired canonical beat trace |
| US1.2 | FR-002, FR-010 | G exact, approximate, rest, empty and terminal positions |
| US1.3 | FR-001, FR-003 | G and A audible continuity plus session identity across view/track changes |
| US1.4 | FR-009 | G stale geometry, rapid Seek and Loop |
| US2.1 | FR-004, FR-005 | S indexed chord and coincident selection via pointer and keyboard |
| US2.2 | FR-004, FR-005 | S fragment-to-source identity and independent repeat |
| US2.3 | FR-005 | S and D cross-view reflection and absent glyph behavior |
| US2.4 | FR-006, FR-010 | D diagnostic selection and original diagnostics remain |
| US2.5 | FR-005, FR-009, FR-010 | D deletion/track reset, stale targets and locked phase |
| US3.1 | FR-002, FR-007, FR-008 | N one canonical Seek and coordinated reveal with different wraps |
| US3.2 | FR-008 | N no duplicate movement and reduced motion |
| US3.3 | FR-008 | N active priority, Standard fallback and joint/single visibility |
| US3.4 | FR-007, FR-008, FR-009 | N shared suspension/resume and pending explicit reveal |
| US3.5 | FR-001, FR-008 | N Pause position and viewport, Stop reveal |
| Cross-cutting gates | FR-003, FR-009, FR-010, FR-011 | P, A and automated regressions for reuse, rebuild counts, source preservation, real browser/audio and local production |

| Criterion | Required evidence |
| --- | --- |
| SC-001 | G and A, all six commands, canonical per-view positions, no obsolete jumps or audible restarts |
| SC-002 | S and D, exact ID matches, separate focus/selection, resets, no fabricated positions or unintended actions |
| SC-003 | N at both widths, one Seek, zero competing or redundant scroll and no position changes due to scrolling |
| SC-004 | P preparation counters, both 10-second observations with zero full rebuilds |
| SC-005 | A offline and stored-payload comparisons, D diagnostics, edit protection and 245 retained baseline tests |

Record PASS, FAIL or PENDING per scenario and criterion. Log scheduling traces, measured signal and human listening separately. T025 remains open without mandatory audio or offline evidence. Run the performance and technical gates independently while listening is pending. Final acceptance requires all mandatory evidence. Use PENDING for unavailable
human listening or missing browser evidence. Unit checks alone cannot close either gate.
