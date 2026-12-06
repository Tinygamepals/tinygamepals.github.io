# Architecture

- `app.js` owns navigation, progress, hints, speech and the single `playScreen` shell.
- `board-ui.js` renders existing reasoning widgets through the same scene context as ordinary activities. `engine.js` and `bonus-engine.js` remain pure puzzle libraries.
- `adventure-content.js` contains the published catalog. `adventure-catalog.js` validates IDs/room references and holds the small retired-ID alias map. Content generation cleanup continues in P0’s next increment.
- `progress.js` stores one v2 record per profile. Completed scene IDs alone determine stars and completion. Adventure versions isolate incompatible state; reset creates a new deterministic run seed.
- `profiles.js` preserves profile metadata and binds each page to its loaded profile. Switching reloads. Storage failures allow in-memory play.
- `progress-tools.js` and Help support current-format single-profile export/import and manual completion. Import explicitly replaces current progress. No historical conversion, multi-record transactions or recovery subsystem.
- Old v1 save bytes are untouched and unused. Introducing v2 intentionally resets adventure progress once; profile names/IDs remain.
- `speech.js` uses one utterance token; scene timers and speech cancel on navigation/reset. Never narrate hidden solutions.
- Shared CSS, typography, navigation and puzzle renderers retain the approved appearance. No framework, new progression system or speculative geometry abstraction.

## Validation

Keep pure math/solvability checks and representative WebKit interactions; Chromium runs a small smoke subset. No historical pixel fixtures, exhaustive consumer matrices or duplicate fake-DOM playthroughs. Use focused development checks and CI as the release gate.

B’s measured CI: Node 19.48s (over initial 15s target); WebKit core 21.15s plus Beta 7.05s; Chromium 1.90s. Historical migration tests are removed with the v2 implementation rather than optimized.

## Paused content

The five remaining mergers and listening pilot stay paused until P0 and product review finish. Unfinished work/specifications are preserved on `wip/all-mergers-paused-after-beta` in `paused-mergers/README.md` and `paused-mergers/all-mergers.patch`. Do not apply that archive during P0.
