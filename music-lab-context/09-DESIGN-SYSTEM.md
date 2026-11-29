# Design System

The implemented interface is desktop-first and dark with ash-green accents.
The shell uses [AppLayout](../src/layouts/AppLayout/AppLayout.scss) with
a sidebar, workspace and transport/status strips. [Navigation](../src/app/navigation.ts)
defines sections and Lucide icons. Header and sidebar use route state rather
than owning musical state. No localization framework or language selector was
found. The UI strings inspected are English.

Styles load from [main.scss](../src/styles/main.scss) through the React entry.
Global reset and focus/scroll rules are in [base styles](../src/styles/base).
Co-located SCSS uses namespaced/BEM-style classes. Reusable shell components
live in [components](../src/components). Feature and page classes handle
local disabled, selected, error, empty and editing states. Plain native button,
select and input controls are common.

## Interaction and score conventions

- Visible focus is provided globally. Notation source controls support Enter
  and Space. Selection, focus and transport are separate. Ambiguous hits open
  a chooser tied to explicit source IDs, with diagnostics for unavailable paths.
- The [selection overlay](../src/features/notation/ScoreSelectionOverlay.scss)
  styles selected marks and focus. The [staff](../src/features/notation/StaffNotation/StaffNotation.scss)
  and [tablature](../src/features/notation/Tablature/Tablature.scss) styles
  use light score surfaces, horizontal overflow and overlaid cursors.
- [Piano layout](../src/engines/notation/NotationEngine.ts) reserves space for
  ledger lines and annotations. Upper/lower staff, barlines, ties and written
  fragments are derived views. Approximation and cents are shown explicitly.
- [Notation page](../src/pages/NotationPage/NotationPage.scss) owns score toolbars
  and editor presentation. [ScoreNoteInspector](../src/features/notation/ScoreNoteInspector.tsx)
  exposes original/proposed values, units, feedback, explicit Apply/Cancel
  and Audition. Playback controls and history respect edit protection.
- Workspace sizing and local clipping adapt to the viewport. Existing tests
  cover desktop widths of 850 and 1440 CSS px. Mobile responsiveness is not an
  accepted platform claim. Follow observes reduced-motion preference and
  stops following after manual scroll until resumed.

## Exact tokens

Source is [variables.scss](../src/styles/abstracts/_variables.scss).
Global body line height is 1.5 and base focus uses a 2px outline with 2px
offset. Native scrollbars are styled to 6px where supported.

| CSS variable               | Value                                                       |
| -------------------------- | ----------------------------------------------------------- |
| `--color-bg`               | `#141614`                                                   |
| `--color-surface`          | `#1c1f1d`                                                   |
| `--color-surface-elevated` | `#252925`                                                   |
| `--color-accent`           | `#91a894`                                                   |
| `--color-accent-hover`     | `#a7bba9`                                                   |
| `--color-accent-muted`     | `rgba(145, 168, 148, 0.12)`                                 |
| `--color-text`             | `#e8ebe8`                                                   |
| `--color-text-secondary`   | `#939b95`                                                   |
| `--color-border`           | `#343a35`                                                   |
| `--color-success`          | `#86a98b`                                                   |
| `--color-warning`          | `#c5aa76`                                                   |
| `--color-error`            | `#cf8181`                                                   |
| `--font-family`            | `-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif` |
| `--font-mono`              | `'SF Mono', Consolas, monospace`                            |
| `--font-size-xs`           | `11px`                                                      |
| `--font-size-sm`           | `12px`                                                      |
| `--font-size-md`           | `14px`                                                      |
| `--font-size-lg`           | `16px`                                                      |
| `--font-size-xl`           | `20px`                                                      |
| `--space-1`                | `4px`                                                       |
| `--space-2`                | `8px`                                                       |
| `--space-3`                | `12px`                                                      |
| `--space-4`                | `16px`                                                      |
| `--space-5`                | `20px`                                                      |
| `--space-6`                | `24px`                                                      |
| `--space-8`                | `32px`                                                      |
| `--radius-sm`              | `4px`                                                       |
| `--radius-md`              | `6px`                                                       |
| `--radius-lg`              | `8px`                                                       |
| `--sidebar-width`          | `220px`                                                     |
| `--header-height`          | `48px`                                                      |
| `--transport-height`       | `56px`                                                      |
| `--inspector-width`        | `280px`                                                     |
| `--transition`             | `150ms ease`                                                |
