> Archived design reference. Current runtime, persistence, scope and release requirements are in [ARCHITECTURE.md](../ARCHITECTURE.md) and AGENTS.md. Historical migration requirements and implementation sequences below are superseded by P0. Remaining content work stays paused.

# Legendary Adventurers — product specification
A cooperative, family-friendly interactive story game for children playing together on one shared device. A narrator presents a fictional adventure, puzzles, choices and real-world teamwork tasks. Players earn stars, rescue characters and unlock secret endings. Build a reusable engine, not eight hardcoded screens.

## Core loop
Narrate scene → present challenge → accept group answer → validate → offer graduated hints or retry → award progress once → advance. Incorrect answers and hints do not cost stars by default. Never punish players for an invalid puzzle; offer a repair/bypass and record the defect. Keep suspense playful, with funny animal companions and non-graphic peril. Use English, clear short instructions and positive feedback. Players can type answers or use touch controls. Physical tasks are self-reported, never require camera access.

## Scope and provenance
Eight campaigns are reconstructed from the available conversation context, not a verbatim transcript. Earlier rounds are only partially preserved; unknown puzzle prompts, exact reward allocations and missing story transitions are explicitly marked for authoring. Do not represent new content as historical. Campaign 8 is in progress at the Phoenix code. Earlier campaigns are completed. The proposed implementation architecture is new, not a historical requirement.

## Acceptance criteria
- All eight campaigns selectable; completed history and current campaign can be imported.
- Puzzle engine supports arithmetic, sequences, logic, memory, grid rotation, jug pouring, keypad, choice, physical teamwork, and narrative decisions.
- Every puzzle has a verified solution, hints, accessible controls and a retry path.
- State survives refresh; rewards are idempotent; campaign totals reconcile.
- No external AI or account required for the initial playable version. Optional generated campaigns must pass validation before publishing.
