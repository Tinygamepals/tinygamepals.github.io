# Repository testing and release

## PR, deployment and reporting
- **Testing:** Create the PR directly after implementation, rely on GitHub CI and resolve failed checks. Run targeted local tests only when necessary. Preserve meaningful pure rules/content checks and representative browser coverage. Test computed geometry and behavior rather than arbitrary pixel sizes. Screenshots are optional for concrete visual issues; no exhaustive matrices or duplicate full local CI.
- **Deployment:** Merge automatically after all required checks pass, without manual review or waiting for owner approval. Confirm successful deployment. Never bypass failed checks or branch protection.
- **Reporting:** Provide the PR link, deployment status and a few short bullet points of significant changes. Mention outstanding issues only if any exist, including essential verification not performed. Omit CI results, command logs and detailed implementation explanations. Distinguish browser emulation from physical device testing.

- For browser games, prioritize representative iPhone/iPad layouts and WebKit/Chromium coverage where applicable. Match test scope to affected behavior; preserve existing game-specific suites. Use lightweight checks for documentation-only changes when supported by CI, without bypassing required contexts.
- Add targeted regression tests for corrections and verify actual deployment when accessible. Explicit owner release holds and game-specific playtest gates override automatic release; never bypass checks.
- Run `python3 scripts/check_guidance.py` for documentation entry points and local Markdown links.

## Required repository gate
The stable required GitHub check is **Repository CI**, emitted for every pull request by the existing Adventurers workflow (the orchestrator). It aggregates the Adventurers plan/build/browser jobs, game shelf, Mafia, Number & Word Detective (including letter variants), and repository guidance reusable workflows. Detailed suite checks remain visible. Preserve the existing Adventurers exact-tree main-push reuse and verified unrelated-PR scope skip. All other required suites must succeed; failures, cancellations and unexpected skips fail the gate. No workflow-level PR path filters on the orchestrator.

When adding a game or validation suite, wire it into the orchestrator and the gate's dependency/result checks in the same PR. Never create an untracked parallel PR validation workflow. Keep the check name stable. Avoid duplicate PR triggers on called workflows; preserve standalone push/manual runs where appropriate.

Repository owner setup: Settings → Rules → Rulesets → Main → Require status checks to pass. Add Repository CI (GitHub Actions) and enable requiring branches to be up to date before merging. Keep existing required checks until the new gate is available and verified; then remove redundant Adventurers contexts. Keep pull requests required, zero approvals if desired, and no bypass actors. Never merge a failing gate.
