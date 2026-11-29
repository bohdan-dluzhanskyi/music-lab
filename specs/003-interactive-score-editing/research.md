# 11F Research

## Canonical mutation and exact values

**Decision** — Use one synchronous compare-and-commit score mutation in the
existing composition store. Share pure validation with the existing domain
operations. Compare unchanged fields by exact numeric equality after semantic
zero normalization. Use an explicit expected composition snapshot and source ID.

**Rationale** — [Current operations](../../src/stores/composition.store.ts) already
check the edit gate, hold 100 Undo snapshots and clear Redo on a new commit.
Current track updates can commit unchanged data or missing note IDs. Current
insertion selects an allocated ID after the track operation. The feature needs
one verified store publication for composition, history and selection. The [note
constructor](../../src/core/composition/composition.ts) allocates an ID and builds
derived pitch, so separate shared pure checks and allocate only on accepted insertion.
Existing extent is the maximum of the saved floor and event ends.

**Alternatives** — Per-field updates can create partial edits and multiple steps.
An independent store or history duplicates the canonical owner. Epsilon-based
no-op detection loses intentional small edits.

## Pitch and tablature

**Decision** — Reuse [frequency](../../src/core/music/frequency.ts) and
[pitch](../../src/core/music/notes.ts) functions. Keep exact Hz, relative
transposition, absolute note and Tablature pair assignment distinct. Treat
equivalent fingering as a transient display choice.

**Rationale** — The pitch conversion uses A4 = 440 Hz and fractional MIDI.
The existing fret lookup rounds MIDI for representation, and tuning arrays are
ordered by string position, including reentrant tunings. A 447 Hz note can have an A4-derived fingering, while explicit
A4 assignment yields 440 Hz. The [solver](../../src/core/notation/chordFingering.ts)
and [group preparation](../../src/core/notation/tablature.ts) govern held strings
and stretch. Showing at most ten alternatives is a presentation limit. Validate a
requested placement using the existing constraints, with the target ID/pair fixed
for that feasibility check. Report unavailable placement if no permitted solution
exists. A valid canonical pitch can still be entered through the other pitch
operations when no fret arrangement is possible.

**Alternatives** — Looking up the requested pair only in displayed alternatives
can incorrectly reject available positions. Saving a manual string and fret
would require a schema or preference contract beyond the approved feature.

## Score geometry and draft isolation

**Decision** — Reuse [11E ownership and coordinates](../002-notation-tablature-sync/contracts/geometry-selection.md)
and current source/written anchors. Invert only uniquely mapped bounded intervals
in the actual selected view. Offer a keyboard exact-beat entry path independently
of visual hit resolution.

**Rationale** — [Score geometry](../../src/engines/notation/scoreGeometry.ts)
contains two monotonic maps with possibly flat intervals, covered measures and
special end handling. Cursor clamping can map several input beats to a displayed
position. Insertion requires a unique preimage, verified from the two anchor
stages, including terminal coverage. VexFlow produces laid-out ink, while the
adapter owns the time mapping. The accepted 11E coordinate probe and real Chrome
checks established live SVG transforms and clipping behavior. New reverse mapping
and ambiguity fixtures are required before use. No new library probe was needed
to choose this boundary.

**Alternatives** — Reversing the cursor function, inferring from glyph positions
or extrapolating from a visual rest can choose the wrong time. Editing the
renderer-owned note or ghost severs source identity.

## Audition, synchronization and limits

**Decision** — Give each inspector audition a short-lived cancellable owner in
the existing preview service. Keep drafts out of the persisted store and reuse
current preparation and layout invalidation.

**Rationale** — The [audio engine](../../src/engines/audio/AudioEngine.ts) awaits
initialization and supports generation-based global cancellation. The [Sequencer
store](../../src/stores/sequencer.store.ts) acquires the edit lock synchronously
and stops previews on Play. Preview initiation can race with async initialization. The installed Tone
release operation runs the voice envelope and can leave a release tail. Inspector
ownership must support silencing its own output at playback takeover.
Cancel by owner and check authorization again before scheduling. Global stopping
is appropriate for composition takeover. Inspector cancellation must avoid
stopping unrelated previews. [ADR-002](../../docs/decisions/adr-002-playback-editing-policy.md)
and [ADR-003](../../docs/decisions/adr-003-seek-behaviour.md) remain in force.

**Alternatives** — A second playback engine would duplicate resource and transport
ownership. A persisted-store draft risks persistence writes on transient updates
even with partialization.

**Known limits** — [TD-007](../../docs/technical-debt.md) remains relevant to
clipped Piano Roll frequencies. Preserve frequency and provide a navigable
source path or range diagnostic. TD-009 records 222.2 ms observed main-thread
blocking at 256 bars, 16.4 MB post-GC growth in its observed workload without a
proven leak, and a provisional 32-voice limit. TD-010 tracks the existing Vite
chunk warning and favicon 404. Malformed-project migration (TD-006), generation
provenance and transfer tempo remain in their approved later stages.
