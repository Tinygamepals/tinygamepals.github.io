# Legendary Adventurers

## Product and architecture
- Read ARCHITECTURE.md for current runtime boundaries and paused-work references.
- P0 is complete. Consolidate only explicitly approved adventures; keep other mergers and the listening pilot paused.
- Keep unrelated adventures and saved progress unchanged when making targeted product improvements.
- Keep a static dependency-free game: one app.js controller and shared gameplay shell.
- Reuse the pure math engines and existing renderers; no framework or speculative abstraction.
- Author scenes declaratively; avoid adventure-specific branches in controllers or persistence.
- Use stable active adventure/scene IDs and registered components. Retired adventure IDs are not redirected.
- Keep linear stories, free retries, one star per completed scene and the existing difficulty vocabulary.

## Progress
- P0 authorizes a one-time reset when introducing progress v2; tell the parent clearly.
- One v2 record per profile; preserve profile IDs/names and leave old v1 bytes unused.
- Completed scene IDs are the sole completion truth. Cursor and puzzle state do not award credit.
- Bind writes to the profile selected on page load. Keep unrelated games and profiles isolated.
- Preserve normalized active-adventure progress with generic validation and adventure/scene versions. Do not add adventure-specific consolidation transfers, migration markers or historical save conversion. Redesign resets must remain scoped to the affected adventure or scene.
- Keep normal save/reload/reset, profile controls, current single-profile file transfer and manual completion.

## Gameplay and UI
- Keep meaningful independent reasoning; no answer leaks, automatic deductions or correctness hints.
- Preserve natural experimental feedback, raw numeric/code entry and leading zeros.
- Hints are requested and progressive. Speech reads only visible/revealed information.
- Use one active scene lifecycle for timers and speech; cancel on leave/reset/profile change.
- Reuse shared typography, panels, navigation and component controls. Do not redesign the game.
- Keep touch targets and readable geometry on representative iPhone/iPad viewports.
- Preserve useful Undo, physical/creative activities and non-mutating solved-board inspection.

## Validation and release
- Run focused checks during development; use Node math/content checks and representative browser flows.
- CI: full pure Node checks, streamlined WebKit core and a small Chromium smoke subset in parallel.
- No exhaustive consumer/viewport matrices, historical pixel fixtures or duplicated all-adventure playthroughs.
- Keep the built-in Node runner and Python Playwright. Measure budgets; do not remove essential behavior to meet them.
- Merge independently safe increments directly when appropriate gates pass. Verify the published revision.
- Distinguish browser emulation/WebKit from physical Apple-device verification.

## Permanent communication requirements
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
