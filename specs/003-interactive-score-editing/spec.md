# Feature Specification: Interactive Score Editing

**Created** — 2026-11-29\
**Status** — Clarified draft, ready for specification approval\
**Input** — Stage 11F approved roadmap and the user's feature brief

## Clarifications

### Session 2026-11-29

- Q: How do users initiate and confirm edits or insertion? → A: Select source events or initiate insertion from the score, then use one keyboard-accessible note inspector with explicit Apply and Cancel. Exact time entry is available and grid snapping is opt-in. Free dragging is out of scope.
- Q: How do users change pitch and address special score targets? → A: Support exact Hz, relative equal-tempered transposition, and explicit absolute pitch assignment, including valid string and fret input in Tablature. Show pitch effects before Apply. Resolve ties and chord members by their original source ID. Preserve diagnostic access to unavailable representations. Persistent fingering overrides are outside 11F without separate approval.
- Q: How do confirmation, history, audition and selection work? → A: One confirmed effective single-event action is atomic and creates one Undo step. Selection and Apply are silent. Audition is explicit and independent of transport and history. Insertion selects the new ID, update retains it, and deletion clears it. History restores exact musical values and temporary selection is never persisted.

- Q: What selection follows successful Undo or Redo? → A: Clear the selected note and select the first track of the restored composition, or leave track selection empty when it has no tracks. Do not reselect a restored note or recover transient selection from history. Apply this rule across all views without audition, Seek or automatic reveal from the selection reset.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Edit an identified note without losing source data (Priority: P1)

A musician can insert or delete a note and change its pitch, onset or duration while working in Standard Notation, Tablature or Piano Grand Staff, through the shared note inspector. A researcher can edit an exact frequency or velocity while retaining unrelated source values.

**Independent Test** — With playback stopped, use a fixture with an off-grid microtonal note and two chord members with distinct identities. Edit one field at a time, insert a note, and delete a selected event. Compare the composition and resulting displays after each action.

**Acceptance Scenarios**

1. Given an existing event, when the user changes onset, duration or velocity, then the exact frequency, identity, track and all other unedited values stay equal.
2. Given an explicit supported frequency change, when the user confirms it, then the entered frequency is retained and the displayed pitch and deviations are derived from it.
3. Given an eligible insertion, when confirmed, then exactly one event with a fresh identity appears in the intended track and reflects the approved source values. Deleting a selected event removes exactly that event.
4. Given equal pitch and onset with distinct identities, a chord, or multiple tied fragments, when the user identifies a member or fragment and edits it, then all available views reflect the corresponding original event and unrelated members remain equal.
5. Given an empty selected track or a valid score-time insertion target, when the user starts a draft then cancels, nothing is added. Starting at beat zero on an empty track and applying a valid draft inserts one event.
6. Given an off-grid source event, when the user edits velocity, time stays exact even with a grid selected. An explicit timing edit can use exact input or preview and apply its snapped value.
7. Given a microtonal event, when the user previews relative transposition or absolute assignment, the preview shows the distinct results and cents changes. Exact Hz, relative transposition, absolute note assignment, and Tablature string/fret assignment yield the approved frequencies. An equivalent fingering choice leaves the exact source frequency unchanged.

### User Story 2 - Understand edit constraints and recover safely (Priority: P1)

A keyboard or pointer user can reach the supported editing actions, understand why an edit cannot be applied, and undo or redo successful edits through existing composition history.

**Independent Test** — Use a keyboard-only session with exact, approximated, tied and unplayable notes. Attempt invalid and stale actions, then commit a valid edit and use Undo and Redo.

**Acceptance Scenarios**

1. Given an ambiguous hit, when an edit is attempted, then an individual event is identified unambiguously before commit, or the action is blocked with an explanation. No other event is edited.
2. Given an approximated or incomplete representation, when the user attempts a supported source edit, then source and displayed values are distinguishable. An unsupported edit explains the restriction and leaves source data and history unchanged.
3. Given invalid input, cancelled input, or a target invalidated by a track change, deletion or new layout, when the user attempts to finish the operation, then no musical change or history entry is created.
4. Given accepted edits, when Undo and Redo are invoked through the existing history, then each approved transaction restores its exact before/after musical data in the open views, including IDs and exact frequencies.
5. Given a draft with several changed fields, when Apply succeeds, all changes appear together with one Undo step. A rejected field, a no-op or cancellation leaves the entire composition and both history directions unchanged.
6. Given an open draft, when its source, selected target, track, composition, relevant tuning or playback permission changes, the obsolete draft cannot apply. The user can reopen it against the current values when editing is permitted.
7. Given a successful insertion, when the user undoes and redoes it, then Undo removes the inserted event and Redo restores the same source ID and exact event data. Unrelated events stay equal.
8. Given a successful deletion, when the user undoes and redoes it, then Undo restores the original event with the same ID and exact data, and Redo removes that event again. Unrelated events stay equal.
9. Given an atomic update of multiple properties on one event, when the user undoes and redoes it, then the entire before and after states are restored in one step each. Compare source ID, track, exact frequency, onset, duration and velocity and verify unchanged sibling events.
10. Given each of Standard, Tablature, Both, Piano, Composer and Piano Roll, when Undo or Redo succeeds, then no note is selected and the first track in the restored composition is selected. With no restored tracks, track selection is empty. Restored notes remain unselected and the selection reset causes zero audition, Seek or automatic reveal actions.
11. Given Undo with no earlier entry or Redo with no later entry, when the unavailable operation is requested, then composition, both history directions, open draft, selection and transport remain unchanged, with no audition or reveal.


### User Story 3 - Continue working across views and transport states (Priority: P2)

A musician can continue using the score, Piano Roll and shared playback while edits and selection stay consistent.

**Independent Test** — Pause a composition with a held note, edit an event, switch representations, resume playback and reopen the locally saved composition without external connectivity.

**Acceptance Scenarios**

1. Given transport initialization or playback, when a user attempts any edit, Undo or Redo, then musical data and history stay unchanged and the accepted navigation, track selection, zoom and master-volume actions remain available.
2. Given Pause or Stop, when an accepted edit is made and playback is then started or resumed explicitly, then the shared transport uses the current composition and retains the accepted Seek semantics.
3. Given a committed edit or a history action, when another representation is opened or refreshed, then available fragments match the current canonical data and absent representations explain the applicable limitation. A refresh does not independently seek, alter Follow or change navigation priority.
4. Given successful edits and a local reload without an external connection, then saved musical values and identities are restored, transient selection follows the existing reload contract, and the score remains usable.
5. Given an eligible draft while stopped or paused, when the user invokes Audition, the preview uses the draft pitch without editing, seeking or changing history. Selection and Apply are silent. Audition is unavailable during initialization and playback, and any active inspector preview ends before composition playback takes ownership.

### Edge Cases

- A coincident pitch, overlapping voice or chord member is edited by explicit source identity. Each note remains independent. Starting on a tied fragment targets the complete source note. Voice reassignment and fragment-only edits are outside this scope.
- Approximate notes expose original values. Omitted, clipped or unplayable notes have an accessible source path where identifiable, or an explicit reason the operation is unavailable. No fabricated marks or positions.
- Visual insertion accepts a unique current source-time position in a measure, including rests and playable portions of the final measure. A boundary shared by two measures represents one source beat. Visual padding past the actual end, blank space without a time mapping, and ambiguous targets cannot supply source time. The inspector can accept an explicitly entered beat beyond the current end.
- A selected empty track can initiate insertion at beat zero without a rendered note or time target. With no valid selected track, insertion is unavailable and the user is told to select a track. Occupied beats may contain distinct events and never implicitly replace a note.
- Valid inputs use the existing canonical domains. Frequency is finite and 20–20,000 Hz inclusive. Onset is finite and nonnegative. Duration is finite and positive. Velocity is finite and between zero and one inclusive. Reject non-finite input, invalid positions and any resulting non-finite end before committing. An event may cross the end, extending effective extent under existing rules. Removing or shortening it uses the existing extent floor and preserves unrelated composition settings.
- Revalidate ownership and target association at draft open and Apply. A pending or replaced layout cannot authorize a stale visual target. Editing never interprets the rendered rounded onset or duration as a source input.
- If the target or its selection changes, the event is deleted, the track changes, the canonical composition changes or relevant instrument tuning changes, invalidate the draft and explain how to reopen it. If initialization or playback starts, invalidate the draft and stop inspector audition. Pause or Stop permits opening a fresh draft. No automatic rebase, revival or partial Apply.

## Requirements *(mandatory)*

### Functional Requirements

| ID | Requirement | Acceptance coverage |
| --- | --- | --- |
| FR-001 | Standard, Tablature and Piano Grand Staff MUST support source selection, insertion initiation, update and deletion through one shared keyboard-accessible note inspector. Both offers the same actions in its Standard and Tablature views. Pointer actions MUST have keyboard equivalents with visible focus. An editable draft begins only for a current, authorized target. | US1.3–US1.5, US2.1, US3.3 |
| FR-002 | Insertion MUST use a unique score-time target or explicit input on a selected track. A visual target initializes a draft only. Confirmed insertion creates one fresh ID. Confirmed deletion removes only the explicitly selected canonical event. | US1.3, US1.5 |
| FR-003 | Users MUST be able to edit onset, duration, velocity and pitch. Canonical input validation applies to the full draft. Non-pitch edits preserve exact frequency and derived pitch fields. All unrelated values and event IDs remain equal. | US1.1–US1.2, US1.6, US2.5 |
| FR-004 | Tied fragments target the full original event, and chord members and overlaps use explicit canonical IDs. Ambiguity must be resolved before draft opening or rejected. Obsolete targets MUST be rejected at Apply. | US1.4, US2.1, US2.3, US2.6 |
| FR-005 | The inspector MUST expose original source values even when their display is approximate. Where an omitted, clipped or unplayable event is identifiable, offer its source edit path or an explicit limitation. Preserve diagnostic reasons and rhythm classifications. | US2.2, US3.3 |
| FR-006 | Exact beat input MUST work with grid off. Snapping is opt-in for newly entered or explicitly edited onset or duration only, using a user-selected positive grid interval in beats. The grid is anchored at beat zero, with nearest multiples and ties toward the larger multiple. Preview the proposed source value before Apply. A snapped zero duration is invalid. Do not snap untouched values, velocity or frequency. | US1.1, US1.5–US1.6, US2.3 |
| FR-007 | A confirmed effective insert, update or delete MUST commit atomically and add one Undo step, even when several properties change. Cancel, rejection and unchanged drafts preserve the composition and both history directions. Undo and Redo restore canonical values and IDs under existing history limits. Unavailable Undo or Redo MUST leave composition, both history directions, draft, selection and transport unchanged and cause no audition or reveal. | US2.3–US2.11 |
| FR-008 | Opening and applying edits, deleting events and invoking history actions MUST respect the existing initialization and playback lock. Pause and Stop permit editing. Explicit playback uses the latest canonical composition and accepted Seek semantics through the existing Sequencer. | US2.6, US3.1–US3.2 |
| FR-009 | All views MUST converge on canonical edits, with one shared preparation and existing Follow, navigation and stale-layout guarantees. Insertion selects its new event, update retains its ID and selection, and deletion clears it. Refresh alone causes no Seek, selection change or priority change. After successful Undo or Redo, Standard, Tablature, Both, Piano, Composer and Piano Roll MUST clear the selected note and select the first restored track, or leave track selection empty if no tracks exist. Restored notes stay unselected. Transient selection is never recovered from history. This reset MUST cause no audition, Seek or automatic reveal. | US1.4, US2.4, US2.7–US2.11, US3.3 |
| FR-010 | Editing, viewing and recovery MUST work offline and use existing persistence. Drafts, audition and note selection remain transient. | US3.4–US3.5 |
| FR-011 | Acceptance MUST retain all 271 existing tests and assertions and verify keyboard, pointer, exact source values, history, shared playback and offline behavior. | US1–US3, SC-006 |
| FR-012 | Exact Hz MUST retain the entered valid numeric frequency without quantization. Relative transposition MUST use original frequency × 2^(semitones / 12), retaining the original deviation from the corresponding transposed reference pitch within 0.000001 cent for finite supported results. Absolute assignment explicitly sets the selected equal-tempered note at the existing A4 = 440 Hz reference. Preview resulting frequency and cents change, including any removal of the old offset, before Apply. | US1.2, US1.7 |
| FR-013 | In Tablature, users MUST be able to explicitly assign pitch as an absolute operation through a valid string and fret under the selected tuning. Show pitch, exact resulting frequency and cents change before Apply. An equivalent fingering choice is distinct and MUST leave the original frequency untouched, including any cents offset. Reject invalid strings, frets and unavailable requested positions with a reason. An unplayable representation never invalidates an otherwise valid canonical event. Persistent manual overrides are outside 11F. | US1.7, US2.2–US2.3 |
| FR-014 | Audition MUST be explicit and allowed only while paused or stopped for a valid selected event or valid draft. A draft preview uses its intended frequency. Selecting a score event or applying an edit causes no audio. Audition MUST NOT change data, history, position or priority. Cancel or invalidation ends its preview. Preserve direct Piano Roll audition and exclusive composition playback ownership. | US3.1, US3.5 |
| FR-015 | An edit MUST revalidate its current target, selected track, original canonical composition, relevant tuning and playback permission at opening and Apply. Invalidation MUST explain why the edit cannot finish. User-entered drafts MUST remain transient and isolated until Apply. | US2.3, US2.5–US2.6 |


### Key Entities

- **Canonical note event** — Unique source identity, track, exact frequency, onset, duration and velocity.
- **Score representation** — A Standard, Tablature or Piano rendering of canonical events, including tied fragments, approximations and diagnostics.
- **Edit intent** — An explicit user action on a new event or a currently valid source target, with the intended fields and values.
- **Edit transaction** — The approved set of changes treated as one reversible musical action. It contains one insertion, update or deletion of one source event.
- **Selection and transport context** — The transient selected source event, current playback position and navigation priority remain independent of the editing operation.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001** — Every approved operation in the view/action set in FR-001 and FR-013 succeeds for its valid fixture and changes only the specified event IDs and fields.
- **SC-002** — Across fixtures for microtonal timing edits, coincident notes, chord members and cross-system ties, the comparison finds zero unrequested changes to exact frequency, timing, velocity, identity or sibling events.
- **SC-003** — Every rejection fixture for invalid data, ambiguity, unsupported context, cancellation, stale ownership and playback lock produces zero musical or history changes. Each applicable rejection exposes an understandable reason.
- **SC-004** — A keyboard-only user can complete every approved edit flow and use Undo and Redo. Each effective Apply adds one Undo step, and Undo and Redo restore the exact expected composition. Verify insertion, deletion and multi-property updates, including the selection reset in all six views and zero state changes or side effects for unavailable history actions.
- **SC-005** — Across all three score views and Piano Roll, the edit and playback fixtures show zero unrequested Seek or navigation-priority changes, and offline reload reproduces all committed musical fields. Selection and Apply produce zero extra attacks. Explicit audition preserves the composition and transport.
- **SC-006** — All 271 baseline tests and their assertions are retained and pass. The approved editing scenarios pass in the browser with keyboard and pointer coverage and local operation without an external connection.

## Assumptions

- The Constitution, accepted 11D and 11E contracts, and existing canonical validation are prerequisites. A rendering or fingering limit does not narrow the canonical domain.
- Editing remains a local, single-user, single-source-event workflow. Existing offline data ownership, history limits and persistence remain the reference.
- The existing equal-tempered A4 = 440 Hz reference applies to absolute note and string/fret pitch assignment. Changes to the tuning reference for canonical pitch are outside this feature.

## Scope Boundaries

- In scope are inspector-based single-event insertion, update and deletion from score views, exact and microtonal pitch operations, opt-in timing grid, diagnostic source access, explicit audition, and existing composition history.
- Outside 11F are free dragging, multiple-event or bulk editing, voice reassignment, persistent manual fingering overrides without separate approval, arbitrary tuplets, MIDI and MusicXML exchange, storage redesign, analysis and experiments, realistic instruments, desktop packaging, live editing and unrelated performance refactoring. New dependencies or changes to the canonical schema require separate approval.
