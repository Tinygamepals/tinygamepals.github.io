# Repository agent entry point

Before planning or editing any game, shared script, documentation or infrastructure, read the repository-wide contracts:

- [Engineering guidelines](docs/ENGINEERING_GUIDELINES.md)
- [UI design specification](docs/UI_DESIGN_SPEC.md)
- [Product guidance](docs/PRODUCT_GUIDANCE.md)
- [Testing and release](docs/TESTING_AND_RELEASE.md)
- [Handoff guidelines](HANDOFF_GUIDELINES.md) when preparing or receiving agent handoffs.

For each affected game, also read its local `games/<slug>/AGENTS.md` and applicable linked documents. Local contracts extend shared rules with game-specific mechanics, architecture, state and release details. Do not impose one game's implementation on another. Shared changes require inspecting affected consumers. Preserve unrelated files.

Every new playable game must include a local AGENTS.md linking back here. Keep one authoritative source per contract.

## Game shelf
Every playable game must follow [the game shelf metadata and UI contract](docs/game-shelf.md). Update local metadata and regenerate the catalog when changing listings.

## Owner review and delivery workflow

- **Browser use:** Do not open or operate a browser without explicit owner approval. If a browser is needed, give the owner instructions to complete the step instead. Automated CI browser tests are unaffected.
- Before proposing or previewing any UI change, inspect the existing code, applicable shared styles, components and comparable screens, even for minor changes. Preserve everything not explicitly requested to change. Identify the closest existing pattern and reuse its layout, controls, styling, and interaction behavior as much as possible. Prefer consistency over novelty; introduce a new pattern only when it significantly improves the user experience, and explain the improvement and why existing patterns are insufficient. Apply this rule to all games and shared experiences.

- Preview user-facing changes before implementation and wait for approval, unless the owner explicitly requests immediate implementation.
- Approved visual designs (e.g., illustrations, diagrams and 3D shapes) are implementation contracts. Reproduce them faithfully and obtain approval before deviating.
- Never present previews in horizontal columns or side-by-side layouts. Stack all design options vertically.
- When the owner asks for UI ideas or design options, default to showing source-grounded visual previews first, with short option labels only. Read the actual challenge definition, renderer, shared styles, and comparable components before preparing previews. Use the real challenge content, including its actual wording, data, artwork, and controls; never substitute generic placeholders or skeleton layouts. For ChatGPT owner-facing previews only, always use the regular native in-chat preview format (standard chat layout, text and cards). Do not use browser rendering or screenshots, embedded HTML/app previews, or SVG-only previews; these do not reliably display in the owner's ChatGPT client. This restriction does not apply to automated browser tests or other development verification. Reproduce existing components and styles faithfully and identify any unverified visual details. If the source content cannot be retrieved, disclose the blocker instead of presenting a generic mockup. Do not precede or accompany the options with proposed adjustment lists, dimensions, or Before → After explanations. Once the owner selects an option or asks what changed, explain the exact changes using a concise Before → After list. Selection alone is not permission to implement unless the owner explicitly approves implementation.
- Keep owner-facing communication concise and change-only. Omit existing behavior and styles that are already correct or unchanged. When explaining a selected option or requested changes, state the exact Before → After (old value, wording or behavior → new value, wording or behavior). When visual previews are needed, stack Before above After vertically, retaining enough surrounding UI to show the change in context. Distinguish verified behavior from mockups and disclose blockers or unverified assumptions.
- For feature and milestone plans, begin with a short milestone overview, then detail the requested milestone only. Include only proposed changes; omit unchanged behavior, styling, and routine implementation details. For each changed item, explicitly state **Before → After**, using exact existing and proposed wording, values, or behavior where available. For new features, state that the capability is absent before and describe the proposed capability after. Stack visual previews vertically, show only affected elements, and identify unresolved decisions and actual release blockers separately. Do not imply that a plan is implementation approval.
- When reviewing a PR with user-facing changes, show only the implemented After preview and assess it against the original approved design, following [handoff review rules](HANDOFF_GUIDELINES.md). Do not routinely produce before/after screenshots or repeat the original preview.
- **PR selection:** Honor the owner's explicit PR choice. If a new PR is requested, branch from current main without inspecting earlier PRs or their CI. If no PR is specified, reuse the immediately preceding work PR if it is open and unmerged; otherwise create a new PR from current main. Do not search for unrelated older PRs.
- **CI inspection:** When continuing an existing PR, inspect its latest CI status once using filtered results. Resolve outstanding failures before implementing the requested changes; if checks passed or are pending, proceed immediately without waiting or polling. Disclose any unresolved failures or pending checks. Explicit test-fix requests still require investigation. Never weaken required checks or bypass branch protection.
- After approval, implement directly. Run only necessary targeted tests; avoid excessive testing and repetitive status updates.
- Enable auto-merge when appropriate, respecting required checks and branch protection. Stop after creating or updating the PR; do not wait for CI to finish unless explicitly requested.
