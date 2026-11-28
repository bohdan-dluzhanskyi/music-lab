# 11E research and design decisions

## One preparation, separate layouts

**Decision** — Reuse the preparation session owned by NotationPage. Share rhythmic input and results across mounted representations; produce separate view-local layouts.

**Rationale** — [PreparationSession](../../src/features/notation/scorePreparationSession.ts) already keys by track ID, note collection, effective composition length and meter. [NotationEngine](../../src/engines/notation/NotationEngine.ts) currently publishes geometry only for Piano. [TablatureEngine](../../src/engines/notation/TablatureEngine.ts) consumes shared prepared events, then applies tuning/fingering and formats its own measures. A GhostNote preserves timing when a rest or incomplete fragment cannot draw fret positions. Its measure projection currently retains index and voices; join to the prepared measure by index to recover source intervals and cutoff. The accepted [Piano projection](../../src/core/notation/pianoStaffProjection.ts) retains source IDs after staff assignment.

**Alternatives** — Clone one layout across views, which would misalign differing systems. Prepare per view, which duplicates work and risks differing classifications. Retain current responsive behavior: Piano observes width, while Standard and Tablature currently use fixed layout rules. Recompute viewport clipping for those fixed layouts on resize without requiring reformat.

## Rendered member capabilities

**Decision** — Attach an explicit keyed source-member association to each rendered note. After layout use public `StaveNote.getHeadInk()` and `TabNote.getFretInk()` to build view-local hit regions.

**Rationale** — Installed VexFlow 5.11.0 provides both routines. An isolated Chrome probe with Standard keys in the order E4, C4, C4 and a separate overlapping voice preserved indexed head geometry despite different SVG emission order. The duplicate C4 ink overlapped in part. Tablature positions supplied out of string order retained indexed fret geometry, but shared a single group with flat fret children. The probe lives outside Git at `/tmp/music-lab-11e-vexflow-probe.html`. This establishes library capability and collision risk. Application acceptance remains for implementation.

**Alternatives** — Wiring individual SVG IDs directly would depend on renderer structure that differs between staff and tab. A pitch/time heuristic would conflate distinct equal notes. On overlap provide an explicit source chooser, not a nearest-pitch guess. Target the actual ID from the prepared membership list. For a ghosted fragment, distinguish events with a truly missing position from other members whose glyph was suppressed by the whole-fragment fallback. The accepted renderer behavior stays unchanged.

## Browser coordinate probe

**Decision** — Use current mounted root transforms for pointer hit testing and
coordinated reveals. Store source-member ink in local SVG user units and keep
owner identity independent of the numeric revision.

**Evidence** — The isolated Chrome probe loaded installed VexFlow 5.11.0 and
used its measured notehead and fret ink, explicit pointer events on target
rectangles, browser hit testing and a synthetic pointer event. The initial
viewBox `0 0 500 300` hit `lead-e` at scale 1. With viewBox `-30 -20 460 280`,
scale about 2.036, and vertical/horizontal scroll offsets 330/100 CSS px, the
fret hit resolved to `tab-string-five`. After resize the scale was about 1.783,
with offsets 275/75, and the same source ID was returned. A same-geometry
remount with a new owner preserved the valid ID and rejected a pointer event
from the old owner. A clipped fret target was no longer hit at horizontal
offset 410. Forward and inverse transforms agreed for the tested points.

**Limits** — This tests browser and installed-library capability in isolation.
It does not establish application integration, chooser behavior or combined
scroll arbitration. Keep the probe and its output in `/tmp` and test actual
layout, keyboard input and scroll coordination during 11E acceptance.

## Timing and invalidation

**Decision** — Extend the [11D geometry contract](../../src/engines/notation/scoreGeometry.ts) with owned coverage and per-view targets. Keep canonical time, timed tickables and selection ink separate.

**Rationale** — The present cursor builder validates an entire snapshot and relies on contiguous measure indexing in places. A sparse 11E layout needs keyed measure membership and covered intervals so invalid geometry does not interpolate across an omitted gap. Build anchors from the prepared onset groups and each view's formatted tickables, including ghosts where their time geometry is valid. Keep accepted Piano monotonicity and terminal semantics.

**Alternatives** — Hiding every overlay after one local failure loses supported portions. Approximate screen offsets would mix voice and view coordinates. Reject only invalid local coverage and its targets when the current snapshot identity itself remains valid. Build indexes at publication instead of walking the score per frame.

| Invalidation cause | Shared preparation | Projection | Layout and targets | Overlay / reveal |
| --- | --- | --- | --- | --- |
| Selected notes, meter or effective length changes | Replace and cancel obsolete work | Recompute visible views | Replace for new input | Ignore old identity, remap latest beat and selection |
| Other canonical change with equal preparation input, such as BPM or mix | Reuse | Reuse | Reuse | Honor existing transport and selection behavior |
| Selected track changes | Replace and cancel | Recompute | Replace | Preserve playback, honor existing note-selection reset |
| Mode changes | Reuse | Reuse valid mounted projection or construct newly shown view | Invalidate unmounted owners and publish current layouts | Reproject at shared position, discard stale reveal |
| Clef or score zoom change | Reuse | Reuse rhythmic membership | Refresh affected view | Reproject latest beat and selection |
| Piano split change | Reuse | Refresh Piano staff assignment | Refresh Piano | Retain shared note and beat |
| Tuning or fingering change | Reuse | Refresh Tablature | Refresh Tablature | Keep source selection, recompute availability |
| Resize | Reuse | Reuse unless a projection input changed | Refresh only when formatting depends on width. Recheck clipping in all cases | Revalidate reveal bounds |
| Note selection, keyboard focus or transport tick | Reuse | Reuse | Reuse | Update relevant overlays only |
| Follow or active-view change | Reuse | Reuse | Reuse | Explicit resume may reveal. Activation only sets priority |

## Reveal arbitration and session isolation

**Decision** — Extract the directly useful 11D follow rules from the [Piano cursor component](../../src/features/notation/StaffNotation/PlaybackCursor.tsx), separating cursor projection from one NotationPage reveal owner.

**Rationale** — Current cursor component consumes navigation revisions and scrolls the shared workspace. Mounting two copies would let them compete. Use shared vertical visibility intervals with independent horizontal clipping, nearest legal joint destination, then priority/fallback per [the contract](contracts/playback-navigation.md). The [Sequencer store](../../src/stores/sequencer.store.ts) may normalize an active exact-end Seek with Loop enabled to beat zero. Reveal from the resulting state, never raw written coordinates. Natural terminal publication remains distinct from Stop/Loop.

**Alternatives** — Per-pane Follow state contradicts Q2. Always following Standard prevents explicit Tablature priority. Derive canonical measure starts from existing meter and effective length helpers even when geometry is pending. Queue only a reveal, never a second Seek.

## Selection and acceptance evidence

**Decision** — Keep the composition store as the single owner of source selection. Add only view-local display metadata and navigation state. Plan unit, integration and direct browser/audio evidence.

**Rationale** — Existing track selection and accepted editing operations can clear `selectedNoteId`, including permitted deletion of a different note. Browser persistence includes composition and selected track. The Piano Roll's [direct note interaction](../../src/features/piano-roll/PianoRoll.tsx) can audition while unlocked. Passive synchronization must not call that action. Keep existing persistence behavior and all 245 baseline tests and assertions.

**Alternatives** — An additional store could diverge from canonical selection. A unit-only gate cannot validate actual pointer geometry, keyboard focus, audible continuity or autonomous production. Use the [quickstart](quickstart.md) to distinguish those evidence types. Measure full-render and preparation counts without increasing the 11D budgets.
