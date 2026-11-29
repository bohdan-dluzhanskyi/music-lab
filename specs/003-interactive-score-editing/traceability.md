# Requirements-to-verification matrix

Case labels refer to the [quickstart](quickstart.md). Status is planned for all
11F cases. The baseline run is the only current automated execution evidence.

| Requirement | Verification |
| --- | --- |
| FR-001 | G, L · all score entry paths and keyboard/pointer parity |
| FR-002 | T, G · unique placement, fresh ID and exact deletion |
| FR-003 | D, T · field validation and unchanged values |
| FR-004 | G, L · explicit member/tie identity and target validity |
| FR-005 | G, F · original values and unchanged classifications/diagnostics |
| FR-006 | D, G · exact timing, explicit grid and invalid snapped duration |
| FR-007 | T · one transaction, no-op, limits, redo invalidation and restoration |
| FR-008 | L, A · lock, Play/Resume and sustained Seek |
| FR-009 | T, G, P · Q4 and passive synchronization and reveal isolation |
| FR-010 | A, O · transient fields and offline round-trip |
| FR-011 | D, T, G, F, L, A, O, P · baseline and final gates |
| FR-012 | D, F · exact Hz, relative interval, absolute pitch and cues |
| FR-013 | F · tuning, placement feasibility and equivalent positions |
| FR-014 | A, L · explicit owned preview, cancellation and silence |
| FR-015 | T, L, G · compare-and-commit and epoch invalidation |

| Scenario | Verification |
| --- | --- |
| US1.1 | D · non-pitch exact preservation |
| US1.2 | D · explicit frequency and derived metadata |
| US1.3 | T · one insert/delete and distinct source ID |
| US1.4 | G · original identity across ties, chords and overlaps |
| US1.5 | G, L · empty track, explicit insertion and Cancel |
| US1.6 | D · off-grid untouched fields, exact and explicit snap |
| US1.7 | D, F · relative/absolute comparison and equivalent placement |
| US2.1 | G, L · ambiguous hit disambiguation with keyboard |
| US2.2 | G, F · approximate/unavailable values and diagnosis |
| US2.3 | T, L · invalid, cancelled and stale actions |
| US2.4 | T · exact Undo and Redo state |
| US2.5 | T · atomic properties, no-op and preserved history |
| US2.6 | L · all draft invalidation causes and fresh reopen |
| US2.7 | T · undo insertion and redo same ID |
| US2.8 | T · undo deletion and redo removal |
| US2.9 | T · one restore for multiple properties |
| US2.10 | T, G, A · Q4 across six views, no side effects |
| US2.11 | T · unavailable history leaves all state intact |
| US3.1 | L, A · initialization/Play lock and permitted controls |
| US3.2 | A · resume latest snapshot and preserve Seek |
| US3.3 | G, T, P · cross-view refresh and independent navigation |
| US3.4 | O · offline reload and transient selection |
| US3.5 | A · explicit audition, no implicit audio, cancellation before Play |

| Criterion | Verification |
| --- | --- |
| SC-001 | D, G, F, T · valid view/actions produce only intended source changes |
| SC-002 | D, G, T · exact unchanged-value and source-ID comparisons |
| SC-003 | T, L, G · rejected attempts with reasons and zero changes |
| SC-004 | T, L · keyboard actions, exact history and Q4 |
| SC-005 | G, A, O, P · synchronization, audition and transport isolation and reload |
| SC-006 | All suites, baseline comparison and final technical gates |

## Implementation and verification tasks

Task IDs refer to [tasks.md](tasks.md). Implementation columns identify the
work that delivers the outcome. Verification columns identify its evidence.
Overall closure is T031.

| Requirement, scenario or criterion | Implementation | Verification |
| --- | --- | --- |
| FR-001 | T014, T015 | T011, T026 |
| FR-002 | T007, T012, T015 | T004, T009, T011, T026 |
| FR-003 | T006, T007, T014 | T003, T004, T011 |
| FR-004 | T008, T012, T015, T019 | T009, T011, T017, T026 |
| FR-005 | T014, T019, T024 | T011, T017, T021, T026 |
| FR-006 | T006, T014, T015 | T003, T009, T011, T026 |
| FR-007 | T007, T018 | T004, T016, T025 |
| FR-008 | T008, T018, T022, T023 | T005, T016, T020, T021, T027 |
| FR-009 | T007, T015, T018, T024 | T011, T016, T021, T026, T028 |
| FR-010 | T023, T024 | T021, T027 |
| FR-011 | T006, T014, T015, T018, T023, T024 | T025–T031 |
| FR-012 | T006, T013, T014 | T003, T010, T026 |
| FR-013 | T013, T014, T019 | T010, T017, T026 |
| FR-014 | T022, T023 | T020, T026, T027, T030 |
| FR-015 | T007, T008, T012, T015, T019, T024 | T004, T005, T009, T017, T021, T026 |
| US1.1 | T006, T014 | T003, T011 |
| US1.2 | T006, T014 | T003, T011 |
| US1.3 | T007, T015 | T004, T011, T026 |
| US1.4 | T012, T015 | T009, T011, T026 |
| US1.5 | T014, T015 | T009, T011, T026 |
| US1.6 | T006, T014 | T003, T011 |
| US1.7 | T006, T013, T014 | T003, T010, T026 |
| US2.1 | T015, T019 | T011, T017, T026 |
| US2.2 | T014, T019 | T017, T026 |
| US2.3 | T007, T008, T019 | T004, T005, T017 |
| US2.4 | T007, T018 | T004, T016 |
| US2.5 | T007, T014, T019 | T004, T016, T017 |
| US2.6 | T008, T019 | T005, T017, T020 |
| US2.7 | T007, T018 | T016 |
| US2.8 | T007, T018 | T016 |
| US2.9 | T007, T018 | T016 |
| US2.10 | T018, T024 | T016, T021, T026, T027 |
| US2.11 | T007, T018 | T004, T016 |
| US3.1 | T007, T008, T018, T022 | T004, T005, T020, T027 |
| US3.2 | T022, T024 | T020, T021, T027, T030 |
| US3.3 | T015, T018, T024 | T021, T026, T028 |
| US3.4 | T024, T007 | T021, T027 |
| US3.5 | T022, T023 | T020, T027, T030 |
| SC-001 | T006, T007, T012, T013, T014, T015 | T003, T004, T009, T010, T011, T026 |
| SC-002 | T006, T007, T012, T015 | T003, T004, T009, T011, T016 |
| SC-003 | T007, T008, T012, T019 | T004, T005, T009, T017, T026 |
| SC-004 | T014, T018, T019 | T016, T017, T026 |
| SC-005 | T018, T022, T023, T024 | T021, T027, T028, T030 |
| SC-006 | T006, T007, T015, T018, T023, T024 | T025–T031 |
