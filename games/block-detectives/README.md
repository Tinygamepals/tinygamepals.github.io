# Block Detectives

Three independent spatial puzzle modes. Setup chooses mode (Find the View by default) and building size (2×2, 3×3 by default, 4×4). No difficulty selector, numeric height clues, total cube counts, hints, accounts or saved rounds.

Personal bests are the highest star scores reached on this browser, tracked separately for each mode and size. View choices share a record. Only a higher score after a correct answer replaces it. If local storage is unavailable, records last for the current page session.

| Size | Total cubes | Tallest stack |
|---|---|---|
| 2×2 | 4–6 | 2 |
| 3×3 | 9–18 | 3 |
| 4×4 | 16–40 | 4 |

Random stacks may be empty or disconnected. Cube totals are generation constraints only, not answer constraints. Each supplied or target view is capped at `3` filled squares for `2×2`, `6` for `3×3`, and `12` for `4×4` so grids are never completely full.

## Modes

- **M1 — Find the View:** Choose Random (default), Top, Front, Left or Right. Random picks a new target for each question, excluding the previous view. Turn the 3D building left/right 90° and tap squares to draw the requested view.
- **M2 — Finish the Tower:** Choose Random (default), Front + Top, Front + Right or Top + Right. Add at least 2 blocks on 2×2, 3 on 3×3 or 4 on 4×4 to finish the model; locked positions (including locked empty cells) cannot be edited. Generation unlocks an inclusion-maximal set of positions while preserving uniqueness.
- **M3 — Build a Tower:** Build from an empty board to match Front, Top and Right views with all positions editable.

## Shared construction editor (M2/M3)

Displays labeled, read-only N×N reference views, the live 3D model with 90° rotation, a fixed-orientation top-down position selector (world coordinates with Front label, lock icon on fixed cells, no numeric heights), Remove block / Add block (0..N), Reset, Check answer, and feedback. Selection stays anchored in world coordinates when the camera rotates. Reference views never rotate.

## Uniqueness and scoring

`checkUniqueness` enforces the exact projection convention (`top`: row-major occupancy; `front`: column maxima; `right`: reversed row maxima) using lower/upper height bounds `[L, U]` and sole-witness checks on each side-view maximum. A puzzle is unique iff `L === U` at every position. Both M2 and M3 verify uniqueness before serving and use bounded retries with verified fallback fixtures (`m2FallbackBuilding`, `m3ConstructiveBuilding`, `m3FallbackBuilding`) to avoid repeats and unbounded loops.

Submission validates dimensions, integer heights `0..N`, unchanged locked cells, and exact matches against all supplied views (never hidden target totals). Scoring reuses M1: correct `+1`, incorrect `-1` (floor `0`), `"Try again!"` on failure, editable afterward, disabled repeated checks until a real edit (selection/rotation do not count), free Reset, and automatic advance after a three-second countdown preserving mode, size, view preference and score. Returning to setup cancels the countdown and starts a new session.

## Files and tests

Independent static game: `block-engine.js` owns generation, projections, uniqueness checking and scoring; `block-renderer.js` owns SVG geometry and optional selected-stack highlighting; `game.js` owns setup and the shared UI.

Core tests: `node --test tests/block-detectives/engine.test.cjs`.
