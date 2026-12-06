> Archived design reference. Current runtime, persistence, scope and release requirements are in [ARCHITECTURE.md](ARCHITECTURE.md) and AGENTS.md. Historical migration requirements and implementation sequences below are superseded by P0. Remaining content work stays paused.

> **Current release priority — 2026-12-06:** Publish only **Beta and the Delivery
> Disaster**, then pause. Host 22 retains sources 22:0→22:1, 22:1→22:3,
> 22:2→22:4 and 35:0→22:2; new chapters are 22:0, 22:5 and 22:6.
> The seven-chapter detective comedy preserves the route/left-turn count,
> patrol prediction, circuit and actual number-memory activity. Its new
> inspections and final package assignment explain the jam/label mix-up.
> Adventure 35 is retired; 39 adventures remain visible. The underwater
> story and the successful Ghost Post Office pilot are unchanged.
>
> The other five child-selected mergers and the listening adventure are paused.
> Unfinished batch work, original specifications and authoring source are saved
> on `wip/all-mergers-paused-after-beta`; do not enable them without resuming
> that assignment. The earlier batch approval remains historical context,
> superseded for publication scope by this Beta-only instruction.

# Story-first content-curation proposal

Revised 2026-12-05 using the child's eight-question survey. Updated after positive Ghost Post Office gameplay feedback and approval of the underwater increment. This is not a commitment to a particular adventure count.

## Evidence and implementation boundary

| Survey question | Child's answer | Design implication |
| --- | --- | --- |
| Overall enjoyment | It's pretty fun. | Build on what works; do not replace the game wholesale. |
| Favorite adventure genre | A silly adventure. | Put comedy in the premise, character behavior and complications, not only the last sentence. |
| Favorite gameplay activity | Finding hidden clues. | Give observation and discoveries important jobs in the story. |
| Main reason to stop | The story is boring. | Story development is the main improvement opportunity; extra puzzles alone will not fix it. |
| Preferred length | Really long, if it's fun! | Preserve satisfying extended quests. Cut filler, not length for its own sake. |
| Preferred difficulty | A mixture of everything. | Keep demanding reasoning and alternate it with observation, experiments and lighter moments. |
| Favorite ending | Something really funny. | Build an ending that pays off an earlier clue, character habit or running joke. |
| Expanded Ghost Post Office | “It’s so much better.” Nothing disliked; story “a little weird, but it’s fine.” | Positive actual gameplay evidence supports connected story expansion. Keep the pilot unchanged. |

This is qualitative feedback from one child, not population research. The later pilot feedback is positive evidence for this approach, not proof that every proposed merger will be enjoyable.

**Approved increment: underwater consolidation only.** The user explicitly authorized implementation after the child played Ghost Post Office. Keep that pilot unchanged. Consolidate 24/29/36, validate migration before hiding donors, publish, then evaluate the underwater story before starting the robot consolidation. No additional survey is required to start this approved increment.

Keep the engine, profiles, simple linear play and independent Choose Adventure access. Broader changes and the collection reorder remain proposals.

## Priorities and proposed design-review weights

| Criterion | Proposed weight |
| --- | --- |
| Story, curiosity and immersion | 30% |
| Humor and memorable endings | 25% |
| Hidden clues and discovery | 20% |
| Puzzle fun and diversity | 15% |
| Meaningful reasoning and difficulty balance | 10% |

These are proposed design-review weights, not statistically measured preferences, an in-game scoring system or a precise numerical prediction of enjoyment. Use them to discuss why a pitch is promising and where it is weak. Do not fabricate survey-derived scores or average away a serious flaw. Solvability, fair clues, answer-leakage protection and progress preservation remain requirements regardless of weight.

### P0 — funny stories with genuine development

Each adventure needs an interesting beginning, a meaningful mission, changing circumstances and a satisfying ending. Use ridiculous situations, magical accidents, distinct character habits and concise dialogue while retaining suspense and dramatic stakes. A mischievous villain, escape, competition or disastrous experiment can be as worthwhile as a rescue. Not every adventure needs loneliness, a moral lesson or a welcome celebration.

A useful chapter outline is **goal → observation/action → discovery or consequence → changed goal**. It is a guide, not a required number of steps. A result must explain why the next task matters; “one more clue is waiting” is not a story development. Runtime titles, instructions, artwork and actual mechanics must agree. Do not explain away a weak story with long paragraphs.

Plan at least one comic complication before the ending and a payoff tied to an earlier detail. Let a joke change or escalate rather than repeating the same sentence. Humor can be quiet or physical; it should not interrupt every suspenseful clue with a gag. Preserve serious stakes and strong existing character arcs when they work.

### P0 — hidden clues and discoveries

“Hidden” means the child must notice and interpret something, not search for an invisible hotspot. Useful approaches with existing components include:

- A room illustration with a meaningful inconsistency, followed by a complete choice or typed hypothesis.
- A suspicious sign, marginal note or symbol pattern that decodes a location or explains an earlier oddity.
- Two individually ambiguous observations that become useful together, as in Golden Mask.
- A view, map or construction task that exposes a concealed passage or explains how a room works.
- An experiment whose real result distinguishes hypotheses without eliminating candidates automatically.
- A later problem that reuses an earlier visible clue or character detail. Briefly restate or show the needed information; never require unannounced long-term recall.

Reuse the existing visual, cipher, choice, sequence, experiment and construction components where they fit. Do not build an inventory, evidence-management screen or detective progression system. Artwork and clue sets still need authoring and validation before activation. Observe → decide → submit should beat random tapping. Do not highlight the relevant object, mark correct prefixes, cross out suspects or connect evidence for the player. Do not reveal a hidden message merely because its object was tapped if interpreting that message is the intended reasoning.

Keep natural experimental consequences, requested progressive hints and free retries. Early hints direct attention or suggest a strategy; they do not name the suspect, perform the next calculation or supply the next placement. Preserve full-solution submission where appropriate.

### P0 — endings with earned comic payoffs

For each pitch, write the setup and its eventual payoff together. Examples: a ladder introduced as a ridiculous precaution becomes necessary when cake floats to the ceiling; an inspector obsessed with straight pictures turns out to have posed upside down. The final joke should follow the child's successful actions, not make their work pointless. Avoid generic congratulations, automatic awards and interchangeable parties. A solved mystery, escaped curse, defeated prank or experiment gone hilariously right can be the ending.

### P1/P2 — substantial adventures and mixed thinking

Keep Mystery Mansion, School of Forbidden Magic and Cursed Carnival substantial. Preserve good reasoning, suspense and meaningful chapters. A long adventure is welcome when its discoveries and complications sustain interest. A short story is also valid when complete. There is no target adventure count, fixed chapter count or reason to aim at the previous illustrative total of 34.

Mix easy, medium and hard moments naturally. Do not broadly reduce difficulty or simplify a good puzzle to raise completion rates. Alternate observation, investigation, experimentation, construction, navigation, logic, creative/physical activity and occasional interesting arithmetic. Use source puzzle ideas selectively as inspiration, never as curriculum or a mandatory difficulty standard. Cuts require a story or entertainment reason, not a quota.

## Approved underwater increment and later pitches

### 1. The Palace That Forgot Which Way Was Up — implemented increment

Host ID 24 consolidates Coral’s Flying Camera, Sea-Star Messenger (29) and Coral Temple Builders (36). Genre: visual mystery and magical accident. Furniture is floating upward and the queen is stuck on the ceiling. Inspector Clack admits he only came to inspect a picture; Coral must find the cause and bring everything down gently.

| Chapter | Interaction and consequence | Comic setup / payoff |
| --- | --- | --- |
| A throne on the ceiling | Original overhead-photo board locates the palace entrance. Bubbles outside behave normally, so Coral investigates a local fault. | A smiling crab portrait seems unbothered by the ceiling furniture; Clack clings to a chandelier; his confused joke never claims the palace is safe. |
| The suspicious blue smear | Compare two traces against three objects. Neither trace identifies the machine alone; together they do. | Clack touches everything while ordering everyone not to touch anything. The machine’s feet lead behind the portrait. |
| The message behind the portrait | Original coordinate chart decodes which of three labeled cupboards conceals the controls. | A fallen hook has wedged the picture-hanging machine on TURN PALACE instead of TURN PORTRAIT. The ceiling soup now makes sense. |
| The machine’s missing support | Original temple plan/cube reconstruction restores the broken support and counts all cubes before switching safely. | Clack keeps the important plan in his helmet “where my brain can supervise it.” |
| Floor, please! | Reconstruct the four-card safety order from relational rules, then lower the furniture gently. | Soup lands in Clack’s helmet. The pictured crab is doing a handstand; turning the whole palace never could fix the portrait. The soupy helmet now protects the machine labeled PORTRAITS ONLY. NO PALACES. |

No new puzzle engine, inventory, branches or unlocks. Three original boards remain byte-compatible under their original room IDs. Two new chapters reuse choice/table and order-card components. Natural board feedback stays; no correct-prefix indicators or automatic elimination. Clues and safety order are checked only on submission.

**Explicit mapping:** `24:sky-castle:0 → 24:sky-castle:0`, `29:star-chart:0 → 24:star-chart:2`, `36:temple-blocks:0 → 24:temple-blocks:3`. Transfer ledger weights, checkpoint annotations, hints, attempts, manual flags and defect markers; retain run seeds. Preserve board/undo records under `sky-castle`, `star-chart`, `temple-blocks`. New chapters 1 and 4 receive no automatic credit. Old completed source adventures become earned checkpoints in the combined in-progress story. Displayed earned stars and weighted rewards stay equal; donor entries do not double-count them.

One-time per-profile backup stores the exact pre-migration main and board records. Verify writes, roll back failed writes, and invalidate old tabs. Imports apply the same idempotent mapping. Manual undo clears the corresponding solved board flag; Reset adventure clears all three source boards. Old donor links lead to host 24. IDs 29 and 36 remain validation-only aliases, hidden from selection after migration tests pass. Current visible collection: 40 adventures / 154 possible checkpoint stars; neither number is a target.

### 2. Beta's Twisty Delivery + Robot's Endless Round

**Working premise: Beta and the Department of Completely Wrong Deliveries.** Genre: mechanical detective comedy. A chef receives boots, a robot receives soup in a hat, and every complaint is stamped “DELIVERED PERFECTLY.” The goal is to trace and outsmart a ridiculous sorting error, not merely carry another late parcel.

- Recipient stamps, package shapes or route evidence provide a fair comparison; two clues should be needed where one would be obvious.
- Keep the broken-right-turn programming experiment when it helps reach the sorting machine. Retain actual movement/collision feedback.
- Use the patrol-cycle prediction to intercept the robot carrying the relevant log or label, giving that puzzle a specific investigative purpose.
- Reveal a jam-sandwich/label-scanner accident or an overconfident prank program through evidence. Do not announce the culprit before the child combines clues.
- Keep a circuit or recall task only if it advances that investigation. Replace redundant stages rather than accumulating them.
- Pay off a recurring misdelivery: the machine finally delivers its own hat to itself and formally complains that the hat is already occupied.

Only consider implementation after the underwater increment is played and reviewed and the next increment is approved. Preserve meaningful programming and pattern reasoning; do not turn the investigation into tapping whichever object is highlighted.

### Additional high-value consolidations, later

- **Pirate Map of Kindness + Island of Almost-Right Maps:** outsmart a boastful map forger. Compare all copies, combine genuine landmarks with a hidden mark and interpret the shell lock to find a secret passage. Keep the library-treasure reveal if it still surprises; seed its overdue-book or paper-hat joke earlier. This is an expedition and trickster contest, not another welcome party. Preserve the map deduction's reasoning.
- **Dragon Egg Rescue Shop + Pickles and the Feather Shield:** a nursery inspection goes disastrously wrong when hatchlings treat every official object as a toy. Trade strategically, infer a shield from feather/gem evidence and construct useful nursery flooring only where those actions solve the escalating accident. A tickly feather introduced early can ruin the supposedly silent final inspection. Do not automatically replace demanding trades or add a repeated jug to extend play.

These four consolidations remain the strongest proposals. Migration validation is required before retiring any donor. Other proposed mergers remain lower-priority options, not an automatic queue.

## Revised recommendations for every current adventure

This table preserves useful curation decisions while revising their narrative direction. “Keep” protects strong content; it does not require rewriting every joke or adding a clue to every existing chapter. All other unimplemented directions remain subject to incremental approval; underwater alone is approved now.

| ID | Adventure | Recommendation | Story / discovery / humor direction and puzzle selection |
| --- | --- | --- | --- |
| 1 | Survival Island | Improve | Survival comedy: Mango packs absurd escape supplies. Crystal clues reveal how to launch the dragon safely; a ridiculous object from the opening proves useful at takeoff. Keep one number pattern and the crab encounter; replace repetition only where it stalls the escape. |
| 2 | The Seven-Day Rescue | Improve | Retain the city's urgent cure mission, but make the sleepy shuffle and Beta's literal interpretations recurring complications. Recipe evidence, robot identity and the cupboard lock must change the rescue. The restored city develops an unexpected harmless side effect that was foreshadowed in the recipe. Keep mixed difficulty and Bella's meaningful signal game. |
| 3 | The Midnight Castle | Keep | Protect Oliver's family, curse, mirror plaques, keepsakes and creative homecoming. Preserve spooky discoveries and the frog transformation; do not convert the whole quest into a moral-choice sequence. Keep the latest Homecoming improvement unchanged. |
| 4 | The Lost City of Atlantis | Improve | Magical-disaster investigation: sea creatures have mistaken a royal mechanism for a washing machine. Fragments, odd currents and visual evidence reveal the error; the palace's “missing” item has been spinning in plain sight. Thin repetitive number gates, not the mission's suspense or length. |
| 5 | The Candy Kingdom | Merge with 25, later | Outsmart a candy trickster using pantry word clues, an honestly interpreted goblin trade and the rainbow bridge. Supplies and keys should expose the trick. Seed Sourpants's lemon transformation as a running warning, then earn its payoff; do not add a separate welcome celebration to every resolution. |
| 6 | The Cursed Carnival | Keep — flagship | Preserve the wheel, diary, key investigation, suspense and Oliver's wish to stop midnight. Comic booth mishaps can coexist with the emotional curse. Keep meaningful chapters and the surprising release of time; no blanket shortening or forced gag replacement. |
| 7 | The Mystery Mansion | Keep — flagship | Preserve investigation, code, experimental cupcake scale, navigation, construction and the culprit reveal. Clues should accumulate through rooms, with Whiskers's overconfident detective habits providing humor. Keep its substantial length and existing physical relief. |
| 8 | The School of Forbidden Magic | Keep — flagship / proposed finale | Preserve the extended academy quest, experiments, Phoenix gate, headmaster stakes and improved Golden Mask. Let Pickles's comic magical errors accompany real discoveries; preserve the memorable climax. Do not insert easier filler or replace the existing strong quest wholesale. |
| 9 | The Moonbase Mail Run | Improve | Lunar exploration comedy: moon rocks acquire postage stamps and a crater appears on the wrong map. Cargo observations and station clues reveal what has moved and why. Keep useful recall and one calculation, with a zero-gravity stamp mishap paid off at the end rather than another lonely addressee. |
| 10 | The Firefly Forest | Improve | A quiet tracking mystery: fireflies seem to be drawing rude pictures of a very dignified snail. Interpret the trail and visual inconsistencies before discovering the practical message. Keep physical play and pattern reasoning; keep dates only if the evidence genuinely needs them. |
| 11 | The Penguin Post Office | Improve | Comic winter investigation: a perfectly addressed parcel keeps returning covered in unfamiliar footprints. Packing evidence and ice navigation uncover the cause. Seed cocoa/ice confusion and resolve it with a specific visual joke; combine repeated sums rather than adding another guest rescue. |
| 12 | The Pirate Map of Kindness | Merge with 41, high-value later | Counterfeit-map expedition and contest of wits. Use map comparisons, shell interpretation and navigation to expose a boastful forger and find the secret library. Plant the ending's book/paper-hat joke before the reveal. |
| 13 | The Dinosaur Valley Rescue | Improve | Keep the baby/herd stakes, but include dinosaur-sized misunderstandings and a tiny helper's surprising competence. Tracks, nest evidence and caretaker clues should reveal the route, with an earlier supposed “monster” noise receiving a funny explanation. Retain demanding reasoning and a physical beat. |
| 14 | The Cloud Bakery | Improve | Magical disaster: an enchanted cake grows beyond the bakery and starts appropriating cloud-shaped objects. Ingredient equations, oven experiments and Rainbow Icing identify and reverse the specific mistake. Escalate Chef Puff's bad measuring habits; pay off an early ingredient or label in the resolution. Preserve Rainbow Icing; do not merely make a cake for another lonely guest. |
| 15 | The Clockwork City | Improve | Mechanical mystery and timekeeping farce: the festival bell insists it is a chicken. Layer evidence, missing parts and a key investigation explain the fault. Align the title with the actual layer widget. Remove an expression only if redundant; do not assume hard chapters are boring. |
| 16 | The Coral Express | Improve | Train mystery: suitcases appear in impossible places and the guard blames invisible passengers. Route evidence, signal clues and the luggage-lift experiment reveal a concrete culprit or accident. Seed the guard's hat/suitcase confusion and pay it off; avoid another simple bring-everyone-home plot. |
| 17 | The Library of Lost Dreams | Improve | Literary escape: characters have edited the book's rules and Bookmark is accused of eating the ending. Mirror text, page observations and witness clues uncover a hidden route through the story. Keep recall and expression reasoning where they advance the mystery; finish with a surprising callback, not an automatic “write something kind” lesson. |
| 18 | The Starlight Observatory | Improve | Cosmic mischief investigation: constellations keep rearranging into silly pictures. Compare observations, decode a relevant signal and construct the telescope mechanism to discover who or what is doing it. An odd star pattern from the opening becomes the final visual joke. Preserve substantial reasoning without stacking unrelated numerical locks. |
| 19 | The Crooked Fountain | Improve | Keep the toothbrush catastrophe as a compact complete comedy. Tiling changes the water flow, labels direct it and navigation recovers the absurd object. Give the culprit current a concrete clue and pay off Pickles's claim that his toothbrush can swim. Replace generic transitions, not useful chapters. |
| 20 | The Ghost Post Office | Keep current expanded pilot unchanged | Existing birthday mission, mirror address, runaway bag, Nib and ceiling-cake callback are published. **The child played it and said “It’s so much better,” with nothing disliked.** Do not change it or merge seats now. Do not generalize its loneliness/party structure to the rest of the collection. |
| 21 | The Volcano's Lost Picnic | Improve | Survival farce: a volcano keeps issuing extremely polite warnings while an absurd picnic item complicates the crossing. Choose the stronger route challenge instead of keeping two optimizations by default; use a clue to change the plan and pay off the warning/item. Short or long depends on what remains fun. |
| 22 | Beta's Twisty Delivery | Merge with 35 — second candidate | Investigate ridiculous misdeliveries through recipient clues, programming and a patrol rendezvous. Keep experiments that reveal the sorting fault, not an automatic checklist of repairs. Pay off the jam sandwich or occupied hat. See the implemented outline above. |
| 23 | The Secret Under the Rugs | Improve | Room investigation: a jingle, crossed objects and hotel testimony uncover a suspicious key and its unexpected owner. Keep the strong rug experiment; transfer a worthwhile pencil variation rather than repeat it immediately. Drop unrelated dates. Whiskers's insistence that rugs cannot be suspects should return in the ending. |
| 24 | Coral's Flying Camera | Implemented host with 29/36 | Investigate the upside-down palace using views, a hidden message and consequential reconstruction. Preserve independently interpreted observations and the portrait callback. Select the best donor tasks; do not concatenate them. See the implemented outline above. |
| 25 | The Two-Key Treasure Stall | Transfer worthwhile content to 5; retire only after migration | Keep strategic trading as evidence or a necessary purchase in the candy trickster story. Do not carry over a repeated jug and price lock merely to preserve every stage. Retain meaningful trade reasoning and an appropriately comic goblin personality. |
| 26 | Pickles and the Feather Shield | Transfer to 38, high-value later | Use feather/gem deduction to explain and contain the nursery's magical inspection accident. Keep typed complete-answer checking and a static scale; the feathers should matter to the plot and joke, not become a solution animation. |
| 27 | The Midnight Animal Parade | Conditional merge host with 30 | Performance comedy or a friendly competition: a rival's absurd entrance disrupts the parade. Ordering clues, one meaningful decoder and portal timing recover the show; the punctual tortoise or waving clock pays off a setup. Select between shoes and punched tags rather than preserving every lock. |
| 28 | The Cauldron of Changing Runes | Improve | Magical accident: a supposedly invisible potion makes every embarrassing mistake visible. Rune prediction, a side-view observation and bottle evidence uncover the switched ingredient. Keep transformations with distinct reasoning; end with a consequence of an earlier bottle detail, not a generic party. |
| 29 | The Sea-Star Messenger | Transferred to 24 with tested migration | Its coordinate message should expose the concealed palace mechanism or a needed instruction. The child must interpret it and connect it to earlier evidence. Do not turn decoding into a narrated answer or another standalone delivery. |
| 30 | The Picnic Between the Minutes | Conditional transfer to 27 | Use actual clock movement to expose or resolve the parade's timing mishap. A tortoise's impossible punctuality can be evidence and a running joke. Transfer only if it strengthens the whole story. |
| 31 | The Snowflake Letter | Improve | Exploration and coded correspondence: someone is sending impossibly warm letters from winter. Folding, route evidence and a window silhouette locate the explanation. Let the reply transform an early clue into a joke; retain strong spatial reasoning and avoid generic “seal” gates. |
| 32 | The Ghost's Disappearing Seats | Conditional merge with 20 after pilot feedback | The reverse-swap puzzle might explain a later party seating prank, replacing a weaker stage rather than automatically extending the pilot. Keep the best layer variation elsewhere if useful. No merger or seat expansion until the child plays the new Ghost Post Office and the next increment is approved. |
| 33 | The Lantern Tower Signal | Improve | Exploration and mistaken identity: tower messages describe an alarming airship, but visual evidence tells a stranger story. Coloring, cable experiments and landing construction progressively identify it. Seed the pilot's absurd boast or cargo detail; make the final reveal surprising rather than another welcome signal. |
| 34 | The Bridge of Matching Stones | Improve | Construction challenge or friendly contest: a very small crab demands a bridge suitable for its enormous flag. A matching chain, meaningful route choice and a jammed mechanism must serve that goal. Remove a layer task only if filler; pay off the size mismatch instead of shortening automatically. |
| 35 | The Robot's Endless Round | Transfer to 22 after approval/migration | Preserve patrol-cycle prediction as the evidence-bearing robot rendezvous. The repeating route is part of the sorting mystery, not an isolated timetable problem. Never retire the donor before progress mapping is tested. |
| 36 | The Coral Temple Builders | Transferred to 24 with tested migration | Preserve cube reconstruction as repairing the palace mechanism's support/counterweight. Retain the plan and natural add/remove feedback. The repair must change the situation, not merely open another arbitrary door. |
| 37 | The Four Gate Festival | Improve | Mischievous gatekeepers and a disguise competition, rather than simply placing invitees. Assignment rules and a side-view clue expose a playful impostor or stolen banner. Keep Welcome Procession's short physical variety and a callback involving a costume that almost worked. |
| 38 | The Dragon Egg Rescue Shop | Merge host with 26, high-value later | A nursery inspection escalates into a magical performance disaster. Strategic trades, symbolic shield reasoning and useful construction resolve different consequences. Keep demanding choices, remove the repeated jug if redundant and pay off the tickly feather. |
| 39 | The Three-Crystal Lighthouse | Improve | Experimental comedy: the light keeps projecting the keeper's underwear instead of a harbor signal. Crystal experiments, a relevant view and decoded evidence trace the optical fault. Seed the keeper's obsession with an ordinary hat; the repaired light's final picture should be an earned callback. |
| 40 | The Singing Window | Improve | A musical curse has made a window sing at exactly the wrong moments. Rune restoration, cipher clues and stage/garden construction reveal the missing verse or heckler. Keep the certified Latin puzzle and distinguish the cipher from construction. Let an early misheard lyric return meaningfully in the resolution. |
| 41 | The Island of Almost-Right Maps | Transfer to 12 after approval/migration | Retain the need to compare all map copies and distinguish the real one. A hidden mark and earlier expedition evidence should make exposing the forger satisfying, without auto-eliminating maps or announcing the answer. |
| 42 | The Lantern Garden Promise | Improve | A magical boundary dispute or construction contest: someone has moved the garden's moonlight. Keep the strong partition puzzle and only the code/trade that explains and fixes the mischief. A character's literal interpretation of a sign supplies the payoff; no forced moral finale or arbitrary shortening. |

## Implementation sequence and gates

1. **Ghost Post Office played: positive feedback.** Keep it unchanged; record “so much better,” nothing disliked, and “a little weird, but it’s fine.”
2. **Underwater implementation explicitly approved.** No additional formal survey is needed to begin.
3. **Implement and publish only the underwater consolidation.** Validate the causal story, every modified puzzle, source progress mapping and profile/backup/import/reset behavior before retiring donor cards.
4. **Evaluate underwater gameplay before further consolidation.** Do not begin the robot implementation automatically after tests pass.
5. **Approve and implement the robot consolidation**, then evaluate it in the same way.
6. **Correct runtime story/mechanic mismatches and generic transitions** in small batches. Titles, objectives, consequences and controls must agree. Do not replace functioning puzzles merely for consistency of genre or length.
7. **Improve Atlantis and other repetitive full-length adventures**, preserving strong chapters and expanding where a good complication warrants it.
8. **Consider the pirate/map and dragon/shield consolidations**, then other candidates, one bounded increment at a time. Validate migrations before donor retirement.
9. **Review the whole collection's narrative diversity**, then apply a revised recommendation order only after content settles. Keep direct selection and linear adventures; add no unlocking system.

## Provisional sequence, not a finalized catalog

Distribute the flagship quests: Mystery Mansion early, Cursed Carnival around the middle and School of Forbidden Magic as the proposed finale. Preserve their substantial stories. Alternate story tone, genre, practical length and principal activity; a difficulty label alone does not determine placement. A long mystery can be followed by short visual comedy rather than another long investigation.

An illustrative host sequence, conditional on future approved content and mergers:

- Opening: **20 Ghost Post Office → 1 Survival Island → 24 Coral's palace mystery → 5 Candy Kingdom → 22 Beta's investigation**.
- First flagship and contrasts: **7 Mystery Mansion → 9 Moonbase → 38 dragon nursery → 11 Penguin Post Office → 37 Four Gate Festival → 28 Cauldron → 33 Lantern Tower → 12 Pirate maps → 15 Clockwork City → 23 Rugs → 40 Singing Window → 21 Volcano**.
- Middle flagship onward: **6 Cursed Carnival → 14 Cloud Bakery → 31 Snowflake Letter → 4 Atlantis → 16 Coral Express → 2 Seven-Day Rescue → 34 Bridge → 10 Firefly Forest → 39 Lighthouse → 27 Animal Parade → 18 Observatory → 3 Midnight Castle → 17 Dream Library → 19 Crooked Fountain → 42 Lantern Gardens → 13 Dinosaur Valley**.
- Proposed final substantial quest: **8 School of Forbidden Magic**.

This is a starting arrangement, not a count target, difficulty ladder or implementation instruction. Revisit adjacent endings/openings after the actual stories exist: avoid repeating a postal setup, culprit reveal, celebration, visual engine or hard sequence merely because the labels differ. A short/easy label does not make a story an expendable breather. No catalog reorder is implemented by this document.

## Progress and migration contract — unchanged

The earlier exact count constraints were relaxed. The published pilot currently has four standard checkpoints; the visible catalog now has 40 adventures and 154 available stars. Those numbers describe the present build and are not success metrics. Preserve the ghost-mirror ID, original reasoning, saved board, Undo history, hints and earned star. Existing expansion handling retains old mirror credit and continues at the new chapters, with a selected-profile backup before persisting corrections.

Before any later merger, removal or reorder:

- Define an explicit, versioned **source scene ID → destination scene ID** mapping. Never infer a scene from its new display or array position.
- Retain retired adventure IDs as aliases for old saves and links; migrate board state separately from reward records.
- Back up and validate the whole operation, make it idempotent and preserve already-earned rewards even if they exceed a reduced future maximum. Do not award a transferred checkpoint twice.
- Preserve profiles, seeds, partial positions, manual overrides and unselected profile records. Test import/export, weighted legacy ledgers, solved/partial boards, Undo/Reset and stale tabs.
- Do not retire a donor until the mapping and its migration are validated. The explicit underwater mapping above is implemented; later mergers require their own validated mappings.

Keep the existing engines and simple linear gameplay. No branching paths, inventory, evidence-management system, optional-versus-mandatory modes, new difficulty system or complicated progression.

## Evaluation with the child

Ask what made them curious, which clue they noticed, what surprised them, where they wanted to stop and what ending they would tell someone about. Notice whether they connect an earlier detail to a later discovery without the game doing it for them. Distinguish a difficult but enjoyable struggle from boredom. Do not prompt them to praise the planned joke or infer their preference from completion alone.

A successful adventure is enjoyable, memorable and worth retelling. Technical validation establishes fair, functioning puzzles and safe progress handling; it does not establish that the story is fun.
