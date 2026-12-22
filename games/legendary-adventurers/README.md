# Legendary Adventurers

[Play the game](https://tinygamepals.github.io/games/legendary-adventurers/)

A static browser adventure collection for elementary-school children. Connected
stories combine visual, spatial, experimental, logic, memory and creative puzzles.
The catalog uses shared difficulty labels, requested hints, free retries, read
aloud and touch-friendly controls.

Up to three local profiles keep separate progress in the browser. Help contains
current-profile file import/export and manual completion tools. Use export to
back up or transfer progress between browsers.

## Local development

From the repository root, run `python -m http.server 8000`, then open
`http://localhost:8000/games/legendary-adventurers/`. No install or bundler is needed.
Use a disposable browser profile for development to protect personal saves.

## Tests

Run all automatically discovered Node suites and the static build check:

```sh
node --test tests/legendary-adventurers/*.test.cjs
node scripts/build_adventurers.mjs /tmp/legendary-adventurers-build
```

Browser tests require Python and Playwright (the version is pinned in Actions):

```sh
pip install playwright==1.62.0
python -m playwright install --with-deps chromium webkit
GAME_BROWSER=chromium python -m unittest discover -s tests/legendary-adventurers -p test_bonus_mobile.py -k smoke -v
GAME_BROWSER=webkit python -m unittest discover -s tests/legendary-adventurers -p test_bonus_mobile.py -v
```

The GitHub Actions workflow runs Node, static-build and both browser checks.
Use GitHub PR CI as the release gate; run focused local checks only when necessary.
WebKit emulation does not replace physical iPhone/iPad Safari testing.

## Deployment

GitHub Pages serves the repository's static files at their existing paths. Merge
tested changes to `main`, let Pages finish, then verify the live revision. The
build script validates JavaScript and referenced assets and copies runtime files
to the output directory without bundling or altering them, excluding
development-only markdown files and `reference/`. Update affected asset query
versions in HTML entry points when publishing runtime changes.

## References

- [Architecture and storage](ARCHITECTURE.md)
- [Agent entry point and engineering workflow](AGENTS.md)
- [Product guidance](PRODUCT_GUIDANCE.md)
- [UI design contracts](UI_DESIGN_SPEC.md)
- [Firebase profile and sync contract](firebase_migration_design.md)
- [CI guidance](../../docs/adventurers-ci.md)
- Historical adventure records are preserved in `reference/` (`ADVENTURES.md`,
  `PUZZLES.json`, `GAME_STATE.json`).

## Attribution

The reusable board puzzle library (`board-puzzles.js`, `board-engine.js`,
`board-registry.js`, `board-ui.js`) is inspired by problem types from the Think
Academy 2025 Math Kangaroo Level 1–2 and Level 3–4 collections. All prompts,
game mechanics, story framing and SVG artwork are original; no workbook text or
diagrams are reproduced.
