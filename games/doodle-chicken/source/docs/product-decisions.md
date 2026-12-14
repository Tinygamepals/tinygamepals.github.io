# Product decisions

M0 approved and M1 authorized on 2026-12-06. The architecture and isolated project path are approved.

| Decision | Implementation milestone |
| --- | --- |
| First-place finish gives one consumable in addition to placement and chest rewards. Apply victory unlocks before drawing uniformly from the eligible unlocked pool. | M2 |
| Use the documented friendly effects for world-specific hazards and the same rescue mechanics across worlds. | Tropical Island splash in M1. Other worlds in M2. |
| Unopened chests persist until claimed. | M1 |
| A mystery box encountered with both power slots occupied converts to five configurable coins and shows feedback. Award only once per box. Multipliers have no effect on the conversion. This supersedes the M0 proposed discard. | M2 |
| Refresh restores committed profile changes. Unfinished races and pending pickups are discarded, spent charges remain spent, committed finish rewards persist. Pause and background hide freeze the simulation without wall-clock catch-up. | M1. Consumed powers in M2. |
| Restart is always free. | M1 |
| Product and QA review and an initial child playtest are required before M2 authorization. | M1 review |

## v2 decisions

- B01–B06 remain release obligations. V2 removes the player tap cooldown while retaining safety bounds and deduplication. Win consumable and five-coin box overflow decisions stand.
- N01 requires 19 distinct original hand-drawn rivals per race. The authorized initial default is a 30-design library with a seeded selection independent of skill.
- N02 adds Costume Shop and Dressing Room, outfit mixing and one selected equipped costume ability. The two original consumable slots remain independent.
- N03 and N04 require unlimited individually owned and equipped decorative pets, including duplicates, with customization and egg acquisition. V2 rules supersede direct coin pet purchases and pet chest drops.
- N05 adds Pet Paradise, decorations and optional care. N06 adds seven Pet Arcade games and all six reward categories. Defaults for prices, tuning and exact unlock rules remain configurable proposals.
- V2 gates use M1 correction through M7 final polish. M2 authorization follows independent M1 review.

## Publishing preference

Publish tested Doodle Chicken updates directly to the existing Tiny Game Pals route. Use the public game URL for playtesting and review. Milestone review and approval still govern the scope of the next increment and final release. [Doodle Chicken](https://tinygamepals.github.io/games/doodle-chicken/)

## Expanded M1

Collection and paid slots, the shared functional store, decorative gem-purchase companions, the original eight powers with four acquisition paths, five complete new chest tiers, and win progression are now M1. Tropical Island remains free and is the only playable world in this milestone. The rival roster keeps its 30 stable identifiers and seeded selection. Later world, costume and pet-expansion gates remain in effect.

## v3 Pet Paradise requirements

V3 extends the confirmed v1, v2 and expanded M1 requirements. Finish outstanding expanded M1 work, then the remaining racing worlds and chicken costumes. Pet collection and the basic house designer ship together in M4. The full milestone sequence and acceptance gates are maintained in [the roadmap](roadmap-v2.md) and [the traceability matrix](requirements-traceability.md).

### M4 · Collect pets and give them a home

Pet Paradise is a dedicated destination in the main game navigation. Players start with a small customizable indoor house and outdoor playground, and can switch between available rooms, floors and outdoor areas. Every owned pet can live there, including duplicates. Each pet is individually identifiable and accessible. Ownership, residency and race companions have no artificial cap. Existing acquisition, eggs, hatch and customization requirements still apply. The basic designer must support decorating and saving indoor and outdoor spaces while players build their collections. M5A adds the complete construction tools, and M5B adds autonomous behavior and social life.

### M5A · Expand and build

Race victories unlock additional rooms, floors and outdoor spaces, growing the house into a mansion. Cozy Cottage, Happy House, Pet Mansion and Rainbow Palace are suggested progression names. Names and victory thresholds are configurable defaults. Special furniture can be bought with earned coins. Mini-game decoration rewards remain valid, and there are no real-money purchases.

Quick Build lets players choose premade rooms and customize them. Creative Build lets players place walls, floors, doors, windows, stairs and other components. Both modes can be combined in the same mansion. Use a forgiving, grid-assisted 2D editor for tablet touch, with catalogs, drag-and-drop, clear placement previews, move, rotate, resize and remove where appropriate, undo and redo, room and floor navigation, autosave and a clear building mode distinct from normal pet interaction. Walls, doors and stairs affect navigation. Prevent unreachable rooms and trapped pets while preserving player creations.

Preserve beds, playgrounds/slides, pools, gardens/treehouses, toys/stuffed animals and floating rainbow clouds. Offer premade furniture and the ability to draw original pieces in the shared studio. The player selects the furniture type at save time. The type determines supported interactions independently of artwork pixels. For example, a drawn strawberry classified as a bed can be slept in. Support sitting, sleeping, sliding, playing, swimming and climbing through shared interactive types. Save editable art separately from each placement. Provide sensible default anchors for sit, sleep, play, climb and slide, with simple adjustments as needed.

### M5B · Make Paradise feel alive

Pets explore and choose activities automatically. Players can also pick up pets and move them manually or place them at a supported interaction, such as a slide. A pet resumes autonomous behavior after a player-directed activity. Use shared navigation and activity selection across furniture, places and social interactions. Vary activity pacing and animations to avoid constant movement and repetition.

Assign and persist one personality when an individual pet is hatched, bought or unlocked by victory. Personality weights influence activity selection, animation, expressions and conversations. All personalities can still join any appropriate activity.

| Personality | Behavioral preference |
| --- | --- |
| Sleepy | Napping and resting |
| Silly | Funny dances and tricks |
| Adventurous | Exploring rooms and playgrounds |
| Friendly | Social activities |
| Energetic | Running and jumping |
| Foodie | Food and picnics |
| Creative | Painting and creative activities |
| Mischievous | Harmless pranks |

Each pet has automatically assigned, persistent favorites for food, toy, furniture and activity. Profiles may show undiscovered favorites as mysteries. Interaction can reveal a favorite with a clear positive reaction such as hearts, excitement, a sound or animation. Preferences influence behavior without creating care obligations.

All pets are friendly. Shared activities can form persistent best friendships and friendship groups that participate together. Use lightweight, bounded relationships and nearby social encounters. Avoid jealousy, negative friendship levels and required upkeep.

Five automatic surprise events are confirmed: silly pranks such as hiding toys, giving presents, outdoor water balloon fights, funny talent shows and group picnics. Start them when the participants and location fit. Use shared participant and location rules, animation sequences and dialogue. Events cause no damage, inventory or currency loss, pet penalties or scheduled-login requirements.

Pets communicate through short speech bubbles, emoji bubbles and expressions, and funny voices and sounds. Use authored reusable dialogue and local audio. Communication reflects activities, personality, favorites and friendships. Limit simultaneous speech and sounds and respect mute and accessibility settings.

Feeding, bubble baths, petting and cuddling, playing, bedtime and birthday parties are optional entertainment. Pets never become sick, die, disappear or suffer penalties from absence. There are no hunger timers, required daily chores or guilt-inducing notifications.

### M5C · Dress pets and create original outfits

The **Good Morning Costume Rack** is a named dressing station or decoration inside Pet Paradise. Players manually choose outfits per pet, preview and mix pieces, and change or remove items. Include hats, glasses, clothing, shoes, wings and accessories, with cute, cool and funny options. Every pet has an independent saved outfit. Outfits are decorative and never affect racing. Pets never change outfits automatically.

The Pet Fashion Studio reuses the existing editor and available tools, including unlocked special brushes and paints. Players draw a piece, select its clothing category, adjust its position, scale and rotation, and preview it on the selected pet. Editable pieces can be reused on multiple pets and mixed with premade items. Preserve the underlying pet art. Share the catalog, inventory, equipment and placement renderer used for chicken accessories and costumes.

## M3 costume implementation defaults

Crazy Hair uses a brief nearby honk and Mummy uses a short protective wrap. A single owned, equipped ability is selected per chicken, then snapshotted at race start independently from consumables. Activated abilities use a 20-second simulation cooldown. Pirate adds 10% to placement coins, rounded down. The first two victory outfits unlock at three and six wins. Ghost and Pirate discoveries use newly awarded Golden or better chests.

Costume Shop cards display rendered wearable thumbnails via the shared wearable renderer and clearly distinguish `owned`, `locked`, `affordable`, `unaffordable` (`Need coins` / `Need gems`), and `selected` states while keeping prices, unlock sources, and ability balance unchanged. The Dressing Room displays the player's actual chicken in the central preview stage and uses visual complete-outfit and slot-grouped mix-and-match tiles (`Head`, `Face`, `Body`, `Back`, `Feet`) with explicit `None` and `Clear outfit` controls, collapsed-by-default transform adjustments (`x`, `y`, `scale`, `rotation` with reset), and in-place DOM updates that preserve scroll position, focus, and expanded adjustment panels across ordinary equipment edits while staying reusable for the future Pet Fashion Studio.

The `feet` equipment slot supplies initial decorative footwear (`Oversized Shoes`, `Rainbow Socks`, `Mismatched Boots`, `Silly Flippers`) with the same transforms and persistence as costume pieces; footwear is strictly decorative and never affects physics or unlocks race abilities. All 14 costume abilities emit clear visual and Web Audio feedback (including Dinosaur roar arcs/growl, Clown honk, Crazy Hair spiky rays/boing, Superhero/Taco speed trails, Ghost translucency, Mummy protective linen bands, Banana peel drop ring, Princess/Unicorn sparkles, Astronaut float ring, Ninja sky-kick arc, Donut bounce ring, and Pirate placement bonus breakdown/chime), respecting persistent mute (`#mute-toggle`) and `prefers-reduced-motion: reduce` while keeping strengths, cooldowns, and stacking rules unchanged.

## Rival artwork style contract

Rival chickens must look like other elementary-school children drew them spontaneously in the same digital studio, not like teenager-polished character art or a unified professional vector mascot set. This section is the authoritative product/art contract for rival artwork and supersedes any earlier instruction permitting polished mascot-like rival illustrations.

- **Reference hierarchy:** `src/rivals/01-pip.png` (Design 01) and `src/rivals/02-bean.png` (Design 02) are the primary positive visual references. Designs `03`–`09` are child-accepted references, and `10`–`30` are initial library candidates pending individual child review. Do not replace reviewed designs merely to make the set look uniform.
- **Visual traits:** Use wobbly, imperfect, sometimes discontinuous outlines; scribbled uneven fills with visible gaps and occasional color outside the lines; simple shapes; irregular proportions; and expressive silly faces (uneven/googly eyes, crooked limbs, exaggerated beaks). Plain solid colors are fine; not every drawing needs every trait.
- **Diversity over templates:** Achieve variety across the 30-design library (and 19 simultaneous racers) via genuinely different silhouettes (round, skinny, triangular, square, long-necked), poses, eye placements, and roughly drawn accessories—not palette swaps of one body template. Avoid sophisticated shading, smooth curves, symmetrical construction, coordinated fashion, or polished gradients.
- **Runtime & framing invariant:** Store the 30 isolated whole-body transparent PNG assets in `src/rivals/` mapped to the existing stable rival identifiers (`01-pip.png` .. `30-pockets.png`). Preserve enclosed white details (eyes, white bodies/feathers) and ensure clean transparent edges over both light and dark racing backgrounds. Normalize visible bounds within the shared race art frame while preserving exact original aspect ratios and aligning each bird's feet (lowest visible pixels) to the platform lane baseline. Visual appearance remains independent of physics, colliders, speed, AI, deterministic selection, rewards, and player-authored drawings.

**Reusable generation brief for future rival art:** "A funny chicken drawn by a young elementary-school child using simple digital crayons and markers. Rough uneven scribbles, wobbly outlines, silly mismatched eyes, awkward proportions, and a distinct unexpected silhouette. Flat bright colors, minimal detail, no professional illustration polish, no gradients, no background or text. Whole chicken including feet, isolated with generous margins. Match the child-reviewed references 01 and 02 in spirit, not as recolors."

