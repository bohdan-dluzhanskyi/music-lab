# Renderer geometry and selection contract

## Time geometry

- Extend the 11D snapshot boundary for Standard and Tablature. Keep Piano's accepted mapping and coordinate transform. Each formatter supplies its own system and measure bounds, staff region, playable intervals and viewport transform.
- Establish musical anchors from the shared prepared score and horizontal anchors from formatted tickables. A simultaneous source onset maps to one written tick per measure. Preserve grouped onsets. Keep endpoints and ordered compatible anchors, reject contradictory optional endpoints, and use the existing monotone interpolation where valid.
- Interpolate source beat to written tick and then to local X. Rests and GhostNotes can supply time anchors but have no selection targets. An empty measure with usable bounds uses its interval endpoints. Validate ordered finite anchors and unique measure/system ownership. Do not guess missing bounds. Suppress the affected cursor on invalid geometry.
- Preserve canonical extent and the actual terminal playback anchor through the final padded measure. Keep pre-Stop/Loop terminal semantics, and do not extend playback or let the cursor drift into visual padding. Within a stable system forward audio time gives a nondecreasing cursor. Seek, Stop, Loop and system boundaries may reposition it.
- Compare current owner, track, preparation and revision before accepting geometry or applying an interaction or reveal. Do not use equal numeric revisions as proof of ownership across mounts.

## Coordinate spaces and refresh

- Store ink, temporal anchors and system bounds in the drawing SVG's local user units. Retain the current root viewBox, rendered dimensions and viewport mapping. ViewBox origin, scaling and alignment can all affect that mapping.
- Use the current mounted SVG-to-client transform, including CSS sizing and viewBox normalization. Transform local corners to CSS client pixels for viewport bounds. For pointer coordinates in client pixels use the inverse of that same current transform. Validate owner, revision and an invertible transform before using either direction.
- Browser client coordinates already include ancestor scroll displacement. Intersect transformed bounds with each local clipping viewport and the usable workspace viewport before treating a target as visible or hit. Local horizontal overflow and the shared vertical viewport remain separate. Translate client-coordinate deltas into scroll-container destinations from their current offsets. Clamp each destination to its legal range, from zero to scroll extent minus client extent.
- Zoom or reformat replaces drawing geometry and invalidates derived targets. Resize without reformat refreshes transform and clipping. Scroll refreshes origin and clipping without score preparation or a full render. Read the current mapping after mounting/formatting and refresh it before hit testing or reveal after resize, zoom or scroll. Remount invalidates the previous owner even at the same revision. Missing, disconnected or non-invertible geometry cannot produce a hit or reveal.

## Source member targets

- Build renderer-side associations from canonical source ID to the ordered member passed for drawing. Record fragment and voice identifiers. Associate the member's measured ink with that ID after formatting. Do not infer identity from pitch, fret, glyph text or paint order.
- Independent visible members get distinct pointer targets and keyboard-operable controls. Coincident or shared hit regions offer an explicit chooser with one option per source ID. Stable ordering uses source onset, voice/member order and source ID as final tie-break. Supply discernible labels with musical context and a distinguishing ordinal for otherwise identical choices.
- Keep pointer and keyboard capable of the same selection. Enter and Space activate focused choices. Focus and selected appearance remain visually distinct. Dismissing a chooser or opening it changes no selection. Validate both before opening and at final activation against mount owner, layout revision, preparation and projection identity, current track, live source existence, current diagnostic or rendered-member association and candidate membership. Dismiss an open chooser when any invariant ceases to hold.
- Indicate every represented fragment of one selected event and leave unrelated repeats untouched. Piano reflects selection. Direct Piano Roll actions retain their current audition behavior. Notation selection and passive reflection never trigger preview, Seek, reveal, activation, history writes or source changes.
- Existing Tablature rendering can use a GhostNote when the complete fragment is unavailable. No invented string or fret. Offer per-source selection via diagnostics, including multiple choices for a diagnostic covering a group. An omitted or unplayable event with no glyph has no glyph hit. Indicate absence according to existing reason and restore highlights when it becomes represented. Offscreen selection stays valid and does not force scroll.
- Cursor, highlights and focus affordances update independently of full score layout. A stale target cannot open a chooser or change selection, transport, audition or navigation priority.

A valid cursor segment requires current coverage at the requested source beat.
Use half-open measure intervals and resolve measures by identity. If the terminal
anchor is absent, conceal the cursor at that boundary rather than borrowing an
unrelated endpoint. Preserve valid coverage before and after an uncovered interval.
