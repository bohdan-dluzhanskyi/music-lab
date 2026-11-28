# Playback and navigation contract

## Shared transport

Subscribe to the existing Sequencer position and navigation state. Each visible representation projects the same beat with its current layout. Mode and displayed-track changes keep session, mix and beat. Play, Pause, Resume, Stop, Seek and Loop retain the accepted [11D playback behavior](../../001-piano-grand-staff/contracts/playback.md). Changing active view only changes navigation priority. Selection changes neither position nor priority.

## MVP ownership

Before mounting more than one cursor, separate passive projection from reveal
commands. In the playback MVP, Standard and Tablature issue no automatic scroll
commands. Piano alone retains its accepted Follow behavior. In US3 remove the
legacy ownership as the NotationPage coordinator takes over. At most one owner
issues automatic reveals at every checkpoint.

## Reveal arbitration

1. Only the NotationPage coordinator may issue automatic scroll. Reuse accepted 11D intent, reduced-motion and user-scroll rules. Retain a single Follow control. Follow defaults on and manual wheel, touch, scroll keys or scrollbar interaction suspends it when on. Programmatic movement has no such effect.
2. Explicit view activation is available in Both through a named, focusable control. Until explicit activation, Standard has priority. Retain last explicit preference across mode changes in the current page session, without changing the cursor or source selection. A standalone view uses its sole target.
3. On an eligible trigger, collect available targets for the current intent and layouts. A measure request targets measure bounds. Playback uses the active system region, with the 11D cursor-region fallback when a system is taller than the viewport. Clip usable viewports for fixed controls and local overflow. Use the current [SVG-to-client transform and clipping contract](geometry-selection.md#coordinate-spaces-and-refresh). Convert client displacement to legal container scroll destinations using the current offsets. Refresh viewBox/rendered size and clipping after resize, zoom, scroll or remount before issuing a reveal.
4. If all valid targets already fit, do nothing. If both can be revealed together, intersect their legal workspace positions and choose the nearest to the current position. Resolve local horizontal offsets independently as part of the same reveal decision. If joint visibility is impossible, prioritize the active representation and use the other when it alone is valid. Use one coordinated transaction per trigger, at most one destination per affected scroll container. Do not launch competing pane commands or repeatedly scroll an already visible target.
5. Seek to a measure only through the shared command, exactly once using its original start and playable bounds. The display reveal uses the resulting beat, even with Follow off or suspended. Distinguish requested source beat, resulting Sequencer beat, navigation revision and pending reveal intent. After Seek, capture the resulting beat for that revision. If layout is pending, retain only the latest reveal with that actual beat, revision and input identity. On matching publication reveal from the captured actual beat without repeating Seek. Never fall back to the requested measure. For an active exact-end Seek with Loop enabled and pending geometry, the actual beat is zero. When current geometry arrives, the reveal targets the start. Both cursors read the current shared beat, which is zero if the clock has not advanced since normalization. An obsolete end reveal cannot publish. Mark unavailability if no view can supply the target. Drop obsolete work after input replacement or a superseding command. Playback-driven reveals always use the then-current beat.
6. Pause preserves cursor and viewport and interrupts an in-flight reveal. Stop resets position, revealing the start for enabled or suspended Follow. Loop follows the actual restart position. Follow off leaves cursors live. Manual override cancels programmatic movement, and explicit Resume Follow triggers a fresh decision. Use instant motion when reduced motion is requested. Ignore superseded scroll completion. Protect visible systems and avoid restarting smooth scroll per frame.
