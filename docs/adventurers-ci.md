# Legendary Adventurers CI

## Runtime and coverage

The runner is pinned to `ubuntu-24.04`. Browser jobs use the official Playwright Python `v1.62.0-noble` image, pinned by digest, with its matching `playwright==1.62.0` driver. The image includes browsers and system packages: jobs do not run apt or `playwright install`. Node validation uses Node 22.16.0.

CI runs all discovered `test_*.py` suites in one process per browser for full WebKit coverage plus the Chromium smoke subset (selected via `--smoke`). One static server, Playwright connection and browser are shared; **each test still creates and closes a fresh browser context and page**, preserving profile/storage isolation. Existing focused unittest commands also work without the shared runner.

```bash
# Normal development: choose the relevant suite or test.
GAME_BROWSER=webkit python -m unittest discover -s tests/legendary-adventurers -p test_pirate.py -v
# Complete browser validation; --list reports the selected test IDs.
GAME_BROWSER=webkit python scripts/run_adventurers_browser.py
GAME_BROWSER=chromium python scripts/run_adventurers_browser.py --smoke
node --test tests/legendary-adventurers/*.test.cjs tests/ci/*.test.cjs
```

## Superseded runs and exact-tree reuse

Concurrency is grouped by workflow and PR number (or branch for non-PR events). New runs cancel only superseded validation of that PR/branch, not unrelated PRs.

PR validation always runs the complete required checks. Node/build validation uploads a tiny proof of the **actual checked-out Git tree**, run ID and PR head. A subsequent main push may reuse it only when:

- It is the associated merged PR commit directly following the push's previous head.
- The same repository's matching PR workflow run completed successfully, including both browser jobs.
- Its nonexpired proof matches the run, PR head and exact main Git tree.

The merge's SHA alone is insufficient: PRs test synthetic merge commits, whose trees must match. Failed/cancelled runs, mismatches, missing/expired artifacts, API errors, direct pushes and manual runs receive full validation. The guard has failure-path regression tests. No multi-record cache or external service is introduced.

## Historical CI benchmarks (PRs #97–#100)

Historical GitHub Actions timestamps measured at `main` after PR #99 (when the suite held 43 WebKit tests and two Chromium smoke tests). Times are seconds, rounded to API timestamp precision. Queue is workflow queue plus WebKit job queue; Setup is elapsed time before browser tests excluding that queue, including orchestration/checkout and container startup.

| Run | Queue | Setup | Dependency install | Browser tests | Total |
| --- | ---: | ---: | ---: | ---: | ---: |
| [PR #97](https://github.com/Tinygamepals/tinygamepals.github.io/actions/runs/47944310149) | 630 | 40 | 33 | 116 | 789 |
| [PR #98](https://github.com/Tinygamepals/tinygamepals.github.io/actions/runs/47947121612) | 2 | 484 | 477 | 101 | 590 |
| [PR #99](https://github.com/Tinygamepals/tinygamepals.github.io/actions/runs/47949295047) | 3 | 402 | 396 | 116 | 524 |
| [Optimized PR #100](https://github.com/Tinygamepals/tinygamepals.github.io/actions/runs/47953631789) | 3 | 41 | 2 (driver only) | 79 | 126 |

In that baseline measurement, the optimized WebKit container initialized in **23s**, matching Python driver installation took **2s**, browser tests took 77.47s (0.60s server/browser setup), and total elapsed CI time dropped from 524–590s to **126s** (76–79% less). Local VFS Docker validation is not substituted for hosted runner timing measurements.
