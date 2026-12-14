# Repository engineering guidelines

Applies to every game, the game shelf and shared infrastructure. Game-local architecture defines concrete implementation details, not exceptions to shared quality rules.

## Engineering and execution
- **Simplicity:** Prioritize maintainability, reuse existing implementations and prefer removing code over introducing abstractions. Use the game's existing architecture; keep rules and validation independent of rendering where practical. Avoid speculative frameworks, unnecessary dependencies, custom reconciliation and game/content-ID-specific workarounds.
- **Practicality:** Add complexity only for concrete requirements or risks. Fix shared root causes; do not broaden assignments into unrelated cleanup. If a material product choice is ambiguous, present 2–3 options; otherwise proceed autonomously.
- **Efficiency:** Inspect relevant code and diffs selectively, avoid redundant reads and large outputs, avoid extensive planning when clear, and keep progress updates concise.
- Preserve unrelated content, stable identities, profiles, saves and earned progress. UI polish never resets progress. Incompatible changes require an explicit, scoped compatibility decision; follow the game's state lifetime contract.
- **Regression-prevention comments:** For every bug fix or behavior correction, add or update a concise code comment immediately above the relevant implementation explaining the intended behavior, invariant or reason for the fix, so future edits do not reintroduce the issue. State why or what must remain true, not merely what the code does. Keep comments short, update existing comments instead of duplicating them, and reference the authoritative contract when useful. Comments complement targeted regression tests; they do not replace them.
- **Single-source documentation:** Keep one authoritative document per contract and link to it elsewhere. Whenever an approved requirement changes, update its authoritative document in the same PR and remove superseded or contradictory instructions instead of accumulating amendments.
- **Security:** Never request or commit real credentials, PINs, private exports or player records. Use synthetic data; never weaken security controls. Guard privileged operations as well as UI visibility; redact diagnostics.
- **Runtime ownership:** Keep durable progress, temporary interactions and preferences distinct. Give timers, audio and animations explicit lifecycle ownership; cancel obsolete work on navigation/reset and prevent stale callbacks from mutating a new scene or game.
- **Architecture:** Keep content/configuration, pure rules and UI responsibilities clear. Prefer shared semantic controls and stable identifiers. Do not force all games onto one runtime or build system.
