# Architecture

- `app.js` owns navigation, progress, hints, speech and the single `playScreen` shell.
- `board-ui.js` renders existing reasoning widgets through the same scene context as ordinary activities. `engine.js` and `bonus-engine.js` remain pure puzzle libraries.
- `adventure-content.js` contains the published catalog. `adventure-catalog.js` validates IDs/room references and holds the small retired-ID alias map. Each scene selects its ordinary type or board room, optional challenge alternative and explicit generator configuration. Generation receives only definition, run seed, stable scene ID and difficulty; it does not inspect saves or adventure IDs.
- `progress.js` stores one v2 record per profile. Completed scene IDs alone determine stars and completion. Adventure versions isolate incompatible state; reset creates a new deterministic run seed.
- `profiles.js` preserves profile metadata and binds each page to its loaded profile. Switching reloads. Storage failures allow in-memory play.
- `progress-tools.js` and Help support current-format single-profile export/import and manual completion. Import explicitly replaces current progress. No historical conversion, multi-record transactions or recovery subsystem.
- Old v1 save bytes are untouched and unused. Introducing v2 intentionally resets adventure progress once; profile names/IDs remain.
- `speech.js` uses one utterance token; scene timers and speech cancel on navigation/reset. Never narrate hidden solutions.
- `controls.js` shares raw inputs, accessible choices, ordered cards and action semantics. `ActivityUI` supplies the same one-to-one placement component for crown and package assignments. Distinct spatial/experimental algorithms stay separate.
- Shared CSS, typography, navigation and puzzle renderers retain the approved appearance. No framework, new progression system or speculative geometry abstraction.

## Validation

Keep pure math/solvability checks and representative WebKit interactions; Chromium runs a small smoke subset. No historical pixel fixtures, exhaustive consumer matrices or duplicate fake-DOM playthroughs. Use focused development checks and CI as the release gate.

B’s measured CI: Node 19.48s (over initial 15s target); WebKit core 21.15s plus Beta 7.05s; Chromium 1.90s. Historical migration tests are removed with the v2 implementation rather than optimized.

## Paused content

The pirate, dragon nursery and gingerbread consolidations use the shared runtime. Other mergers and the listening pilot remain paused for product review. Unfinished work/specifications are preserved on `wip/all-mergers-paused-after-beta` in `paused-mergers/README.md` and `paused-mergers/all-mergers.patch`. Do not apply that archive during P0.

## Adding content

Add an adventure/scene definition to `adventure-content.js`, using a supported ordinary `type` or `reasoning` room reference. Select existing generator families explicitly when variation is needed; fixed scenes need no generator. Keep namespaces stable when retaining an existing run’s variations. Catalog validation rejects duplicate identities, unknown rooms and unsupported components. `authoring.test.cjs` demonstrates configuration-only ordinary and board scenes without publishing test content. No controller, persistence or catalog-count test changes are required.

Keep story transitions, metadata and puzzle configuration together. Do not restore global ID-based adapter/override chains. Reuse concrete controls and pure math engines before adding components. No remaining merger or listening work resumes automatically after P0.

Latest P0 release-gate measurement (PR #74, run 47711619996): Node 65 checks / 2.24s; WebKit core 18.27s plus Beta 6.45s; Chromium smoke 1.42s. Browser setup/install time is additional. Configuration validation and puzzle math use the same dependency-free runtime functions. Physical iPhone/iPad QA remains with the product owner.

## Pirate consolidation

Current v2 normalization consolidates donor 41 into host 12 once, using stable scene IDs and `pirateIslandVersion: 1`. It preserves host seed/credit/unaffected local state, copies compatible map boards before removing the donor, and discards only obsolete code/trail inputs. Returning players resume at the earliest incomplete chapter. Local loads and current-format imports share this path; no v1 readers, backup registry or separate engine is restored. New/reset host records carry the marker.

The authored `maze` movement mode `slide` reuses pure movement/pathfinding helpers with position-only state (legacy previous-direction fields are ignored). Shared code entry accepts available digits with optional single-use selection. Narrative deadlines never create a gameplay timer. Scene `stateVersion` invalidates only incompatible local inputs/hints while preserving completion credit; the pirate password investigation uses version 2.

## Mechanical activities and dragon nursery

`mechanical-activities.js` contains pure equal-section flow timing and linked-switch transitions. `mechanical-ui.js` visualizes those rules through the normal scene context; scheduled frames are transient and canceled by the existing lifecycle. Definitions provide paths/release ranges or boolean lights/switch connections. No solution counts are shown while planning.

The dragon nursery normalization retains host seed and source scene credit, transfers compatible `dragon-scale` boards before retiring 26, and uses `stateVersion: 2` to invalidate only the replaced jug/expression inputs. `dragonNurseryVersion: 1` keeps this idempotent for local saves and current-format imports. New chapters remain unearned.

## Jugs and investigation presentation

`jug-activities.js` supplies configured two/three-container transitions, allowed operation types, goal validation and BFS. `jug-ui.js` shares vessel levels, history controls and explicit checking. The legacy math helpers delegate to it. The added `dragon-bath-jugs` scene is unearned for six-chapter saves; `dragonBathVersion` moves returning players to the first incomplete scene without altering their other credits/states.

Investigations share one evidence renderer. `displayMode: "single"` uses two object rows around a panel sized to the displayed evidence; only the selected inspected clue is rendered. The generator shuffles objects by run seed and stable scene ID independently of mode; inspection, selection and answers continue to use object IDs. Old saves default to their last inspected ID. Presentation changes do not invalidate answers/history. Completed investigations retain non-solving inspection access.

`small-assignment` supports fixed placements and a genuine circular layout as well as linear slots; locked pieces cannot move. Numeric memory retains its existing seed namespace and supports forward, backward and position-associated recall. Position recall uses `position-memory-ui.js` with whole-answer checking and replay. `codes(clues, "position-only")` treats unmatched positions independently of misplaced digits; classic code rules remain the default.

`image-activities.js` handles transparent overlays and fragment assembly with pure bitmap rotation/composition. Authored frames, colors, fragments, permitted turns and a discovered response define the goal. Rectangular fragments may use half-turns; square fragments support quarter-turns. `image-ui.js` shares selection, rotation, placement, Undo/Reset, raw code entry and whole-artwork checking. Reference artwork is never rendered before completion. Tests certify lens transformations against readable codes and fragment geometry against the intended picture.

`planning-activities.js` supplies crossing and equal-weight distribution rules. Crossing capacity/weight and unattended-pair constraints are authored data; BFS certifies routes without imposing move limits in play. Distribution checks the whole placement and accepts side/order-equivalent solutions. `planning-ui.js` shows actual banks, vehicle position and tested balance, without calculating a suggested load or filling remaining slots.

`planning-activities.js` also supplies physical reflector ray tracing, first-shared-beat calculations and timetable constraints. Renderers visualize the same pure rules; Run/Test state is transient and canceled by the normal scene lifecycle. Predictions and mirror/choice history persist, not animation frames. Timetable definitions choose provided columns; calculated arrivals need not be shown.

Run `node scripts/audit_adventurer_diversity.cjs` for a developer-facing diversity inventory derived from actual active runtime definitions in both modes and three deterministic seeds. It reports families, mechanical variations and heuristic structural-duplication candidates (including digit-renamed code clues). It excludes retired/unreferenced boards; matching signatures are review prompts, not automatic content changes.

Jug action columns are grouped by source and aligned with the matching vessels. Small assignments share compact palette/placed illustration sizing and contextual guidance (`paletteLabel`, `placementTarget`), while retaining their row, circle or crown geometry. These presentation changes do not change state versions or earned credit.

Difficulty indicators use one text-only component across catalog, featured adventure and gameplay headers. Catalog cards share compact accent banners, an outlined completion mark and inline status/star footers. Inspections reuse the shared selected-control tokens; seen-but-inactive objects retain a lighter inspection mark.

## Gingerbread consolidation

Current v2 normalization aliases retired 25 to host 5. `gingerbreadArmyVersion: 1` transfers the three unchanged donor scene credits and local states before removing its record, keeping the host seed (or donor seed for donor-only saves). Existing generator namespaces and scene state versions stay intact. Returning records resume at their earliest unfinished scene; only the new footprint investigation has no inherited credit. Normal loads and current-format imports use the same idempotent path. The exchange room remains registered and is now referenced by host 5.
