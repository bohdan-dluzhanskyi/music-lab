# Score interaction and audition contract

## Shared inspector

Open from an explicit note selection or insertion action. Use one inspector
with a visible operation label, units, original and proposed values, accessible
errors, and explicit Apply and Cancel. Retain direct Piano Roll selection and
audition behavior. Move focus to the inspector when opening, return it to the
current originating control or nearest stable score action when closing, and
do not focus an obsolete glyph. Prevent route-level shortcuts from hijacking
ordinary field editing. Keyboard paths cover all approved actions and explicit
score history controls.

A selected fragment supplies only the original event ID. Use the existing
source chooser for overlaps and diagnostics, with no guess by pitch, onset
or painted order. A tie always targets its full source event. Use original
values for exact, approximate, partial or omitted events; missing source
access exposes a diagnosis. Describe a clipped pitch without adapting it.

## Insertion targeting

- Pointer insertion is an explicit action in Standard, Tablature or Piano,
  including its originating view in Both. Distinguish placement from selection
  on existing ink. Validate current owner, track, preparation, layout revision,
  connected SVG and a live invertible screen transform and clipping.
- Resolve unique current measure/staff coverage, then transform and invert
  the piecewise written-x and source-to-written maps over playable coverage.
  Piano uses the current snapshot paired with its view identity. Its two
  staves share a measure time. When boundary candidates map to the same
  canonical beat, deduplicate. A plateau is valid only if clipping to
  playable coverage leaves one source-time preimage.
- Accept measured rests and empty measures with valid coverage. At the true
  end use validated terminal geometry and reject visual padding. Reject
  ambiguous candidates, missing intervals, unsupported regions and
  extrapolation. Never infer pitch or fingering from time placement. Show
  the proposed exact beat in the inspector and apply the optional grid only
  when explicitly requested. Capturing an insertion point never inserts a note.
- Provide keyboard measure-start or exact-beat insertion independently of
  pointer ambiguity. An empty selected track can start at beat zero. With
  no track, explain how to enable insertion. Explicit valid time may extend
  the existing effective extent. At Apply, check captured ownership and target
  association again. Scrolling alone does not reinterpret a captured beat.

## Playback and audition

Only explicit Audition schedules a short preview for a valid current note or
draft frequency. Reuse the preview audio service and master-volume policy.
A request owner and generation cover scheduling, async initialization and
active owned output. Replacing or cancelling a request, leaving the editor
or invalidating the draft cancels that preview alone. Recheck lock and owner
after async initialization and immediately before any attack. At composition
startup invalidate pending requests and silence inspector-owned output before
the first composition attack, including any preview release tail.

Audition is unavailable during playback initialization and Play. Selection,
Apply and history actions do not add audio or transport commands. Verify
Pause and Stop allow fresh drafts and Play/Resume schedules current data under
the accepted [11D playback contract](../../001-piano-grand-staff/contracts/playback.md),
including one fresh attack for a sustained note reached by Seek.
