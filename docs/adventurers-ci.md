# Legendary Adventurers CI

## Runtime and coverage

The runner is pinned to `ubuntu-24.04`. Browser jobs use the official Playwright Python `v1.62.0-noble` image, pinned by digest, with its matching `playwright==1.62.0` driver. The image includes browsers and system packages: jobs do not run apt or `playwright install`. Node validation uses Node 22.16.0.

The same 43 WebKit tests and two Chromium smoke tests remain. Discovery runs all `test_*.py` suites in one process per browser. One static server, Playwright connection and browser are shared; **each test still creates and closes a fresh browser context and page**, preserving profile/storage isolation. Existing focused unittest commands also work without the shared runner. No puzzle assertions or waits have been removed.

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

## Benchmarks

GitHub Actions timestamps, measured on the actual unchanged game/test content at main after PR #99. Times are seconds, rounded to API timestamp precision. Queue is workflow queue plus WebKit job queue. Setup is elapsed time before browser tests excluding that queue, including orchestration/checkout and container startup. Total is the complete workflow elapsed time; cleanup/status propagation accounts for the small remainder.

| Run | Queue | Setup | Dependency install | Browser tests | Total |
| --- | ---: | ---: | ---: | ---: | ---: |
| [PR #97](https://github.com/Tinygamepals/tinygamepals.github.io/actions/runs/47944310149) | 630 | 40 | 33 | 116 | 789 |
| [PR #98](https://github.com/Tinygamepals/tinygamepals.github.io/actions/runs/47947121612) | 2 | 484 | 477 | 101 | 590 |
| [PR #99](https://github.com/Tinygamepals/tinygamepals.github.io/actions/runs/47949295047) | 3 | 402 | 396 | 116 | 524 |
| [Optimized PR #100](https://github.com/Tinygamepals/tinygamepals.github.io/actions/runs/47953631789) | 3 | 41 | 2 (driver only) | 79 | 126 |

The optimized WebKit container initialized in **23s**, and its matching Python driver installed in **2s**; there was no OS/browser installation. The 43-test runner reported 0.60s of shared server/browser initialization and 77.47s executing tests (79s for the full CI test step). Chromium retained its two smoke tests. Node correctness/policy tests and the static build remained separate and parallel. Total elapsed time fell from 524–590s in PRs #98–#99 to **126s** (76–79% less).

Queue availability remains controlled by GitHub; concurrency reduces avoidable demand but cannot guarantee a queue bound. The first optimized run’s four jobs all succeeded. After merge, verify that the plan job cites the successful exact-tree PR proof and skips redundant heavy jobs; unverified/direct-push paths remain covered by the guard tests.

Local supporting measurement: the official image cold-pulled in 35.03s. This workspace's rootless Docker VFS could not start it within the workspace disk quota; only that task's image was removed afterward. Actual container startup is measured on the hosted runner instead. The shared local WebKit process ran all 43 tests in 106.85s, with server/browser setup of 0.71s. These local timings are not substituted for hosted-run measurements.
