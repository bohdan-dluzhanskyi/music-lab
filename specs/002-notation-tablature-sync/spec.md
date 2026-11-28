# Feature Specification: Standard Notation & Tablature Synchronization

**Feature Branch**: `main` (draft workspace)

**Created**: 2026-11-28

**Status**: Draft

**Input**: Roadmap stage 11E. Extend the accepted 11D score and playback experience to Standard Notation and Tablature, including Both mode.

## Clarifications

### Session 2026-11-28

- Q: Q1 — How can a user select a source event from an unplayable tablature diagnostic? → A: Select the canonical event directly when the diagnostic identifies one event. For a group, provide an explicit per-event choice. Preserve the diagnostics and reflect the selection wherever the source event is represented.

- Q: Q2 — How do Follow Playback and measure navigation resolve competing reveals in Both? → A: Use one shared Follow state and prioritize the last explicitly active representation, with Standard as the fallback. Keep both targets visible whenever possible. Manual scrolling suspends shared following and explicit Resume Follow restores it.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Follow playback in every notation view (Priority: P1)

As a musician, I can watch the same musical position in Standard, Tablature, or Both while listening to the composition.

**Why this priority** — A shared position lets musicians compare written rhythm and instrument fingering during playback.

**Independent Test** — Open a saved multitrack fixture with rests, a partial last measure and an off-grid event. Play it in Standard and Tablature separately and then in Both.

**Acceptance Scenarios**:

1. **Given** Standard, Tablature or Both, **when** I Play, Pause, Resume, Stop, Seek or Loop, **then** every visible cursor follows the shared transport position and projects it onto its own score.
2. **Given** an exact or approximated passage, a rest, or an empty measure, **when** playback advances, **then** each valid view follows the original beat in forward order within its system and stops at the actual playback boundary before any Stop or Loop transition.
3. **Given** active playback, **when** I switch mode or displayed track, **then** playback and its mix continue, and the new view shows the current position once valid geometry is available.
4. **Given** a rapid sequence of seeks, loops and layout changes, **when** earlier work completes, **then** obsolete cursor positions and targets do not reappear.

### User Story 2 - Identify the same source note across representations (Priority: P1)

As a musician or researcher, I can select a source note and identify its corresponding written fragments and playable positions across views.

**Why this priority** — Matching notes by identity is essential when pitches recur or when notation timing differs from source timing.

**Independent Test** — Compare a chord, equal-pitch repeats, an overlapping voice, a tied note and a partly unplayable passage in Standard, Tablature, Piano and Piano Roll.

**Acceptance Scenarios**:

1. **Given** a chord or overlapping voices, **when** I choose a distinctly represented member with pointer or keyboard, **then** the corresponding source note alone is selected, including when another note has the same pitch and onset. If a shared mark represents multiple source notes, each represented member can be chosen explicitly.
2. **Given** a tied note across a measure or system, **when** I choose a fragment, **then** all visible fragments of that source note indicate the shared selection. An unrelated repeat at the same pitch remains unselected.
3. **Given** a note selected in Standard, Tablature or Piano Roll, **when** I switch representations, **then** the same source selection is shown where representable, including on Piano, and an explicit unavailable state is shown where absent. A view never substitutes another note.
4. **Given** an unplayable tablature diagnostic for one or several source notes, **when** I choose an event through that diagnostic by pointer or keyboard, **then** its canonical ID is selected and all represented fragments indicate selection. The diagnostic remains visible, no string or fret is fabricated, and no audio, Seek or musical edit occurs.
5. **Given** editing is allowed, **when** the selected event is removed or its track ceases to be selected, **then** no stale highlight or interaction target remains. Selecting an event during initialization or playback leaves musical data, history and the transport position unchanged.

### User Story 3 - Navigate and follow at the same musical time (Priority: P2)

As a musician comparing score views, I can move to a measure and follow playback even when their visual layouts differ.

**Why this priority** — Musical position remains meaningful across different wrapping, scales and visible ranges.

**Independent Test** — Open Both at two viewport sizes, seek to a chosen measure while stopped and while playing, then interrupt and resume automatic following.

**Acceptance Scenarios**:

1. **Given** two views that wrap differently, **when** I choose a measure, **then** the shared position moves to that measure's original start, and both views reflect that beat. The reveal follows the active representation when both targets cannot fit together. Requests beyond the playable range clamp to the actual playback end.
2. **Given** Follow enabled and a system transition, **when** the active system is already visible in a followed view, **then** no repeated scroll occurs. Following respects reduced motion and programmatic movement does not suspend it.
3. **Given** Both and targets that cannot be revealed together, **when** I explicitly activate Tablature or Standard, **then** future reveals prioritize that view while both cursors continue to show the shared beat. Without an established preference, Standard has priority. When both targets fit, both remain visible. Programmatic scroll and cursor updates leave the priority unchanged.
4. **Given** I manually scroll either view, **when** playback continues, **then** automatic following is suspended for both views while the cursors keep moving. Explicit Resume Follow restores shared following. Measure navigation still performs exactly one Seek and reveals the target when Follow is off or suspended.
5. **Given** Pause or Stop, **when** the command completes, **then** Pause preserves each applicable viewport and position, and Stop reveals the beginning in followed views according to the accepted 11D behavior.

### Edge Cases

- Empty compositions and tracks expose a stable empty state. A valid empty measure or rest-only passage retains navigable musical time. The cursor does not enter visual padding.
- Simultaneous notes may share an onset, pitch or visual mark. Match through source identity and provide a choice when needed. Tie fragments and overlapping voices remain identifiable.
- Microtonal notes retain signed deviations and exact source frequency. An unplayable tablature group or omitted written event may lack a glyph. Its diagnostics remain available.
- Partial and approximated scores may contain gaps or unavailable anchors. Valid portions remain usable. Missing geometry never blocks transport or produces a fabricated cursor.
- Different systems, zoom, clefs, tuning or visible ranges change display placement. Beat and source selection remain stable while the corresponding source exists.
- Rapid mode, track and layout changes discard obsolete cursor and selection targets. An explicit track change follows the existing note-selection reset behavior.
- Equal pitches and coincident starts resolve only by source ID. An identifiable chord member or voice selects its own event. A shared mark or diagnostic offers a per-event choice. Every tied fragment resolves to the same event and unrelated repeats remain separate.
- A valid source selection outside the viewport remains selected without triggering a reveal. A partial view with an omitted event shows an unavailable state and the original diagnosis. Tablature exposes per-event choices through unplayable diagnostics without fabricating positions.
- Explicit track selection keeps the existing reset behavior. A permitted deletion restores the existing cleared note-selection state, even when another note was selected. Reload retains the existing persisted track selection and clears transient note selection. No navigation preference is added to persisted composition data.
- Rapid mode changes keep the latest valid source selection and shared beat. Obsolete or mismatched geometry and stale interaction targets cannot apply a selection or change navigation priority. Manual scroll never seeks.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Standard, Tablature, and both views in Both MUST show the existing Sequencer's shared composition position when current display information is available. Play, Pause, Resume, Stop, Seek, and Loop MUST keep their accepted 11D semantics. Display track and mode changes MUST preserve the playback session, audible mix and musical position.
- **FR-002**: Each view MUST locate the shared source beat in its current layout through exact or approximate passages, rests, empty measures and systems. Ordinary forward playback MUST NOT move the cursor backward within a stable system. Seek, Stop, Loop and system changes may reposition it. The cursor MUST respect the actual playable end before Stop or Loop.
- **FR-003**: Each representation MUST consume the shared prepared score for the same selected-track input. Mode changes and presentation-only changes MUST NOT repeat that preparation. Cursor and selection changes MUST NOT rebuild the full score or change its layout. Tuning and fingering changes may refresh the affected tablature projection.
- **FR-004**: Pointer and keyboard users MUST be able to choose individually identifiable written notes and playable tablature events, including chord members and overlapping same-pitch notes. Shared visual marks MUST expose an unambiguous way to choose each represented source note. The selected note and keyboard focus MUST be distinguishable.
- **FR-005**: Selection MUST use the existing single transient source-note selection. Standard and Tablature MUST share it, Piano MUST reflect it where represented, and Piano Roll MUST interoperate for the same track and event. Every represented visible fragment of the selected event MUST indicate selection. Source selection, the current Sequencer position and the active navigation representation are independent. Choosing a source event in Notation or reflecting selection in another view MUST NOT trigger playback, Seek, navigation activation, history changes or musical edits. Existing Piano Roll audition behavior in response to a direct Piano Roll interaction is preserved and MUST NOT be replayed by synchronization. A view change or automatic follow MUST NOT change selection. Preserve existing note-selection resets for track selection and permitted editing commands, including deletion. A valid selected event missing from a view MUST remain selected, with its absence indicated and its highlight restored when it becomes visible and representable.
- **FR-006**: An unplayable tablature diagnostic tied to one canonical source event MUST allow that event to be selected by pointer or keyboard. A diagnostic tied to multiple source events MUST provide an unambiguous choice of each canonical event. Selection MUST use the original event ID and follow FR-005, including across views and tied fragments. Preserve unplayable-event and partial-representation diagnostics. An unavailable tablature position MUST NOT prevent selection in other supported views or result in a fabricated string or fret, transposition, quantization, or any other canonical edit.
- **FR-007**: Measure navigation MUST issue exactly one shared Seek to the selected measure’s original source start, clamped to the actual playable range. Both views MUST reflect the resulting beat. Reveal the target under FR-008 even when Follow is off or suspended, without changing that setting. A view with no valid target MUST indicate unavailability. Map the shared beat and source identity to each view independently of screen coordinates and scroll offsets.
- **FR-008**: Both MUST have one shared Follow Playback state and one active representation for navigation. Give priority to the last explicitly activated representation, with Standard as the fallback when Both has no previous activation. An explicit action to activate a view MUST be available. Selection, cursor updates, programmatic scrolling and mode changes MUST NOT implicitly activate a view. When both targets can be visible together, preserve or obtain their joint visibility with no unnecessary scrolling. When they cannot, reveal the active view’s target if available and keep both cursors synchronized. If only one target is valid, reveal that target. Each reveal MUST use one coordinated scroll decision without competing automatic scroll commands. Manual scrolling in either view MUST suspend the shared Follow state; explicit Resume Follow MUST restore it. Preserve the accepted default-on behavior, explicit off and resume, reduced motion, Pause position and viewport, Stop-to-start even when suspended, and Loop following actual playback time.
- **FR-009**: Pending or obsolete input MUST NOT publish cursor geometry, hit targets, or selection highlights for a newer track, mode, layout or preparation result. Affected overlays MUST remain hidden until matching display data is ready. Explicit seeking and playback MUST remain usable while a view refreshes or cannot render.
- **FR-010**: Preserve exact source frequencies, onsets, durations, velocities, IDs and existing chord, voice and tie relationships. Written timing remains derived, with existing diagnostics and the distinction among Exact, Optimal, Bounded and Partial results. Preserve initialization and playback edit protection, audio session ownership, and offline operation.
- **FR-011**: Acceptance MUST preserve the 245 existing tests and assertions and add coverage for shared timing, source-ID selection, stale work, preparation reuse and playback regressions. Verification MUST include real desktop browser layouts at two viewport widths, keyboard and reduced-motion interaction, real audio continuity across view changes, and a local production run with external network blocked.

### Key Entities

- **Canonical source event** — The original note identity, track, frequency, onset, duration and velocity. One source event may have several visual fragments.
- **Prepared score** — Shared derived rhythm, voices, notes, rests, ties and diagnostics for the selected input.
- **Representation** — A Standard, Tablature or Piano view with its own layout and mappings from shared beats and source notes. Piano Roll participates through existing selection.
- **Selected canonical source event** — One transient choice in the existing selection model. It determines which matching written fragments indicate selection.
- **Current Sequencer position** — The single musical time used for playback and every visible cursor.
- **Active representation for navigation** — The transient Standard or Tablature priority for a competing reveal in Both. It does not identify a selected source event or a playback position.
- **Follow and measure navigation** — Display behavior associated with the shared musical position and the visible representations.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: For all six transport operations in Standard and Tablature standalone and Both, visible cursors use the same source beat and their own current layout. Across the mode/track-switch and rapid-seek fixtures there are zero unintended restarts, stale highlights or cursor relocations from obsolete work. (FR-001, FR-002, FR-009)
- **SC-002**: Every selectable test chord member, equal-pitch overlap and tied fragment resolves to the expected source ID, with zero false matches. Single- and multi-event diagnostics select the expected source ID with zero fabricated positions, unintended audio starts, Seek commands or musical edits. Missing and out-of-view events retain selection where valid, and deletion clears it under the existing contract. (FR-004–FR-006, FR-009)
- **SC-003**: Across two desktop widths, measure seeks reveal the correct measure wherever available. Verify simultaneous visibility, competing targets with each active view and with the Standard fallback, shared suspension and resume, reduced motion, Pause and Stop. Each explicit measure navigation issues exactly one Seek. There are zero competing scroll commands, zero repeated automatic scroll requests while the applicable target is visible, and zero playback changes caused by scrolling. Explicit view activation changes only navigation priority. (FR-007, FR-008)
- **SC-004**: For an unchanged selected-track input, switching and showing Both produces zero extra shared preparations. In each 10-second cursor-only observation and selection-only exercise, there are zero full score rebuilds. (FR-003, FR-009)
- **SC-005**: Exact identity, frequencies and source timing compare equal before and after all fixture view, navigation, playback and selection operations. Existing diagnostics and edit protection remain observable, and all synchronization flows pass the offline production check. All 245 accepted regression tests and their assertions are retained. (FR-010, FR-011)

## Assumptions

- The feature builds on the published 11D baseline and respects the approved Constitution and ADR-001 through ADR-003. Chord fingering and tuning rules remain those of the delivered Tablature feature.
- Note selection remains single and transient, scoped to the displayed track. Selecting a note in Notation does not seek. Explicit navigation is available independently of selection. Piano participation reflects selection with no new editing capability.
- Standard and Tablature may lay out the same interval differently. Only musical position and source identity are shared. No new persisted preference or project field is required.
- Direct score/tablature editing, 11F, MIDI and MusicXML exchange, project migration, realistic instruments, Audio Voice Pool redesign, Analyzer, Experiments Laboratory, Tauri, unrelated SVG and heap work, and general redesign are outside scope. ADR-004 and ADR-005 remain future decisions. Existing dependencies are sufficient for this specification.
