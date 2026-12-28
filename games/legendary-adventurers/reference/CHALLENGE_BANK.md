# Legendary Adventurers — Challenge Bank & Mechanic Reuse Reference

This reference records the public catalog's mechanic inventory at the 30-adventure baseline. Consult current adventure definitions during design to account for newer adventures. The exact-duplicate check is separate.

## Effective catalog summary

- **Adventures:** 30
- **Chapters / Stars:** 177
- **Preserved Classics:** 6 (`1`, `3`, `5`, `6`, `7`, `8`)
- **All `version: 2` Adventures:** `1` (5 chapters), `3` (9 chapters), `5` (7 chapters), `6` (8 chapters), `7` (8 chapters), `8` (10 chapters), `9` (5 chapters), `10` (5 chapters), `11` (5 chapters), `15` (6 chapters), `17` (5 chapters), `19` (3 chapters), `20` (8 chapters), `27` (6 chapters), `31` (4 chapters), `33` (5 chapters), `34` (4 chapters), `39` (4 chapters), `40` (4 chapters), `42` (4 chapters), `46` (6 chapters)
- **Seven-Adventure Redesign (`catalogRevision: 3`):** `9` (5 chapters), `11` (5 chapters), `17` (5 chapters), `19` (3 chapters), `33` (5 chapters), `39` (4 chapters), `42` (4 chapters)

## Reuse and domain-isolation policy

- **Preferred reuse (`< 4` distinct adventures):** Strong shared mechanics used in fewer than four distinct adventures may be reused cleanly in future expansions using existing declarative schemas.
- **Capped from preferred reuse (`>= 4` distinct adventures):** Families already appearing in four or more distinct adventures remain shipped in the catalog but are removed from preferred new reuse so adventures stay varied.
- **Audio listening exclusivity:** All listening-dependent puzzles (`listening` / `audioClues`) remain strictly exclusive to **ID 44 (*Oops! I’m a Spy!*)**:
  - `44:spy-entrance`, `44:spy-sounds`, `44:spy-hallway`, `44:spy-radio`, `44:spy-investigation`, `44:spy-final`.

## Mechanic family inventory (30 adventures, 177 chapters)

| Family | Chapters | Distinct Adventures | Adventure IDs | Reuse Eligibility |
|---|---:|---:|---|---|
| `choice` | 14 | 11 | 1, 3, 5, 6, 8, 12, 15, 18, 20, 24, 44 | Capped (>=4) |
| `number` | 9 | 8 | 1, 3, 5, 6, 12, 16, 43, 45 | Capped (>=4) |
| `memory` | 8 | 8 | 3, 5, 7, 11, 17, 20, 22, 27 | Capped (>=4) |
| `inspection` | 8 | 7 | 8, 12, 20, 22, 27, 44, 45 | Capped (>=4) |
| `sequence` | 8 | 7 | 5, 6, 20, 24, 27, 43, 44 | Capped (>=4) |
| `code` | 7 | 7 | 1, 3, 7, 8, 12, 18, 44 | Capped (>=4) |
| `small-assignment` | 7 | 7 | 5, 6, 18, 22, 27, 38, 43 | Capped (>=4) |
| `maze` | 6 | 5 | 7, 10, 12, 20, 44 | Capped (>=4) |
| `rotation` | 5 | 5 | 6, 8, 22, 33, 45 | Capped (>=4) |
| `fragment-assembly` | 4 | 4 | 7, 17, 40, 46 | Capped (>=4) |
| `jug` | 4 | 4 | 8, 38, 43, 45 | Capped (>=4) |
| `logic` | 4 | 4 | 6, 7, 8, 15 | Capped (>=4) |
| `performance` | 4 | 4 | 3, 5, 6, 7 | Capped (>=4) |
| `voxel_reconstruction` | 4 | 4 | 24, 33, 34, 38 | Capped (>=4) |
| `coordinate_decode` | 3 | 3 | 24, 31, 39 | Preferred (<4) |
| `crossing` | 3 | 3 | 3, 10, 45 | Preferred (<4) |
| `cycle_prediction` | 3 | 3 | 15, 22, 33 | Preferred (<4) |
| `domino_chain` | 3 | 3 | 11, 27, 34 | Preferred (<4) |
| `gear-train` | 3 | 3 | 15, 19, 46 | Preferred (<4) |
| `graph_coloring` | 3 | 3 | 10, 33, 46 | Preferred (<4) |
| `linked-switches` | 3 | 3 | 8, 15, 38 | Preferred (<4) |
| `periodic-sync` | 3 | 3 | 9, 18, 46 | Preferred (<4) |
| `reflector-relay` | 3 | 3 | 9, 10, 43 | Preferred (<4) |
| `restricted_navigation` | 3 | 3 | 9, 15, 22 | Preferred (<4) |
| `score-path` | 3 | 3 | 16, 34, 42 | Preferred (<4) |
| `set_deduction` | 3 | 3 | 9, 10, 12 | Preferred (<4) |
| `timetable` | 3 | 3 | 16, 31, 33 | Preferred (<4) |
| `creative-choice` | 2 | 2 | 12, 20 | Preferred (<4) |
| `equal-distribution` | 2 | 2 | 11, 34 | Preferred (<4) |
| `escape-balance` | 2 | 2 | 7, 11 | Preferred (<4) |
| `expression` | 2 | 2 | 18, 43 | Preferred (<4) |
| `fold_unfold` | 2 | 2 | 9, 31 | Preferred (<4) |
| `mirror-reflection` | 2 | 2 | 20, 39 | Preferred (<4) |
| `partition` | 2 | 2 | 40, 42 | Preferred (<4) |
| `railway-switches` | 2 | 2 | 11, 16 | Preferred (<4) |
| `resource_optimization` | 2 | 2 | 38, 42 | Preferred (<4) |
| `reverse_swaps` | 2 | 2 | 17, 20 | Preferred (<4) |
| `subset_sum` / `subset-sum` | 2 | 2 | 39, 45 | Preferred (<4) |
| `tile-fit` | 2 | 2 | 19, 42 | Preferred (<4) |
| `transparent-overlay` | 2 | 2 | 31, 39 | Preferred (<4) |
| `water-sync` | 2 | 2 | 19, 38 | Preferred (<4) |
| `word-detective` | 2 | 2 | 17, 43 | Preferred (<4) |
| `grid-select` | 2 | 1 | 46 | Preferred (<4) |
| `balance` | 1 | 1 | 38 | Preferred (<4) |
| `birthday` | 1 | 1 | 1 | Preferred (<4) |
| `clock` | 1 | 1 | 27 | Preferred (<4) |
| `equal-sector` | 1 | 1 | 5 | Preferred (<4) |
| `escape-cipher` | 1 | 1 | 40 | Preferred (<4) |
| `escape-digital` | 1 | 1 | 17 | Preferred (<4) |
| `grid` | 1 | 1 | 8 | Preferred (<4) |
| `grouped-choice` | 1 | 1 | 6 | Preferred (<4) |
| `latin_grid` | 1 | 1 | 40 | Preferred (<4) |
| `letter-charades` | 1 | 1 | 8 | Preferred (<4) |
| `one-liar` | 1 | 1 | 16 | Preferred (<4) |
| `resource_exchange` | 1 | 1 | 43 | Preferred (<4) |
| `top_view` | 1 | 1 | 24 | Preferred (<4) |
| `tower-view` | 1 | 1 | 8 | Preferred (<4) |
