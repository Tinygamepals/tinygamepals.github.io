# Legendary Adventurers — product guidance

## Priorities
Follow [repository product guidance](../../docs/PRODUCT_GUIDANCE.md). Keep linear gameplay, free retries, one star per completed chapter, no unlock gimmicks or retry penalties.

## Content and catalog
- Preserve beloved original stories, characters, puzzles and endings; polish before replacing. Classic and flagship are internal design concepts, not player-facing labels. All adventures share the same UI. Historical records may be incomplete; label reconstructed prompts as new rather than claim verbatim preservation.
- Current approved public baseline: 30 adventures, 177 stars, eight Explorer / eleven Adventurer / eight Expert / three Legendary, six classics (1, 3, 5, 6, 7, 8). Imaginary Island additionally contains three personal adventures (The Ballerina, Expert, seven stars; The Locked Room, Legendary, nine stars; The Castle Made of Ice Cream, Explorer, five stars), admin-accessible after unlock; creators see published adventures only. Change counts only with approved content work. Retired IDs stay retired; preserve reusable puzzle definitions as a challenge bank.
- Favor suspense, hidden clues, silly accidents, villains, competitions, surprises and memorable funny endings. Avoid repeated delivery/rescue/welcome plots. Longer adventures are welcome when genuinely fun; vary difficulty and mechanics.
- Favor visual, spatial, logical, experimental, memory, audio and creative challenges over routine arithmetic drills and dense word problems. Keep physical/creative activities inclusive with seated gestures; charades and silent-shape activities use hands or body, not drawings, and require another person to guess.
- Story first: develop the story before selecting puzzles.
- Include a distinct challenge for each puzzle type selected by the child. Remaining challenges may use other types.
- Each challenge must serve the story, have clear rules and a meaningful reasoning objective. No answer leakage, automatic deductions or partial correctness hints. Requested hints are progressive, non-spoiler strategies. Accept all equivalent valid solutions. Keep natural experimental feedback and raw code entry including leading zeros.
- Use shared declarative mechanics. When puzzle types are overused across games or too many challenges feel similar, especially consecutive ones, introduce meaningful variations (e.g., the draggable magic mirror), not merely different digits or names. During challenge design, consult [reference/CHALLENGE_BANK.md](reference/CHALLENGE_BANK.md) and current adventures to avoid repeated reasoning or interactions; prefer families used in fewer than four distinct adventures. Listening-dependent challenges remain exclusive to adventure 44. Automated checks only detect exact authored duplicates; variety is a design judgment.
- Preserve actual approved authored content and validate all fixed variants and representative deterministic seeds in both modes. Certify solvability and uniqueness where required with pure validators.

## Puzzle-family directory
Each family has one authoritative source file for its difficulty, rules, canonical UI template, interaction, validation and exceptions. The source comments are the specification; renderers implement it and tests verify it. Do not invent a four-tier contract for a family without an approved one.

| Family | Purpose | Authoritative source |
| --- | --- | --- |
| Mirror reflection | Reflect arrows or reconstruct mirrored grids; spatial symmetry. | [`board-registry.js`](board-registry.js) |
| Analog clock setting | Advance an analog clock by a duration; time sense and elapsed-time reasoning. | [`board-registry.js`](board-registry.js) |
| Cycle prediction | Predict a repeating route with forward/backward movement; periodic reasoning. | [`board-registry.js`](board-registry.js) |
| Fold/unfold | Infer reflected punch holes; spatial transformations. | [`board-registry.js`](board-registry.js) |
| Partition | Divide a marked board into congruent sections; geometric reasoning. | [`board-registry.js`](board-registry.js) |
| Domino chain | Connect matching ends to build the longest legal chain; directional planning. | [`board-registry.js`](board-registry.js) |
| 3D block puzzles | Photograph, repair and reconstruct cube stacks; spatial visualization. | [`board-registry.js`](board-registry.js) |
| Latin square | Explorer 3×3 / 3 empty; Adventurer 3×3 / 5 empty; Expert 4×4 / 7 empty; Legendary 4×4 / 10 empty. Unique, deduction-only solution. Canonical: The Dancing Flowerpots. | [`board-registry.js`](board-registry.js) |
| Other reasoning boards | Ordering, routes, layering, allocation, coloring, reconstruction and deduction; logic and spatial planning. | [`board-registry.js`](board-registry.js) |
| Tile fitting | Fit shapes into an exact cover; rotation and spatial reasoning. | [`tiling-puzzles.js`](tiling-puzzles.js) |
| Magic Collection Path | Collect the most magic by choosing right/down routes with differently sized pearls; exactly one optimal route at every difficulty. Canonical: The Enchanted Track Map. | [`variety-puzzles.js`](variety-puzzles.js) |
| Numerical maximum path | Collect the most points on a fully numbered right/down grid. | [`variety-puzzles.js`](variety-puzzles.js) |
| Magical block playground | Match rotated 3D shapes, route bouncing wool, inspect X-ray clues, rotate colored cubes, or stack objects by clues. | [`playground-puzzles.js`](playground-puzzles.js) |
| Cube net | Infer opposite faces of a folded cross net; animate the fold after solving. | [`variety-puzzles.js`](variety-puzzles.js) |
| Exact-budget path | Plan a right/down route spending exactly the target; numerical reasoning. | [`variety-puzzles.js`](variety-puzzles.js) |
| Exact-total selection | Choose a combination under numerical or visual constraints; number sense and constraint reasoning. | [`variety-puzzles.js`](variety-puzzles.js) |
| Gear rotation | Predict meshed motion and turn ratios; proportional reasoning. | [`gear-activities.js`](gear-activities.js) |
| Water synchronization | Coordinate releases along pipes; timing and relative speed. | [`mechanical-activities.js`](mechanical-activities.js) |
| Sliding maze | Reach the goal by sliding to obstacles; four-tier board size and complexity contract, no minimum-move objective. | [`engine.js`](engine.js) |
| Rotation connectivity | Rotate tiles to connect complete networks; spatial planning. | [`engine.js`](engine.js) |
| Fragment assembly and rotation | Reconstruct pictures or notes from fragments; spatial and visual reasoning. | [`image-activities.js`](image-activities.js) |
| Transparent overlay | Exactly two sheets; Explorer: 2 digits, Adventurer: 1 digit, Expert: 2 uppercase letters, Legendary: 1 uppercase letter. Only one readable orientation (including upside-down); canonical template: The Broken Cancellation Stamp. | [`image-activities.js`](image-activities.js) |
| Memory recall | Recall words, numbers, objects or positions; working memory. | [`memory-rules.js`](memory-rules.js) |
| Inspection and weighing | Discover and compare evidence; deductive and experimental reasoning. | [`inspection-activities.js`](inspection-activities.js) |
| Crossing and periodic signals | Plan legal transfers and predict synchronized signals; sequential reasoning. | [`planning-activities.js`](planning-activities.js) |
| Jug and barrel | Measure target volumes using legal pours; conservation and planning. | [`jug-activities.js`](jug-activities.js) |
| Logic, code deduction, magic squares, small assignment and charades | Deduce answers, assign objects, solve number constraints or communicate a hidden target; logic and creative reasoning. | [`engine.js`](engine.js) |
| Listening | Recognize sounds, patterns and evidence by ear; auditory discrimination. | [`listening-audio.js`](listening-audio.js) |
| Lever reasoning | Explorer: helpful action; Adventurer: action that does NOT help; Expert: predict one movement; Legendary: predict two movements. Four qualitative choices, one physically correct answer, no formulas or calculations. Include playful objects and a silly distractor; humor may also be correct. Canonical template: The Enormous Lever. | [`planning-activities.js`](planning-activities.js) |
| Equal weight distribution | Explorer: 4 pieces, 2/2; Adventurer: 5 freestyle; Expert: 6, 3/3; Legendary: 6 freestyle. All pieces used once, equal weight, unique partition modulo side/order. Canonical template: The Wobbly Sled. | [`planning-activities.js`](planning-activities.js) |
| Mirror variations | Spot a mismatch, navigate linked paths, count reflections, paint symmetry, or reflect outline corners. | [`mirror-activities.js`](mirror-activities.js) |
| Other planning and mechanical activities | Predict routes, switches, distributions and experiments using their shared definitions; causal reasoning. | [`planning-activities.js`](planning-activities.js) |
| Animated shell game | Track a hidden object through three animated present swaps; replay freely. | [`variety-puzzles.js`](variety-puzzles.js) |
| Other visual, word, arithmetic and escape activities | Use shared authored mechanics for visual deduction, language, number sense and escape-room reasoning. | [`variety-puzzles.js`](variety-puzzles.js) |

## Product QA
Use [ADVENTURE_EVALUATION_RUBRIC.md](ADVENTURE_EVALUATION_RUBRIC.md) as the authoritative weighted scoring rubric for adventure evaluations.

Evaluate each changed adventure for enjoyment, story logic, puzzle relevance, clarity, playability, difficulty, variety, reasoning, answer leakage (including predictable answer positions and interactions that bypass reasoning), UI simplicity, readability, interaction stability and ending quality. Follow repository product QA; do not redesign working features merely to satisfy a historical pixel size.

Before implementing a new adventure, perform a second-pass review of every challenge and the adventure as a whole. Preview all challenges for owner approval.

Preserve compact story paragraphs, natural clue wrapping, shared controls and consistent visual scale per [UI_DESIGN_SPEC.md](UI_DESIGN_SPEC.md). Avoid redundant text, unnecessary buttons and decorative panels. Fix usability at the shared component level, keeping unaffected puzzles intact.

## Change management
UI-only fixes preserve stars, versions, rules and story. Substantial approved adventure redesigns increment only those adventure versions and reset their incompatible progress; no bespoke credit-transfer logic. Per-adventure compatibility follows [ARCHITECTURE.md](ARCHITECTURE.md) and [Firebase merge rules](firebase_migration_design.md). Keep current release guidance in the authoritative documents, not historical phase notes.

## Adventure Creator

All registered profiles can design their own adventure once Imaginary Island is permanently unlocked (eight distinct public adventures including the finale). Selected ideas receive a personalized follow-up, and completed personal adventures appear only for their owner. See [Imaginary Island design](imaginary_island_design.md) for the complete experience and owner workflow.

## Decoding and password families

Four reasoning families share existing answer controls and stable scene identities. Secret cipher, number relationship and digit-position deduction deliberately have **no prescribed difficulty tiers**; prioritize varied clues and unique solutions over fixed lengths. Secret cipher includes the Gardener, Bronze Key and Secret Bookshelf; only the Gardener receives the single warm clue board, without procedural solution hints. Number relationship includes Survival Island, Secret Shell Lock and Radio Code; preserve audio-only clues. Use ordinary numeric keyboard input for unrestricted codes; when a challenge provides a finite set of selectable digits or objects, retain or customize its selection controls, including the Secret Shell Lock selectable code slots. The canonical illustrated finite-digit UI uses explicit tap-slot-then-tap-digit interaction in any order, with instructions above the slots, selected-slot styling, no native input, stable disabled used digits, Erase for the selected slot, Undo and Reset, and Check enabled only when all slots are filled. Selecting a slot does not change the answer; replacing or erasing a digit releases it to the palette. Preserve leading zeros, partial slot state and existing completed credit. Digit-position uses existing right spot / right digit, wrong spot wording and supports exact-only or exact-plus-misplaced counts. Use the original authored clue sets and existing seeded selection among authored variants; do not generate new password clues procedurally. Preserve the Three Attempts' three-clue premise.

Coordinate decoding uses 3×3 at Explorer/Adventurer and 4×4 at Expert/Legendary. Direct coordinates and unit directional moves are equally valid; harder tiers require a reasoning transformation such as reverse reading order or opposite directions. The board engine's validateCoordinateDifficulty enforces size, valid route and the additional rule. Use column/row labels outside letter-only cells. Keep the original native tap/undo/check interaction.

Preserve IDs, star ratings and completed progress. Use a plain native numeric input for unrestricted number entry. For puzzles with explicitly supplied options, challenge-specific selection controls (including numbered shells, answer slots, Undo and Reset) are allowed. Leading zeros remain strings. Existing visuals outside the approved Gardener and coordinate changes stay unchanged.
