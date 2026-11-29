# Manual Development with ChatGPT

The owner edits in VS Code, executes commands and supplies results.
ChatGPT can research, design and supply complete file contents with exact
repository-relative paths. Do not assume tool access to the owner machine or
rely on past conversations. Start with the extracted source snapshot.
If any file or dependency version has changed, or the snapshot cannot establish
behavior, request the current file, relevant tests and Git status before proposing edits.

## Environment and commands

Use Git, VS Code, Node.js and npm compatible with [the lockfile](../package-lock.json),
plus a desktop browser for validation. Node 24.14.1 and npm 11.19.1 were
reported in the project baseline. Run from the repository root.

```sh
git status --short --branch
git rev-parse HEAD
npm ci
npm run dev
npm run lint
npx --no-install tsc -b
npm run test:run
npm run build
git diff --check
```

Use `npm run preview -- --host 127.0.0.1` for production verification.
Back up important local composition data before testing. Seed acceptance
fixtures in disposable browser profiles. Avoid a force push, destructive
checkout or reset with unpublished work. Review explicit staged paths and
`git diff --cached --check` before owner-approved publication. Keep snapshots
and verification artifacts outside the Git content unless intentionally accepted.

## Manual implementation sequence

1. Read 00, 07, 02, 06 and 08, then identify the next approved task.
2. Ask for current source and tests where required. Establish invariants and exact existing contracts.
3. Propose the smallest coherent change and verifiable outcomes. Flag consequential ambiguities.
4. Supply complete new and modified files with exact paths, and list required dependencies or migrations for owner approval. The owner applies changes.
5. The owner runs targeted tests, then final technical and applicable browser/audio checks. Diagnose reported failures and provide corrected files.
6. Record actual evidence, update the checkpoint, relevant docs and changelog, and proceed to the next approved task.

## Practices by change type

| Change                    | Manual approach                                                                                                                                                                                                                                      |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| New feature               | Preserve Spec Kit ordering manually. Create specification, clarify, checklist, plan, tasks and cross-check them before writing code. Use `.specify/templates`, the existing feature precedent and Constitution. Codex commands are optional tooling. |
| Mathematical algorithm    | Place pure operations in core, state units, domain and precision, preserve determinism and identity, and write reference/boundary tests. Distinguish established formulas from experimental hypotheses.                                              |
| New page                  | Keep route metadata and the hash router aligned. Use named feature components, CSS tokens, keyboard and visible focus. Include a clear true placeholder for unimplemented screens.                                                                   |
| Canonical type or storage | Change only with an approved contract and migration plan. Define exact field semantics, compatibility, validation, offline recovery, history, rendering and playback effects.                                                                        |
| Audio                     | Keep one composition Sequencer and scoped previews. Check asynchronous initialization, stale generations, gate timing, scheduling, gain limits and node release. Verify browser playback and preserve listening evidence separately.                 |
| Documentation             | Update relevant source/spec/status links, test evidence and 12-CHANGELOG. Keep historical observations dated and planned work labelled.                                                                                                              |

Use TypeScript with existing aliases (`@/` for src and local relative imports
where appropriate), PascalCase components with co-located SCSS, named domain
exports and repo-style tests. Separate typed data and visual ownership. Avoid
silent corrections of invalid numeric or musical data. Present a diagnostic for
unsupported views and reject stale or invalid mutations at the boundary. Review
current scoping, error/cancellation contracts and existing tests before changing
an engine or store. Retain offline operation and avoid new dependencies without
approval. Codex is reserved for the final comprehensive audit after Stage 17.
