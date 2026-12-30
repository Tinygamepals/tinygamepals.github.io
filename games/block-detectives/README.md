# Block Detectives

Mode 1: Find the View. Select size (2, 3, 4; default 3) and view (Random by default, Top, Front, Left, Right). Random picks a direction each round. No difficulty selector, numeric clues or hints.

| Size | Total cubes | Tallest stack |
|---|---|---|
| 2×2 | 4–6 | 2 |
| 3×3 | 9–18 | 3 |
| 4×4 | 16–40 | 4 |

Random stacks may be empty or disconnected. Turn left/right 90° using the original adventure camera convention; the target view stays fixed. Tap a fixed-size square photo grid; Check answer gives +1 or −1 (floor zero); wrong answers remain editable, Reset is free. Next puzzle is manual and retains settings and score. Returning to setup starts a new session.

Independent static game. `block-engine.js` owns generation/projections/scoring, `block-renderer.js` owns SVG geometry, and `game.js` controls the UI. Future reconstruction modes are outside M1.

Core tests: `node --test tests/block-detectives/engine.test.cjs`.
