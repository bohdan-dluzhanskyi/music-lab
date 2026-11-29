# Testing and Verification

This handover reuses published and working-tree evidence. Tests, browser,
audio and performance runs were not repeated. The current technical baseline
is **287 tests in 41 files**, including the 271 accepted 11E tests. Refer to
the [checkpoint](07-CURRENT-STATE.md) and [11F evidence](../specs/003-interactive-score-editing/verification.md).

## Commands and source organization

Vitest runs domain, engine, store and integration specs under [src/tests](../src/tests).
The [Code Map](03-CODE-MAP.md) indexes all suites, test names, imports and fixtures.
The three shared suites of fixtures are `pianoGrandStaff.ts`,
`notationTablatureSync.ts` and `interactiveScoreEditing.ts` in
[src/tests/fixtures](../src/tests/fixtures). Vite supplies the alias resolution
through [vite.config.ts](../vite.config.ts), and [tsconfig.json](../tsconfig.json)
references app and Node configs. ESLint uses the flat [eslint.config.js](../eslint.config.js).
The [package manifest](../package.json) declares dev, preview, lint, build,
format/check, Vitest watch, run and coverage.

```sh
npm run lint
npx --no-install tsc -b
npm run test:run
npm run build
git diff --check
npm run preview -- --host 127.0.0.1 --port 4174 --strictPort
```

For future work, run targeted Vitest suites first and preserve existing
assertions. Close a stage only after required full technical, browser and
audio evidence. Review both unstaged and staged whitespace and explicitly
check untracked specification files before staging. Build warnings and known
debt are separate from pass/fail gates.

## Manual acceptance workflow

1. Record exact revision, file changes, browser/version, viewport and fixture.
   Use isolated browser storage. Test relevant 850/1440 desktop layouts,
   pointer and keyboard, reduced motion, clipped regions, and stale layouts.
2. Compare canonical values before/after edits, history and reload. Preserve
   exact frequency, timing and IDs. Use the 11F traceability matrix for every
   functional requirement, scenario and criterion that applies.
3. For offline production, allow loopback only, disable cache and record
   blocked requests. Exercise load, editing, playback and reload.
4. Audio evidence has three parts. Log scheduling/Hz and ownership first,
   measure a signal separately, and obtain human listening independently.
   Verify cancel, lock, sustained Seek and resumed snapshot. Windowed RMS
   cannot establish sample-level timing or prove all glitches absent.
5. At 8/64/256 bars separately observe draft, selection and cursor windows.
   Count preparations, drawings, storage writes, seeks, scroll decisions,
   playback starts and attacks. Measure committed edit and rapid undo separately.
   Report workload shape and runtime. Maintain comparisons rather than imposing
   a new budget.

## 11F owner listening

The original [checklist](acceptance/music-lab-11f-owner-listening.md) and
[fixture](acceptance/music-lab-11f-owner-fixture.json) are copied unchanged.
The historical checklist reads the fixture from /tmp. After extracting the
handover, either copy the JSON there or replace that filename in the shell
command with the extracted fixture path. Use the isolated Chrome profile
described in the checklist. Inspect the generated console command and run it
only at the local preview origin in that profile. Record PASS/FAIL per item
and differences heard. The owner completed all eight checks on 2026-11-29
with no remarks. The final ESLint, TypeScript, 287-test Vitest, production
build and Git whitespace run passed.

The archived [11D](../specs/001-piano-grand-staff/verification.md),
[11E](../specs/002-notation-tablature-sync/verification.md) and
[11F](../specs/003-interactive-score-editing/verification.md) reports describe
specific past acceptance. Temporary scripts, logs, screenshots, recordings
or browser profiles referenced by old reports are not part of the archives.

For a narrow rerun use `npm run test:run -- src/tests/FILE.test.ts`.
`npm test` is the interactive watch command and `npm run test:coverage`
writes coverage locally. Use `npm run format:check` to inspect formatting
and apply formatting edits only to in-scope files.
