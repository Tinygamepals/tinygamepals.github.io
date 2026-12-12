# Legendary Adventurers

## Product and architecture
- Read [ARCHITECTURE.md](ARCHITECTURE.md) for runtime boundaries, module roles and authoring contracts.
- Keep unrelated adventures and saved progress unchanged when making targeted improvements.
- Keep a static, dependency-free game: one `app.js` controller and shared gameplay shell.
- Reuse pure puzzle engines (`engine.js`, `board-engine.js` and shared activity modules) and existing renderers; no framework or speculative abstraction.
- Author each complete adventure declaratively in `adventures/<stable-id>-<title>.js`; maintain catalog order in the lightweight `adventure-content.js` aggregator and board puzzle records in `board-puzzles.js`; avoid adventure-specific or puzzle-ID overrides in controllers, registries or persistence.
- Use stable active adventure/scene IDs and registered components. Retired adventure IDs are not redirected.
- Keep linear stories, free retries, one star per completed scene and the existing difficulty vocabulary.

## Progress
- Store one v2 progress record per profile; preserve profile IDs and names.
- Completed scene IDs are the sole completion truth. Cursor and puzzle state do not award credit.
- Bind writes to the profile selected on page load. Keep unrelated games and profiles isolated.
- Preserve normalized active-adventure progress with generic validation and adventure/scene versions. Do not add adventure-specific consolidation transfers, migration markers or historical save conversion. Redesign resets must remain scoped to the affected adventure or scene.
- Keep normal save/reload/reset, profile controls, current single-profile file transfer and manual completion.

## Gameplay, puzzle design and UI
- Keep meaningful independent reasoning; no answer leaks, automatic deductions or correctness hints.
- Favor visual, spatial, experimental, logic, memory and creative challenges; avoid routine arithmetic drills, dense word problems and consecutive duplicate mechanics.
- Accept all equivalent valid solutions and certify puzzle definitions with deterministic solvers rather than hardcoding single answers.
- Provide direct, tap-to-place interactive controls with Undo and Reset; never rely on color alone (label symbols and patterns).
- Preserve natural experimental feedback, raw numeric/code entry and leading zeros.
- Hints are requested and progressive, using non-spoiler strategies. Never penalize retries or add gameplay timers.
- Speech reads only visible/revealed information. Use one active scene lifecycle for timers and speech; cancel on leave, reset or profile change.
- Read [UI_DESIGN_SPEC.md](UI_DESIGN_SPEC.md) and inspect shared components before adding UI, restoring adventures or changing puzzle layouts. Reuse shared typography, panels, navigation and component controls; keep touch targets and readable geometry on representative iPhone/iPad viewports.
- Preserve physical/creative activities and non-mutating solved-board inspection.

## Validation and release
- Run focused checks during development; use Node math/content checks and representative browser flows.
- CI runs full pure Node checks, static build verification, streamlined WebKit core suites and a Chromium smoke subset.
- No exhaustive consumer/viewport matrices, historical pixel fixtures or duplicated all-adventure playthroughs.
- Keep the built-in Node test runner and Python Playwright. Measure budgets; do not remove essential behavior to meet them.
- Merge independently safe increments directly when required checks pass, then verify the published revision.
- Distinguish browser emulation/WebKit from physical Apple-device verification.

## Communication
- Keep PR titles short and descriptions concise, using bullets.
- Report meaningful changes, not implementation narratives.
- Omit routine passing tests, successful builds and deployment steps.
- Only report blockers, regressions, skipped essential checks and intentional progress resets.
- Avoid repeating PR descriptions in conversation.
- Keep permanent requirements in repository documentation rather than repeating them in task instructions.
- No screenshots or formal reports unless needed to diagnose a specific issue.

## Product QA
- Usability and enjoyment take priority over historical behavior; removing unnecessary functionality can improve the product.
- Review usability, enjoyment, correctness, simplicity, consistency and maintainability.
- Evaluate story logic, puzzle relevance, instruction clarity, difficulty, answer leakage, visual layout and ending quality as well as technical correctness.
- Challenge children through reasoning, not confusing instructions or controls.
- Keep investigation and source/log searches bounded to the relevant task; do not repeatedly review unrelated content.
- Gameplay moves forward. Focus the chapter heading and scroll to the top on opening, advancing or resetting an adventure; preserve the viewport during ordinary puzzle interactions.

## Optional cloud credit
- Keep cloud disabled until owner-only private-repository provisioning and explicit rollout verification are complete. Never request real tokens/PINs in chat or commit family exports.
- If cloud is enabled, catalog membership/adventure-version changes require an explicit `catalogRevision` compatibility bump; scene-local state versions remain local. Preserve generation fencing and journal-before-credit ordering.
