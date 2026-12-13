# Legendary Adventurers — agent instructions

## Before any work
Read the applicable authoritative documents before planning or editing:
- [Root AGENTS.md](../../AGENTS.md): mandatory repository entry point and scope boundary.
- This file (`AGENTS.md`): engineering, execution, testing, deployment and reporting rules.
- [PRODUCT_GUIDANCE.md](PRODUCT_GUIDANCE.md): adventure design, enjoyment, puzzle quality and product QA.
- [ADVENTURE_EVALUATION_RUBRIC.md](ADVENTURE_EVALUATION_RUBRIC.md): original weighted, child-centered adventure evaluation rubric (for design and product audits).
- [ARCHITECTURE.md](ARCHITECTURE.md): code structure, rendering tiers, state lifetime and compatibility.
- [UI_DESIGN_SPEC.md](UI_DESIGN_SPEC.md): UI components, sizing, selection and interaction contracts.
- [Family progress sync](../../docs/family-progress-sync.md): sync behavior, authentication, recovery and diagnostics (when touching progress or sync).
- [Adventurers CI](../../docs/adventurers-ci.md): CI infrastructure and validation (when touching tests or release checks).

Inspect current `main` and relevant code. Latest explicit owner decisions supersede historical notes; [OWNER_POLISH_NOTES.md](OWNER_POLISH_NOTES.md) and `reference/` records are historical context, not active assignments.

## Engineering and execution
- **Simplicity:** Prioritize maintainability, reuse existing implementations and prefer removing code over introducing abstractions. Keep a static dependency-free game, shared declarative definitions, pure validators and shared renderers. No custom DOM reconciliation, speculative frameworks or adventure-ID-specific overrides.
- **Practicality:** Add complexity only for concrete requirements or risks. Fix shared root causes; do not broaden assignments into unrelated cleanup. If a material product choice is ambiguous, present 2–3 options; otherwise proceed autonomously.
- **Efficiency:** Inspect relevant code and diffs selectively, avoid redundant reads and large outputs, avoid extensive planning when clear, and keep progress updates concise.
- Preserve unrelated content, stable IDs, profiles and earned credit. Substantial approved redesigns reset only affected adventures. UI polish never resets credit. Temporary attempts are memory-only.
- **Regression-prevention comments:** For every bug fix or behavior correction, add or update a concise code comment immediately above the relevant implementation explaining the intended behavior, invariant or reason for the fix, so future edits do not reintroduce the issue. State why or what must remain true, not merely what the code does. Keep comments short, update existing comments instead of duplicating them, and reference the authoritative contract when useful. Comments complement targeted regression tests; they do not replace them.
- **Single-source documentation:** Keep one authoritative document per contract and link to it elsewhere. Whenever an approved requirement changes, update its authoritative document in the same PR and remove superseded or contradictory instructions instead of accumulating amendments.

## PR, deployment and reporting
- **Testing:** Create the PR directly after implementation, rely on GitHub CI and resolve failed checks. Run targeted local tests only when necessary. Preserve meaningful Node solvability/content checks, WebKit core and Chromium smoke coverage. Test computed geometry and behavior rather than arbitrary pixel sizes. Screenshots are optional for diagnosing specific issues; no exhaustive matrices or duplicate full local CI.
- **Deployment:** Merge automatically after all required checks pass, without manual review or waiting for owner approval. Confirm successful deployment. Never bypass failed checks or branch protection.
- **Reporting:** Provide the PR link, deployment status and a few short bullet points of significant changes. Mention outstanding issues only if any exist, including essential verification not performed. Omit CI results, command logs and detailed implementation explanations. Distinguish browser emulation from physical device testing.

## Core contracts
- Fun first, meaningful reasoning, free retries, one star per completed scene, forward gameplay and no answer leakage. See product and UI guidance.
- Four-tier rendering and memory-only challenge lifecycle: preserve state and viewport during ordinary updates and rotation; see architecture.
- Event-driven cloud earned credit only, compatible scene-ID union, cloud-first destructive replacements, generation and SHA protection. No polling or scheduled retries.
- Never request or commit real credentials, PINs, private exports or family progress records. Use synthetic data; never weaken security controls.
