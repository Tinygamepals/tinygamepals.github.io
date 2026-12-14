# Legendary Adventurers — product guidance

## Priorities
Follow [repository product guidance](../../docs/PRODUCT_GUIDANCE.md). Keep linear gameplay, free retries, one star per completed chapter, no unlock gimmicks or retry penalties.

## Content and catalog
- Preserve beloved original stories, characters, puzzles and endings; polish before replacing. Classic and flagship are internal design concepts, not player-facing labels. All adventures share the same UI. Historical records may be incomplete; label reconstructed prompts as new rather than claim verbatim preservation.
- Current approved baseline: 30 adventures, 177 stars, six classics (1, 3, 5, 6, 7, 8). Change counts only with approved content work. Retired IDs stay retired; preserve reusable puzzle definitions as a challenge bank.
- Favor suspense, hidden clues, silly accidents, villains, competitions, surprises and memorable funny endings. Avoid repeated delivery/rescue/welcome plots. Longer adventures are welcome when genuinely fun; vary difficulty and mechanics.
- Favor visual, spatial, logical, experimental, memory, audio and creative challenges over routine arithmetic drills and dense word problems. Keep physical/creative activities inclusive with seated gestures; charades and silent-shape activities use hands or body, not drawings, and require another person to guess.
- Each challenge must serve the story, have clear rules and a meaningful reasoning objective. No answer leakage, automatic deductions or partial correctness hints. Requested hints are progressive, non-spoiler strategies. Accept all equivalent valid solutions. Keep natural experimental feedback and raw code entry including leading zeros.
- Use shared declarative mechanics with meaningful variation, not merely different digits or names. Consult [reference/CHALLENGE_BANK.md](reference/CHALLENGE_BANK.md) and the runtime diversity audit in [ARCHITECTURE.md](ARCHITECTURE.md). Prefer families used in fewer than four distinct adventures; listening-dependent challenges remain exclusive to adventure 44. Structural similarity is a review prompt; document approved close relatives.
- Preserve actual approved authored content and validate all fixed variants and representative deterministic seeds in both modes. Certify solvability and uniqueness where required with pure validators.

- **Fragment-assembly difficulty contract** (enforced in `image-activities.js` for base, Challenge and authored variants): Explorer: 2×2 frame, 4 pieces, 0 decoys, no rotation (allowed turns [0]); Adventurer: 2×2 frame, 4 pieces, 0 decoys, quarter-turn rotation; Expert: 2×3 or 3×2 frame with 6 pieces and no decoys, or 2×2 frame with 6 pieces and 2 decoys, quarter-turn rotation; Legendary: 2×3 or 3×2 frame, 8 pieces, 2 decoys, quarter-turn rotation. Rotation tiers allow [0,1,2,3]. This applies equally to picture and note fragments; transparent-overlay and fragment-rotate are distinct mechanics. Existing four published fragment assemblies already satisfy this contract.
- Tile-fitting board sizes, piece counts and rotational shape diversity follow the authoritative difficulty contract in [`tiling-puzzles.js`](tiling-puzzles.js); partition is separate and follows the board/section difficulty contract in [`board-registry.js`](board-registry.js).

- Fold/unfold uses two perpendicular folds; board sizes and punch counts by tier are authoritative in [`board-registry.js`](board-registry.js). Preserve compact sheets and validate exact reflected hole sets.

- Exact-total selection difficulty: Explorer uses four numeric items, exactly two selected; Adventurer uses six numeric items, exactly three selected; Expert uses six visual items whose values must be calculated, with an exact total; Legendary uses six visual items, an exact total and multiple explicit selection constraints. Accept every valid combination. See the two canonical selection templates in UI_DESIGN_SPEC.md.
- Gear rotation difficulty: every gear has 4–9 integer teeth, enforced by `GearActivities.definition` for all tiers and variants. Explorer uses two gears at 1:1; Adventurer two at 1:2 or 2:1; Expert two at more demanding reduced ratios such as 2:3 or 3:4 (or their inverses); Legendary three gears. Require whole-number turns and direction reasoning. The shared gear UI has one canonical template regardless of gear count.

- Water synchronization difficulty follows the authoritative validator in [`mechanical-activities.js`](mechanical-activities.js): Explorer two unequal pipes; Adventurer three with exactly two equal lengths; Expert three distinct lengths; Legendary four distinct lengths, exactly one taking two beats per section, all others one. All pipes have 1–10 equal-sized sections. Release ranges must permit a solution; accept every valid plan. Length alone does not determine difficulty.

## Product QA
Use [ADVENTURE_EVALUATION_RUBRIC.md](ADVENTURE_EVALUATION_RUBRIC.md) as the authoritative weighted scoring rubric for adventure evaluations.

Evaluate each changed adventure for enjoyment, story logic, puzzle relevance, instruction clarity, difficulty, variety, answer leakage, visual readability, interaction stability and ending quality. Follow repository product QA; do not redesign working features merely to satisfy a historical pixel size.

Preserve compact story paragraphs, natural clue wrapping, shared controls and consistent visual scale per [UI_DESIGN_SPEC.md](UI_DESIGN_SPEC.md). Avoid redundant text, unnecessary buttons and decorative panels. Fix usability at the shared component level, keeping unaffected puzzles intact.

## Change management
UI-only fixes preserve stars, versions, rules and story. Substantial approved adventure redesigns increment only those adventure versions and reset their incompatible progress; no bespoke credit-transfer logic. Catalog compatibility revision follows [ARCHITECTURE.md](ARCHITECTURE.md) and [family sync rules](../../docs/family-progress-sync.md). Keep current release guidance in the authoritative documents, not historical phase notes.

- Rotation/connectivity uses complete networks: Explorer 3×3, one input/output, no branches; Adventurer 3×3, one input/two outputs, branching; Expert 4×4, two independent input/output pairs; Legendary 4×5, two independent input/output pairs. All active tiles covered, no leaks or mixing, accept every valid arrangement. The authoritative validator is `validateRotationDifficulty` in engine.js; each authored base and variant must include a valid answer certificate and start unsolved.

- Cycle prediction (`cycle_prediction`) difficulty follows `board-registry.js`: Explorer 3 positions and 5–9 moves, Adventurer 5 and 10–19, Expert 5 and 25–39, Legendary 7 and 35–59. The count is the stated initial move count; no separate complete-cycle requirement. Explorer and Adventurer predict directly, Expert uses one signed offset, Legendary combines forward and backward offsets. Repeated station labels are allowed; show the smallest complete repeating sequence and start at move zero. Preserve a single correct station and shared UI.

- Mirror reflection difficulty (authoritative `board-registry.js`): Explorer 3-arrow multiple choice (3 options); Adventurer 4-arrow multiple choice (4 options); Expert 3×3 grid with a complete original; Legendary two incomplete 3×3 grids, 3–5 missing cells each, every reflected pair has at least one fixed clue, matching fixed clues, unique solution, fixed cells immutable. Preserve all earned stars, scene IDs and adventure versions when changing formats.
