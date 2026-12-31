# Repository agent entry point

Before planning or editing any game, shared script, documentation or infrastructure, read the repository-wide contracts:

- [Engineering guidelines](docs/ENGINEERING_GUIDELINES.md)
- [UI design specification](docs/UI_DESIGN_SPEC.md)
- [Product guidance](docs/PRODUCT_GUIDANCE.md)
- [Testing and release](docs/TESTING_AND_RELEASE.md)
- [Handoff guidelines](HANDOFF_GUIDELINES.md) when preparing or receiving agent handoffs.

For each affected game, also read its local `games/<slug>/AGENTS.md` and applicable linked documents. Local contracts extend shared rules with game-specific mechanics, architecture, state and release details. Do not impose one game's implementation on another. Shared changes require inspecting affected consumers. Preserve unrelated files.

Every new playable game must include a local AGENTS.md linking back here. Keep one authoritative source per contract.

For Firebase changes, read [shared setup and release](firebase/README.md). Keep game permissions in each game’s `source/firestore.rules`. Register each new game and test folder in [CI scope](scripts/ci/repository-scope.cjs) and verify its suite actually runs in the required gate.

## Game design and component reuse

- **Existing games and shared experiences.** Consistency within the game is the first UI priority, including when adding a new mode. Before proposing, previewing or implementing even a minor change, inspect the closest working screen, its components, styles and behavior. Preserve everything outside the requested change.
- **Reuse the implementation.** Use the same components, styles and interaction logic wherever possible. For example, multiplayer can rotate and position the solo keypad for each player while keeping its keys, spacing and behavior. Limit overrides to a concrete need, such as fitting a smaller screen.
- **Keep it simple.** Prefer the smallest change that meets the need. Avoid parallel implementations, speculative abstractions and new dependencies. Before opening or updating a PR, compare affected modes against the original component and remove unnecessary differences. Explain any new pattern and the specific improvement the existing component cannot provide.
- **Brand-new games.** Own the creative direction. Develop a distinctive visual identity and interactions suited to the game’s mechanics and audience. Follow shared usability and accessibility requirements, then apply the game’s own design consistently across screens and modes.

## Weekly rotations

All games start a new week on **Sunday at 00:00 US Pacific time** (`America/Los_Angeles`, PST or PDT). Use the local calendar for rankings, quotas, challenges and countdowns. Match server enforcement in [shared Firestore rules](firebase/shared.rules) and test both daylight-saving transitions. Keep existing records when changing week identifiers.

## Game shelf

Every game must check for updates independently of the cached shelf. Follow the [shared cache rules](docs/ENGINEERING_GUIDELINES.md#static-asset-caching). Avoid custom cache logic and manual version bumps.
Every playable game must follow [the game shelf metadata and UI contract](docs/game-shelf.md). Update local metadata and regenerate the catalog when changing listings.

## Owner review and delivery workflow

- **Browser use:** Do not open or operate a browser without explicit owner approval. If a browser is needed, give the owner instructions to complete the step instead. Automated CI browser tests are unaffected.
- **Clarify ambiguous placement before implementing.** If a visual instruction has multiple plausible meanings, inspect the existing component and ask which placement the owner intends. For example, “over the button” could mean above the control, inside it, or directly on its icon. Wait for clarification before changing that detail and verify the result against the confirmed placement.
- A request to redesign a UI authorizes design decisions and implementation within that scope. Proceed directly without asking for design confirmation. Only for an individual UI or experience fix, agree on the exact Before → After for visible changes before implementation. Before opening or updating a PR, review the implementation against the approved design and existing UI. Correct unintended deviations and seek approval for proposed deviations from explicitly agreed details on individual fixes.
- **Backward compatibility:** Before implementing any legacy support, present the owner with all viable options, including migrating existing data and workflows to the new model, retaining temporary compatibility, or keeping legacy behavior. Explain trade-offs, migration risks and cleanup costs; obtain explicit approval before choosing. Prefer one current implementation and safe migration of existing data/workflows whenever feasible. Minimize legacy branches, flags and duplicate flows; preserve user data and progress. If temporary compatibility is approved, define its removal criteria.
- Approved visual designs (e.g., illustrations, diagrams and 3D shapes) are implementation contracts. Reproduce them faithfully and obtain approval before deviating.
- Never present previews in horizontal columns or side-by-side layouts. Stack all design options vertically.
- When the owner asks for UI ideas or design options, default to showing source-grounded visual previews first, with short option labels only. Read the actual challenge definition, renderer, shared styles, and comparable components before preparing previews. Use the real challenge content, including its actual wording, data, artwork, and controls; never substitute generic placeholders or skeleton layouts. For ChatGPT owner-facing previews only, always use the regular native in-chat preview format (standard chat layout, text and cards). Do not use browser rendering or screenshots, embedded HTML/app previews, or SVG-only previews; these do not reliably display in the owner's ChatGPT client. This restriction does not apply to automated browser tests or other development verification. Reproduce existing components and styles faithfully and identify any unverified visual details. If the source content cannot be retrieved, disclose the blocker instead of presenting a generic mockup. Do not precede or accompany the options with proposed adjustment lists, dimensions, or Before → After explanations. Once the owner selects an option or asks what changed, explain the exact changes using a concise Before → After list. Selection alone is not permission to implement unless the owner explicitly approves implementation.
- Keep owner-facing communication concise and change-only. Omit existing behavior and styles that are already correct or unchanged. When explaining a selected option or requested changes, state the exact Before → After (old value, wording or behavior → new value, wording or behavior). When visual previews are needed, stack Before above After vertically, retaining enough surrounding UI to show the change in context. Distinguish verified behavior from mockups and disclose blockers or unverified assumptions.
- For feature and milestone plans, begin with a short milestone overview, then detail the requested milestone only. Include only proposed changes; omit unchanged behavior, styling, and routine implementation details. For each changed item, explicitly state **Before → After**, using exact existing and proposed wording, values, or behavior where available. For new features, state that the capability is absent before and describe the proposed capability after. Stack visual previews vertically, show only affected elements, and identify unresolved decisions and actual release blockers separately. Do not imply that a plan is implementation approval.
- When reviewing a PR with user-facing changes, show only the implemented After preview and assess it against the original approved design, following [handoff review rules](HANDOFF_GUIDELINES.md). Do not routinely produce before/after screenshots or repeat the original preview.
- **PR selection:** Honor the owner's explicit PR choice. If a new PR is requested, branch from current main without inspecting earlier PRs or their CI. If no PR is specified, reuse the immediately preceding work PR if it is open and unmerged; otherwise create a new PR from current main. Do not search for unrelated older PRs.
- **CI inspection:** When continuing an existing PR, inspect its latest CI status once using filtered results. Resolve outstanding failures before implementing the requested changes; if checks passed or are pending, proceed immediately without waiting or polling. Disclose any unresolved failures or pending checks. Explicit test-fix requests still require investigation. Never weaken required checks or bypass branch protection.
- After approval, implement directly. Run only necessary targeted tests; avoid excessive testing and repetitive status updates.
- Enable and verify auto-merge on every new or updated PR, including while CI is pending. Follow the blocker exceptions in [Testing and release](docs/TESTING_AND_RELEASE.md). Stop after creating or updating the PR; do not wait for CI to finish unless explicitly requested.
