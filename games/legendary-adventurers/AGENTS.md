# Legendary Adventurers — agent instructions

## Before any work
Read the applicable authoritative documents before planning or editing:
- [Root AGENTS.md](../../AGENTS.md): mandatory repository entry point and scope boundary.
- Follow the repository-wide engineering, UI, product and release guidance linked from root AGENTS.md; this file adds only local contracts.
- [PRODUCT_GUIDANCE.md](PRODUCT_GUIDANCE.md): adventure design, enjoyment, puzzle quality and product QA.
- [ADVENTURE_EVALUATION_RUBRIC.md](ADVENTURE_EVALUATION_RUBRIC.md): original weighted, child-centered adventure evaluation rubric (for design and product audits).
- [ARCHITECTURE.md](ARCHITECTURE.md): code structure, rendering tiers, state lifetime and compatibility.
- [UI_DESIGN_SPEC.md](UI_DESIGN_SPEC.md): UI components, sizing, selection and interaction contracts.
- [Family progress sync](../../docs/family-progress-sync.md): sync behavior, authentication, recovery and diagnostics (when touching progress or sync).
- [Adventurers CI](../../docs/adventurers-ci.md): CI infrastructure and validation (when touching tests or release checks).

Inspect current `main` and relevant code. Latest explicit owner decisions supersede historical notes; [OWNER_POLISH_NOTES.md](OWNER_POLISH_NOTES.md) and `reference/` records are historical context, not active assignments.

## Local contracts
- Keep the static dependency-free runtime, shared declarative definitions, pure validators and shared renderers. No adventure-ID-specific overrides.
- Preserve stable adventure/scene IDs, profiles and earned stars. Follow the [adventure progress invalidation contract](ARCHITECTURE.md#adventure-progress-invalidation): structural chapter changes require whole-adventure version bumps; content-only changes preserve credit. Temporary attempts are memory-only.
- Preserve Node solvability/content tests, WebKit core and Chromium smoke coverage; see the local CI guide.
- free retries, one star per completed scene, forward gameplay and no answer leakage. See product and UI guidance.
- Four-tier rendering and memory-only challenge lifecycle: preserve state and viewport during ordinary updates and rotation; see architecture.
- Event-driven cloud earned credit only, compatible scene-ID union, cloud-first destructive replacements, generation and SHA protection. No polling or scheduled retries.

- Before changing a puzzle, read its authoritative source file linked in PRODUCT_GUIDANCE.md. Keep all puzzle-specific difficulty, canonical UI template, layout, interaction, validation and exceptions together in comments beside the shared definition/validator. Do not split specifications between activity and UI files, duplicate them in Markdown, or put shared contracts into adventure content files. Update the authoritative comments, executable rules and regression tests in the same PR. UI_DESIGN_SPEC.md contains universal standards; PRODUCT_GUIDANCE.md is a brief family directory. If no approved tier contract exists, do not invent one.

- Adventure rating is the only authored difficulty. Board registry derives the effective tier from active room ownership; unreferenced bank entries carry no tier. Do not add puzzle difficulty overrides. Validate published configurations against their adventure's approved family contract; do not invent contracts for unaudited families.
