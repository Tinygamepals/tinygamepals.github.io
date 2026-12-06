> Archived design reference. Current runtime, persistence, scope and release requirements are in [ARCHITECTURE.md](../../ARCHITECTURE.md) and AGENTS.md. Historical migration requirements and implementation sequences below are superseded by P0. Remaining content work stays paused.

# Math Kangaroo incremental content pack

Apply this pack to the existing Legendary Adventurers project. It contains only the new Math Kangaroo-inspired content from both Level 1–2 and Level 3–4 collections.

## Codex instructions
- Read the four accompanying files and merge the 24 optional puzzle specifications by stable ID into the existing content registry. Do not overwrite existing files or saved progress. Do not replace the current Phoenix challenge.
- Add references to these files to the existing AGENTS.md and README.md as appropriate, preserving local edits.
- Use original interactive artwork and prompts; do not reproduce workbook questions or diagrams. Prioritize playful spatial reasoning, transformations, navigation, deduction and optimization over routine arithmetic.
- Implement Explorer, Adventurer, Expert and Legendary difficulty tiers independently of campaign stars. Keep advanced puzzles optional and support mixed-age cooperation.
- Validate each puzzle with deterministic tests, including equivalent solutions, reset/undo and progressive hints. Fix or disable any invalid or ambiguous instance before release. These specifications are not implemented or comprehensively validated.
- Preserve the existing eight campaigns and their rewards; use new puzzles in bonus rooms, replays and future adventures. No retry penalties.
