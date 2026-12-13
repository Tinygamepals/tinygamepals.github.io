# Legendary Adventurers — Challenge Bank & Mechanic Reuse Reference

This inventory is derived from the live effective runtime catalog via `AdventureCatalog.visibleCampaigns`, `AdventureGenerator.puzzle`, `AdventureCatalog.rooms`, and `scripts/audit_adventurer_diversity.cjs`.

## Effective catalog summary

- **Adventures:** 30
- **Chapters / Stars:** 173
- **Preserved Classics:** 6 (`1`, `3`, `5`, `6`, `7`, `8`)
- **Redeployed Phase 3 Adventures (`version: 2`):** `10` (5 chapters), `15` (6 chapters), `31` (4 chapters), `34` (4 chapters), `40` (4 chapters)

## Reuse and domain-isolation policy

- **Preferred reuse (`< 3` distinct adventures):** Strong shared mechanics used in fewer than three distinct adventures may be reused cleanly in future expansions using existing declarative schemas.
- **Capped from preferred reuse (`>= 3` distinct adventures):** Families already appearing in three or more distinct adventures remain shipped in the catalog but are removed from preferred new reuse so adventures stay varied.
- **Audio listening exclusivity:** All listening-dependent puzzles (`listening` / `audioClues`) remain strictly exclusive to **ID 44 (*Oops! I’m a Spy!*)**:
  - `44:spy-entrance`, `44:spy-sounds`, `44:spy-hallway`, `44:spy-radio`, `44:spy-investigation`, `44:spy-final`.

## Mechanic family inventory (30 adventures, 173 chapters)

| Family | Chapters | Distinct Adventures | Adventure IDs | Reuse Eligibility |
|---|---:|---:|---|---|
| `choice` | 14 | 11 | 1, 3, 5, 6, 8, 12, 15, 18, 20, 24, 44 | Capped (>=3) |
| `number` | 14 | 11 | 1, 3, 5, 6, 9, 11, 12, 16, 42, 43, 45 | Capped (>=3) |
| `memory` | 9 | 9 | 3, 5, 7, 9, 11, 17, 20, 22, 27 | Capped (>=3) |
| `code` | 8 | 8 | 1, 3, 7, 8, 12, 18, 42, 44 | Capped (>=3) |
| `small-assignment` | 8 | 8 | 5, 6, 18, 19, 22, 27, 38, 43 | Capped (>=3) |
| `inspection` | 8 | 7 | 8, 12, 20, 22, 27, 44, 45 | Capped (>=3) |
| `sequence` | 8 | 7 | 5, 6, 20, 24, 27, 43, 44 | Capped (>=3) |
| `maze` | 7 | 6 | 7, 10, 12, 19, 20, 44 | Capped (>=3) |
| `rotation` | 5 | 5 | 6, 8, 22, 33, 45 | Capped (>=3) |
| `jug` | 4 | 4 | 8, 38, 43, 45 | Capped (>=3) |
| `logic` | 4 | 4 | 6, 7, 8, 15 | Capped (>=3) |
| `performance` | 4 | 4 | 3, 5, 6, 7 | Capped (>=3) |
| `creative-choice` | 3 | 3 | 12, 17, 20 | Capped (>=3) |
| `crossing` | 3 | 3 | 3, 10, 45 | Capped (>=3) |
| `expression` | 3 | 3 | 17, 18, 43 | Capped (>=3) |
| `fragment-assembly` | 3 | 3 | 7, 40, 46 | Capped (>=3) |
| `graph_coloring` | 3 | 3 | 10, 33, 46 | Capped (>=3) |
| `linked-switches` | 3 | 3 | 8, 15, 38 | Capped (>=3) |
| `periodic-sync` | 3 | 3 | 9, 18, 46 | Capped (>=3) |
| `reflector-relay` | 3 | 3 | 9, 10, 43 | Capped (>=3) |
| `timetable` | 3 | 3 | 11, 16, 31 | Capped (>=3) |
| `voxel_reconstruction` | 3 | 3 | 24, 34, 38 | Capped (>=3) |
| `coordinate_decode` | 2 | 2 | 24, 31 | Preferred (<3) |
| `cycle_prediction` | 2 | 2 | 15, 22 | Preferred (<3) |
| `domino_chain` | 2 | 2 | 27, 34 | Preferred (<3) |
| `equal-distribution` | 2 | 2 | 11, 34 | Preferred (<3) |
| `gear-train` | 2 | 2 | 15, 46 | Preferred (<3) |
| `one-liar` | 2 | 2 | 16, 17 | Preferred (<3) |
| `partition` | 2 | 2 | 40, 42 | Preferred (<3) |
| `restricted_navigation` | 2 | 2 | 15, 22 | Preferred (<3) |
| `score-path` | 2 | 2 | 16, 34 | Preferred (<3) |
| `set_deduction` | 2 | 2 | 10, 12 | Preferred (<3) |
| `tower-view` | 2 | 2 | 8, 39 | Preferred (<3) |
| `transparent-overlay` | 2 | 2 | 31, 39 | Preferred (<3) |
| `grid-select` | 2 | 1 | 46 | Preferred (<3) |
| `balance` | 1 | 1 | 38 | Preferred (<3) |
| `birthday` | 1 | 1 | 1 | Preferred (<3) |
| `clock` | 1 | 1 | 27 | Preferred (<3) |
| `equal-sector` | 1 | 1 | 5 | Preferred (<3) |
| `escape-balance` | 1 | 1 | 7 | Preferred (<3) |
| `escape-cipher` | 1 | 1 | 40 | Preferred (<3) |
| `escape-digital` | 1 | 1 | 17 | Preferred (<3) |
| `fold_unfold` | 1 | 1 | 31 | Preferred (<3) |
| `grid` | 1 | 1 | 8 | Preferred (<3) |
| `grouped-choice` | 1 | 1 | 6 | Preferred (<3) |
| `latin_grid` | 1 | 1 | 40 | Preferred (<3) |
| `letter-charades` | 1 | 1 | 8 | Preferred (<3) |
| `mirror-reflection` | 1 | 1 | 20 | Preferred (<3) |
| `railway-switches` | 1 | 1 | 16 | Preferred (<3) |
| `resource_exchange` | 1 | 1 | 43 | Preferred (<3) |
| `resource_optimization` | 1 | 1 | 38 | Preferred (<3) |
| `reverse_swaps` | 1 | 1 | 20 | Preferred (<3) |
| `subset_sum` | 1 | 1 | 39 | Preferred (<3) |
| `subset-sum` | 1 | 1 | 45 | Preferred (<3) |
| `tile_placement` | 1 | 1 | 19 | Preferred (<3) |
| `tile-fit` | 1 | 1 | 33 | Preferred (<3) |
| `top_view` | 1 | 1 | 24 | Preferred (<3) |
| `water-sync` | 1 | 1 | 38 | Preferred (<3) |
| `word-detective` | 1 | 1 | 43 | Preferred (<3) |
