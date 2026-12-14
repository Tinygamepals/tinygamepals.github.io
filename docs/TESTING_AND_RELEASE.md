# Repository testing and release

## PR, deployment and reporting
- **Testing:** Create the PR directly after implementation, rely on GitHub CI and resolve failed checks. Run targeted local tests only when necessary. Preserve meaningful pure rules/content checks and representative browser coverage. Test computed geometry and behavior rather than arbitrary pixel sizes. Screenshots are optional for concrete visual issues; no exhaustive matrices or duplicate full local CI.
- **Deployment:** Merge automatically after all required checks pass, without manual review or waiting for owner approval. Confirm successful deployment. Never bypass failed checks or branch protection.
- **Reporting:** Provide the PR link, deployment status and a few short bullet points of significant changes. Mention outstanding issues only if any exist, including essential verification not performed. Omit CI results, command logs and detailed implementation explanations. Distinguish browser emulation from physical device testing.

- For browser games, prioritize representative iPhone/iPad layouts and WebKit/Chromium coverage where applicable. Match test scope to affected behavior; preserve existing game-specific suites. Use lightweight checks for documentation-only changes when supported by CI, without bypassing required contexts.
- Add targeted regression tests for corrections and verify actual deployment when accessible. Explicit owner release holds and game-specific playtest gates override automatic release; never bypass checks.
- Run `python3 scripts/check_guidance.py` for documentation entry points and local Markdown links.

## Required CI gate
Use the single `Repository CI` required status check (workflow `CI`, GitHub Actions source). Keep strict up-to-date branch enforcement disabled. The workflow starts on every PR, scopes individual suites by changed paths (including renamed paths), and fails closed when applicable jobs fail, cancel or unexpectedly skip. Unknown/shared changes run all suites. Keep scope dependencies current when adding games, tests or shared assets. Retain detailed jobs for debugging; do not require each one in Settings. After the gate first reports successfully, add it to the Main ruleset before removing legacy required contexts. Do not bypass checks during migration.

Use short game-prefixed CI job names, e.g. `Adventurers / validate` and `Adventurers / browser (webkit)`; keep repository-wide `plan` and `Repository CI` separate. The GitHub UI adds the `CI /` workflow prefix automatically.

## Pages publishing
Use Settings → Pages → Build and deployment → Source → GitHub Actions (one-time owner setup). `Deploy Pages` builds a fresh public artifact from main, regenerates the game catalog, fingerprints static asset references and deploys without committing generated hashes. `Pages / asset fingerprinting` runs on every PR and is included in `Repository CI`. After merge verify the Deploy Pages run and live game. Legacy branch publishing does not execute fingerprinting; do not remove legacy version references until Actions publishing is active. The catalog workflow skips its legacy build request when Pages uses Actions.
