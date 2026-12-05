# Legendary Adventurers engineering guidance

## Scope and architecture
- Implement the supplied product specification; avoid unrelated refactors.
- Keep the static, dependency-free browser game and its two puzzle engines.
- Do not introduce frameworks, inventories, branching or new progression systems.
- Read [ARCHITECTURE.md](ARCHITECTURE.md) for module and storage boundaries.
- Prefer shared renderers and configuration over adventure-specific engine code.
- Preserve enjoyable content unless the current task explicitly changes it.
- Keep reflection replacements audit-only until individually approved.

## Stable identities and content
- Adventure IDs, scene IDs and room IDs are permanent save identities.
- Reasoning IDs come from the explicit roomAdventureIDs map, never array positions.
- Validate new mappings; do not reuse retired IDs or silently rename checkpoints.
- Preserve display metadata, URLs, ordering, ratings and icons unless requested.
- Retired adventures 29 and 36 resolve to 24; retain their migration mappings.
- Catalog display metadata is separate from internal puzzle and scene titles.
- Preserve original campaign definitions; runtime adapters provide targeted changes.
- Keep linear progression and the shared difficulty vocabulary:
  Explorer, Adventurer, Expert 🔥 and Legendary 🔥🔥.
- Counts of adventures or available stars are not design targets.

## Progress and profiles
- Support up to three browser-local profiles; p1 retains legacy storage keys.
- Namespace p2/p3 records and bind writes to the page's selected profile.
- Preserve earned rewards, completed checkpoints, partial answers, hints and Undo.
- Display one star per earned challenge; retain legacy weighted ledger values.
- Never overwrite an unreadable save with blank progress or guess missing data.
- Keep main progress and reasoning-board records isolated.
- A migration must back up exact source bytes, validate and verify writes.
- Roll back failed changes and keep a recoverable backup if rollback fails.
- Invalidate stale tabs after import, deletion or destructive migration.
- Never grant new challenge credit merely because an adventure expanded.
- Stable scene mappings must cover removed, merged and reordered content.
- Preserve v1/v2 progress-file compatibility and unselected profiles.
- Import previews must identify destination names and replacement scope.
- Manual completion edits change credit, not puzzle solutions.
- Reset/delete/import confirmations must retain their existing scope.
- Domain recovery reads the old origin without modifying its records.

## Puzzle reasoning and interaction
- Hints are requested, progressive and strategy-oriented; never fill answers.
- No solution, reveal, repair shortcut, per-cell correctness or automatic deduction.
- Preserve natural experimental feedback such as weighing or jug water levels.
- Check complete predictions/codes instead of revealing correct prefixes.
- Do not calculate a count that the player is asked to work out.
- Keep retries free; do not add penalties or timers unless explicitly required.
- Validate generated instances for solvability and equivalent valid answers.
- Preserve deterministic seeds and existing completed versions of revised puzzles.
- Keep story, instruction and interaction consistent; present each clue once.
- Creative and physical activities may provide variety; retain accessible options.

## Shared UI
- Reuse AdventureUI and shared CSS across both engines; do not merge engines.
- Keep navigation, header, chapter/story, challenge, actions, feedback and hints.
- Choose full-width layouts by puzzle needs, not engine type.
- Use common body typography, spacing, panel and button classes.
- Keep controls next to the objects they manipulate and preserve encoded colors.
- Same-unit puzzle objects must use the same visual scale.
- Preserve DOM IDs, native form association, event handlers and accessible states.
- Retain readable solved boards and supported non-mutating view controls.
- Use one numeric input for simple answers; object controls may add/remove objects.
- Preserve leading-zero codes, expression entry and specialized grid controls.
- Do not add Undo/reset capabilities to mechanics without existing support.
- Keep touch targets usable, board geometry accurate and overflow contained.
- Suppress double-tap zoom with touch-action; preserve pinch zoom and scrolling.

## Validation and publication
- Run `node --test tests/legendary-adventurers/*.test.cjs` from repository root.
- Run `node scripts/build_adventurers.mjs` and targeted browser regressions.
- Chromium/WebKit browser coverage is in the existing Actions workflow.
- Test affected reset, Undo, hints, reload, solved and saved-progress paths.
- Test phone/tablet layout for interaction or rendering changes.
- Distinguish browser WebKit testing from physical iPad Safari verification.
- Keep changes incremental; no whole-repository formatting pass.
- After appropriate tests pass, merge and publish directly as authorized.
- Verify the published revision; report failures or unexecuted checks accurately.
- Return brief changes, tests, known issues and PR link.
- No screenshots, formal QA packages or separate approval unless requested.
