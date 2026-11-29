# Legendary Adventurers maintenance

Preserve the existing 18 campaign definitions, stars, imported Phoenix challenge,
seeded generator outputs, features and versioned adventure saves. Add optional
content without replacing existing puzzles or gating story completion.

Read these original incremental-pack documents before extending the bonus rooms:

- [Integration](reference/kangaroo/INTEGRATION.md)
- [Younger puzzle inspiration](reference/kangaroo/PUZZLE_INSPIRATION.md)
- [Younger specifications](reference/kangaroo/BONUS_PUZZLES.json)
- [Advanced design](reference/kangaroo/ADVANCED_DESIGN.md)
- [Advanced specifications](reference/kangaroo/ADVANCED_PUZZLES.json)

The JSON files are authored specifications, not trusted validators or workbook
art. Create original prompts and interactive diagrams. Keep stable IDs; never
silently overwrite a different registered definition. New mechanics/instances
must pass bounded deterministic solving, equivalent-answer checks, reset/undo,
progressive hints and mobile interaction tests before enabling them. Unknown or
invalid adapters stay disabled. Use one shared difficulty vocabulary throughout adventures and bonus rooms:
Explorer, Adventurer, Expert 🔥, Legendary 🔥🔥. Difficulty is independent of stars. No retry penalties; support solo,
mixed-age cooperation, labeled symbols and tap alternatives to dragging.

Run the engine, generator, app, bonus, and bonus-app Node suites plus
`scripts/build_adventurers.mjs`. Mobile Chromium/WebKit tests run in the
`Legendary Adventurers tests` GitHub Actions workflow. Report unexecuted checks
accurately. Keep bonus progress isolated from the adventure storage key.
