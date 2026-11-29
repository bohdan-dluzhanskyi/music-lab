# 11F Validation Quickstart

Run after the implementation is available, using the existing lockfile.

```sh
npm run lint
npx --no-install tsc -b
npm run test:run
npm run build
npm run preview -- --host 127.0.0.1
git diff --check
```

Compare baseline test identities and retained assertions against published 11E
(271 tests in 31 files). Use the [matrix](traceability.md) for case coverage.
Log application revision, environment, viewport, fixture, commands and outcome.

| Suite | Procedure and expected evidence |
| --- | --- |
| D · Domain | Start with 447 Hz, onset 0.1375 beats, duration 0.3333333333333333 beats, velocity 0.63. Change timing and velocity separately and compare untouched values exactly. Verify +12 semitones → 894 Hz, absolute A4 → 440 Hz, and an intentional representable small Hz/time delta. Exercise min/max, malformed and non-finite input, end overflow, grid ties, snapped zero and off-grid preservation. |
| T · Transaction | Insert, delete and atomically update multiple fields of one event. Compare full snapshots, IDs and history counts. Test Cancel, equal input, stale/missing source, locked and unavailable history, Undo then new edit clearing Redo, and existing history cap. Verify Q4 across all six views, including an empty restored composition fixture. |
| G · Geometry and diagnostics | Use tied events crossing bars/systems, identical pitches with distinct IDs, overlapping voices, one chord member, rests, empty track/measure, off-grid and omitted events and a partial final measure. Exercise insertion hits and keyboard fallback at 850 and 1440 CSS px, with zoom, remount, both views, scrolling, clipping, invalid ownership, flat/gapped anchors and actual terminal limits. Compare target IDs and proposed quarter-beat values before Apply. |
| F · Fingering | Verify a valid requested string/fret, occupied string/stretch failures, a valid result beyond the displayed alternatives, and High G ukulele open string 4 versus 1. Verify 447 Hz equivalent fingering preserves exact Hz, plain pitch can remain canonically valid when unplayable in Tablature, and no persisted override. |
| L · Lifecycle and accessibility | Use keyboard-only and real pointer, labelled controls and visible focus. Open drafts, then modify source/track, restore via history, change tuning or layout, replace composition, or start playback. Include edit→Undo and rapid lock→unlock, stale Apply, cancellation, no-op, and fresh reopen. Compare zero unintended updates and stale publications. |
| A · Audio | Record Tone scheduling and Web Audio signal separately. Playback startup wins an asynchronous audition race, including any release tail. Selection and Apply stay silent. Compare explicit audition, safe cancellation, Piano Roll audition, Pause/Stop, resume with edited values, and sustained Seek duration/frequency and mix. Obtain separate owner listening evidence. |
| O · Offline | Use a separate Chrome profile, allow only local production origin and record attempted external requests. Edit and undo/redo across score views, play and reload. Compare canonical round-trip and existing v1 shape. Draft, audition and note selection do not persist. |
| P · Performance | Use 8, 64 and 256 bars, including exact and approximate material. Separately record 10-second draft typing, cursor-only playback and selection-only interaction. Count preparation starts/cancellations, full view renders, storage writes, new reveal/Seek and audio attacks. Expect zero full renders or preparations for those isolated changes and zero persistence writes for draft-only work. Measure one effective selected-track edit and rapid edit/undo as separate runs, including main-thread blocking and settled time. Record view width, score size and computer. Compare with published limits without introducing latency or heap targets. |

Exercise all supported notation actions individually and in Both. Include
visible propagation to Composer and Piano Roll, existing rhythm
classifications and one shared transport. Record any unverified scenario and
defer final acceptance until required human and technical evidence is collected.
