# Score edit transaction and history contract

## Intent and result

Insertion carries selected track, opening context and complete validated event
values, with no ID until commit. Update carries the source ID, original context
and explicitly edited fields. Deletion carries only an identified current event
and context. All use one mutation boundary. Synchronous results distinguish
applied, unchanged, invalid, locked and stale, with the applicable field or
reason. No async work occurs between final validation and publication.

Reject invalid or missing source data without mutation. Check the current edit
gate, track, source identity, expected snapshot and transient context epoch.
Advance the context epoch on relevant selection, canonical, tuning, geometry
and lock transitions. An edit and Undo can restore the same object reference,
and a rapid lock/unlock can happen before a render, so reference comparisons
and render-time checks alone are insufficient. Capture current context on
opening and reject stale Apply without automatic rebase.

## Exact values and pitch modes

- Parse complete nonblank numeric inputs without truncation. Reject non-finite
  values or non-finite onset plus duration. Hz is 20–20,000 inclusive, onset
  nonnegative, duration strictly positive and velocity 0–1 inclusive.
- Existing mathematical snapping uses nearest multiples of a positive finite
  quarter-beat interval from zero with ties upward. Grid is explicit and only
  applies to newly entered or explicitly edited onset or duration. Show exact
  proposed source values and reject a snapped zero duration. Reject negative
  raw timing before snapping. Unedited fields retain original numbers.
- Exact Hz stores the parsed finite value as entered. Relative transposition
  computes original Hz × 2^(semitones/12). Verify preservation of deviation
  against the corresponding reference transposed by the same interval using
  0.000001 cent as the test tolerance. For fractional offsets, derived cents
  relative to the nearest named note can differ from deviation relative to the
  corresponding transposed reference. Explain the displayed reference.
- Absolute note assignment explicitly uses existing A4 = 440 Hz, 12-TET,
  with note and octave made explicit. Tablature pair assignment uses
  `tuning.strings[tuning.strings.length - string] + fret` for MIDI. String
  1 is the first numbered string in the UI convention and fret zero is open.
  Validate integer indices, selected instrument limits and contextual
  availability. Preview resulting frequency and signed cents change, including
  removal of the original offset. An equivalent fingering interaction preserves
  the exact existing Hz even when its displayed pitch is rounded.
- Derive pitch metadata from accepted new Hz. Preserve original pitch metadata
  on non-pitch edits. Exact equality, with equivalent signed zero treated as
  zero for an edited onset or velocity, determines no-op. Tolerance never
  suppresses an intentional distinct edit.

## Commit and history

One effective Apply publishes composition, history and transient selection as
one action. Preserve untouched fields and siblings. Allocate a fresh ID only
for insertion. Update retains the same track, ID and selection. Delete removes
only the identified event and clears its selection. Use the existing 100-entry
Undo limit and clear Redo only after an effective new commit. On Cancel, rejected
operations and equal results, leave both history directions and stored state intact.

Existing Undo and Redo restore full canonical snapshots. Successful history
actions clear the selected note, select the first restored track or none, and
invalidate the previous draft. Unavailable or locked actions leave all state
intact. All score views, Composer and Piano Roll use the same history boundary.
Restore the original ID after undoing deletion or redoing insertion. No history
operation restores transient note selection, starts audition, sends Seek or
starts an automatic reveal. An interrupted old scroll is distinct from a new
reveal. Existing transport clamps on the next explicit command if required by
a changed extent.
