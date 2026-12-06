# Legendary Adventurers

[Play the game](https://tinygamepals.github.io/games/legendary-adventurers/)

A static browser adventure collection for elementary-school children. Connected
stories combine visual, spatial, experimental, logic, memory and creative puzzles.
The catalog uses shared difficulty labels, requested hints,
free retries, read aloud and touch-friendly controls.

Up to three local profiles keep separate progress. Help contains current-profile
file import/export and manual completion tools. Saves stay in the browser; use
export to transfer or back up progress. P0 uses a new v2 save record and intentionally resets adventure progress once.
Profile names and IDs remain; old v1 saves are left untouched and unused.

## Local development

From the repository root, run `python -m http.server 8000`, then open
`http://localhost:8000/games/legendary-adventurers/`. No install or bundler is needed.
Use a disposable browser profile for development to protect personal saves.

## Tests

Run all automatically discovered Node suites:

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

The existing GitHub Actions workflow runs Node, static-build and both browser
checks. Run focused methods during development; CI is the release gate.
WebKit emulation does not replace physical iPad Safari testing.

## Deployment

GitHub Pages serves the repository's static files at their existing paths. Merge
tested changes to main, let Pages finish, then verify the live revision. The build
command validates JavaScript and referenced assets and copies this game directory
to the output directory; it does not bundle or alter runtime files. Update affected
asset query versions in HTML entry points when publishing runtime changes.

## Engineering references

- [Architecture and storage](ARCHITECTURE.md)
- [Maintenance guidance](AGENTS.md)
- [Content curation plan](CONTENT_CURATION_PLAN.md) — proposals, not automatic scope.
- [Fun-first review](FUN_FIRST_REVIEW.md) — historical design findings.

## Current scope

P0 keeps one controller, one gameplay shell and one v2 record per profile. See
[ARCHITECTURE.md](ARCHITECTURE.md) and [AGENTS.md](AGENTS.md) for current requirements.
Remaining mergers and the listening pilot are paused for product review. Their
unfinished work is preserved separately on `wip/all-mergers-paused-after-beta`.
