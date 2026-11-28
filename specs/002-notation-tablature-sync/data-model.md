# 11E data model

All additions below are derived or transient. The existing composition payload stays unchanged.

| Entity | Fields and ownership | Validation and lifetime |
| --- | --- | --- |
| Canonical selected track and note | Existing `selectedTrackId` and `selectedNoteId` in the composition store | Resolve against the current track and canonical event ID at activation time. Note selection is transient. The existing track/reset/edit behavior, including clearing selection on permitted deletion, still applies. |
| Preparation input | Track ID, stable selected-note collection, effective composition length and meter | Use the existing preparation session and cancellation semantics. Equal input shares one result across views. Preserve existing search budgets. |
| Prepared score | Existing measures, written ticks and fragments, source IDs, voices, onset groups, continuations and diagnostics | Read-only consumers. Source timing and result classifications stay authoritative at their respective layers. |
| Layout identity | Representation, track ID, preparation request identity, renderer mount owner and layout revision | Fresh on mount or invalidation. A revision is meaningful only with its owner. A previously valid snapshot is unusable once its owner or input is obsolete. |
| Representation layout | Identity, viewport transform, systems and measures, source and written time ranges, playable interval, anchors, terminal anchor and interaction targets | Coordinates belong to the renderer. Timing maps and hit targets have separate validity checks, so a local failure can disable only the affected affordance. A missing owner or revision invalidates the complete snapshot. |
| Note interaction target | Layout identity, measure/system, fragment ID, voice, member source ID or ordered candidate IDs, hit region and accessible label | Each rendered fragment’s membership comes from the source association established before drawing. Shared marks store explicit candidate IDs. Rests, omitted events and GhostNotes have no fabricated member hit. |
| Diagnostic selection target | Current prepared input and projection identity, diagnostic association and canonical candidate IDs | Exact single ID selects directly. Several IDs require a named per-event choice. Discard if the target or membership is stale. |
| Sequencer state | Existing position, status, navigation revision and kind | Sole clock and command authority. Rendering positions do not write back. |
| Navigation view state | Shared Follow state, last explicitly active Standard or Tablature view, latest reveal intent carrying the resulting Sequencer beat and navigation revision, and current scroll transaction | NotationPage owns this state. Standard fallback with no activation. Explicit activation changes only priority. No persisted state or separate per-view selection or clocks. |

## State transitions

- Preparation transitions from pending to ready or failed against the same request identity. Current layouts publish against that request and the current renderer owner.
- Replacement immediately invalidates affected layout, hits and queued reveals. Publish complete current metadata after formatting. Re-read the current source beat at publication.
- Selection resolves the actual source ID or opens an explicit chooser. A source that exists but has no glyph or is outside the viewport remains selected. Passive reflection neither scrolls nor auditions. A removed source or existing selection reset clears all highlights.
- Reveal intents are keyed by command/intent revision, current layout identities and current destination. Pause cancels in-flight scrolling. Only the latest pending explicit reveal may survive a layout refresh. Its resulting Sequencer beat and revision remain authoritative, independent of the originally requested source beat.
