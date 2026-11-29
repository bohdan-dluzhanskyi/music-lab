# Music Lab Handover

Offline desktop-oriented laboratory for mathematical music, sound, theory, geometry and composition.

| Snapshot      | Value                                                                                                      |
| ------------- | ---------------------------------------------------------------------------------------------------------- |
| Date          | 2026-11-29, project owner timezone Europe/Kiev                                                             |
| Branch / 11F baseline | main / d1fa33b150776461b11acb0a6f2eb88f80b6b39c |
| Publication | The handover accompanies the accepted 11F release. See the manifest for the Git snapshot reference. |
| Working tree  | 14 pre-existing modified tracked files, 27 pre-existing untracked files plus the new handover files.       |
| Checkpoint | 11F accepted: 31/31 tasks and 8/8 owner listening checks. Stage 12 is next. |

Read 07, 01, 02 and 11 first. Use 03 to locate source before changing behavior.
For new features, read 06, 08 and 10 before proposing a design.

| Document                                                    | Consult for                                          |
| ----------------------------------------------------------- | ---------------------------------------------------- |
| [01 Project](01-PROJECT.md)                                 | Mission, limitations and exact stack                 |
| [02 Architecture](02-ARCHITECTURE.md)                       | Runtime flows and ownership                          |
| [03 Code Map](03-CODE-MAP.md)                               | Source signatures, dependencies, consumers and tests |
| [04 Data Models](04-DATA-MODELS.md)                         | Canonical contracts, storage and lifecycle           |
| [05 Scientific Context](05-SCIENTIFIC-CONTEXT.md)           | Mathematical conventions and research evidence       |
| [06 Roadmap](06-ROADMAP.md)                                 | All 22 stages and future scope                       |
| [07 Current State](07-CURRENT-STATE.md)                     | 11F evidence, blockers and next owner action         |
| [08 Decisions and Debt](08-DECISIONS-AND-TECHNICAL-DEBT.md) | Constraints, ADRs and limitations                    |
| [09 Design System](09-DESIGN-SYSTEM.md)                     | Actual UI, tokens and interaction                    |
| [10 Testing](10-TESTING-AND-VERIFICATION.md)                | Evidence, procedures and listening                   |
| [11 Development Guide](11-DEVELOPMENT-GUIDE.md)             | Manual ChatGPT and VS Code workflow                  |
| [12 Changelog](12-CHANGELOG.md)                             | Published history and future entries                 |
| [Manifest](MANIFEST.md)                                     | Inventories and exclusions                           |

Actual source and lockfile establish implementation. The Constitution and approved
specifications/ADRs establish intended behavior. Dated verification records
establish observed results. Compare Git HEAD, status, lockfile and current source
before reuse. Request fresh files when the snapshot is stale or insufficient.
After each accepted change update relevant context pages, checkpoint and changelog.
Keep owner judgments separate from measurements. Links from the context into
source or existing specifications resolve in the full source snapshot.
