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
