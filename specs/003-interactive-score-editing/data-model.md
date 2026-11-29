# 11F Data Model

| Entity | Ownership and fields | Lifecycle |
| --- | --- | --- |
| Composition / Track / NoteEvent / Pitch | Existing persisted v1 model. Track and source IDs, exact Hz, onset and duration in quarter-note beats, velocity, derived fractional MIDI/name/octave/cents. Existing selected-track preference is persisted. | A successful command replaces only affected canonical fields. Preserve unrelated references. Keep existing extent floor and derive actual extent from event ends. |
| History | Existing in-memory before/after composition snapshots with bounded Undo. | One effective Apply pushes one snapshot and clears Redo. Undo/Redo restore a snapshot and reset selection per Q4. |
| Note selection | Existing transient source ID, scoped to selected track. | Insert selects new ID, update keeps target selected, delete clears it. Undo/Redo clear note selection and select first track, or none. Reload clears note selection. |
| Edit draft | Page-scoped transient owner. Kind, selected track, optional source ID and original snapshot, authoritative fields, raw inputs, explicit touched fields, pitch intent, optional grid, relevant tuning and source/layout association. | Idle → valid or invalid draft → applied, cancelled or stale. Stale requires a fresh opening. Input never writes composition or history. |
| Effective command | Transient validated insert, update or delete. Expected composition and target, intended canonical values and explicit fields. | Applies synchronously once or returns no-op, locked, stale or validation failure without state mutation. |
| Geometry publication | Derived score data. View, owner, revision, track, preparation request, source associations, measures, playable intervals, time anchors, live transform and clipping. | Publication checked before hit and visual Apply. Layout retirement hides stale targets. |
| Inspector preview | Transient audio request identity, source/draft context and authorized preview frequency. | Starts on explicit action while unlocked. Ends on request replacement, cancellation, invalidation, owner exit or composition takeover. |
| Fingering preview | Derived source ID, tuning, feasible pair and context. | Presentation only. May be cleared when source, tuning or layout changes. No persistence or history. |

## Invalidation matrix

| Trigger | Shared preparation | Projection / layout | Draft, persistence and history |
| --- | --- | --- | --- |
| Draft input, cancel or audition | Reuse | Reuse | Local only, zero persistence and history |
| Selection or cursor only | Reuse | Reuse, overlay only | Selection can invalidate a draft. Preserve existing persistence policy, without additional draft writes |
| Successful canonical edit | Invalidate when selected-note input or effective extent changes | Refresh affected mounted representations through current publication | Atomic update and one history entry |
| Rejected or no-op edit | Reuse | Reuse | Diagnostics only, zero persistence and history |
| Successful Undo/Redo | Recompute only if current preparation input changes, cancel obsolete work | Publish against restored snapshot | Invalidate old draft on canonical restoration, apply Q4 |
| Unavailable Undo/Redo | Reuse | Reuse | Zero state or history changes |
| Tuning or derived fingering choice | Reuse | Tablature only as needed | Relevant tuning change invalidates affected draft. No canonical write |
| Mode | Reuse where input is unchanged | Mount/unmount affected projections and retire old owners | Visual draft cannot commit from an obsolete view |
| Zoom, resize, scroll or layout refresh | Reuse | Only affected layout as needed. Refresh live transforms and clipping | Reject stale visual target at Apply |
| Playback lock begins | Reuse | Cursors remain passive | Invalidate edit draft and terminate inspector preview |
