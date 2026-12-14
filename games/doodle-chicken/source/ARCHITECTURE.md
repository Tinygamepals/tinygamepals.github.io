# Doodle Chicken architecture

## Catalog and saves

`src/catalog.ts` defines stable item identifiers, categories, power eligibility and tuning. Owning a cosmetic unlocks it globally. Each stable chicken ID holds its editable raster and equipment choices. The same catalog supplies pricing, ownership checks, preview, tool behavior and race equipment. Consumables use inventory counts and the two loadout slots only mark which items are available at race start. Costume ownership uses the same catalog and inventory. A chicken stores optional outfit pieces (including decorative `feet` slot footwear) and one eligible ability sourced only by owned costume pieces. `src/costumes.ts` owns authored art, slots, pricing, footwear and effects. `src/wearables.ts` positions layers from an artwork frame and normalized transform without editing the drawing and renders costume and per-piece thumbnails for `src/costume-ui.ts` with in-place DOM synchronization in `src/main.ts`. Rendering and colliders stay independent.

IndexedDB keeps the original database and object store. A first read of an M1 profile migrates its raster to the stable starter chicken and retains its wallet, results, existing chests, wins and ledger. Migration and the original snapshot are written in the same transaction. The profile retains a rolling backup for recovery. Old pending chests keep their already committed contents. Newly earned chests commit their powers at finish. A win unlocks its eligible pool before the independent victory power is drawn.

The transaction queue serializes balance changes and writes. Cosmetics reject additional ownership charges, slot purchases use the expected entitlement and consumables use request IDs. Concurrent or repeated race finishes, claims, rescues and charge uses are idempotent. Per-chicken edits are saved under the captured stable ID.

## Race

`src/race.ts` owns the fixed-step simulation and independently seeded track, rivals and mystery boxes. `src/effects.ts` owns effect durations, fall protection, speed modifiers and peel contacts. Visual equipment applies at render time or, for sound, on actual jump events. Premium brushes and paints alter pixels only when the Brush tool is used. Box charges live only in the race. Overflow adds fixed pending coins directly. Purchased or awarded inventory charges are deducted atomically at activation, before the effect is applied. A restart keeps the layout seed, discards unbanked loot and box charges, and never charges a fee.

Win progression affects the difficulty tier, with a capped increase to rival speed and gaps kept inside configured limits. Rival sprites (`src/rivals/01-pip.png`..`30-pockets.png`) are loaded and trimmed to visible alpha bounds by `src/rival-art.ts`, then drawn by `src/render.ts` preserving original aspect ratios with feet aligned to the lane baseline under [the rival artwork style contract](docs/product-decisions.md#rival-artwork-style-contract); they keep their own random stream and fixed geometry. Race livery and the decorative gem shop companions have no gameplay effects. Tropical Island remains freely available. All eight worlds share the same race engine and purchase ledger.


## Racing worlds

`src/worlds.ts` owns stable world keys, prices, gap templates, platform elevations and visual themes. `src/scenery.ts` draws these definitions in the shop, starting line and race. The race resolves a swept landing against the actual platform height so raised platforms, rescues and a high finish use the same geometry. Track ownership uses the existing inventory and atomic purchase path. An optional selected world and optional result world preserve compatibility with older saves and results, with Tropical Island as the default.

## Costume abilities and rewards

The race takes a snapshot of one owned ability sourced by an equipped costume piece (footwear in the `feet` slot never provides an ability or physics modifier). Passive modifiers apply only to the player. Button abilities use a separate simulation-clock recharge and never draw from consumable inventory. Speed, protection and gravity use the strongest applicable modifier. A weaker costume effect cannot shorten stronger timed protection. Visual and Web Audio ability feedback in `src/render.ts` and `src/cosmetics.ts` respects persistent mute (`#mute-toggle`) and `prefers-reduced-motion: reduce`. Pirate rewards are calculated and committed inside the ordinary exact-once finish transaction and surfaced on the results summary.

The profile adds optional outfit data and optional chest discoveries without a schema reset. Existing wins grant their reached costume entitlements once. Newly created Golden or better chests can reserve an undiscovered eligible costume. Reservations prevent duplicate pending discoveries, and claiming still uses the existing exact-once transaction.

## Deployment

This source directory is authoritative. Stage generated deployment files with `npm run stage`. Scoped repository CI runs the locked build, compares the generated files with the game root and validates the game before Pages publishes. See [build instructions](README.md).

## Pet Paradise architecture for M4–M5C

Review current studio, catalog, equipment and IndexedDB interfaces before extending them. The decisions below guide future implementation.

- **Creative editor.** Reuse one drawing engine for chickens, furniture and pet garments. Editor configurations supply document type, available tools and save metadata. Editable art has a stable ID and lives separately from furniture placements and outfit references. Use authored furniture classifications and reusable interaction anchors. Behavior never depends on pixel inference or an individual furniture drawing.
- **Ownership and equipment.** Extend shared catalog, inventory and transactional ownership for pets, eggs, furniture, decorations and costumes. Separate species definitions from individual pet IDs. Reuse equipment transforms and rendering layers for chicken and pet accessories, with per-pet position, scale, rotation and outfit choices. Pet equipment never enters racing physics or effects.
- **Layouts and simulation.** Separate authored furniture and activity definitions, player layouts, pet state, navigation and activity scheduling, social relationships, event scheduling and rendering. A shared, preference-weighted activity scheduler handles autonomous choices and resumes after directed activities. Use reusable animations, authored dialogue, local audio and bounded nearby social interactions. Validate structural navigation and provide a reversible recovery that preserves layouts and pets. Keep Quick and Creative Build in one layout model.
- **Durable state.** Use stable IDs for pets, art, furniture instances, rooms, costumes and relationships. Persist layouts, identities, assigned personalities and favorites, discoveries, meaningful friendship links and equipment. Reconstruct animation frames and other temporary simulation state. Keep migrations additive or recoverable and preserve existing drawings, currency, inventory and progress.
- **Scale.** Keep all owned pets accessible under large collections. Cull offscreen rendering, schedule activities and update offscreen pets less frequently. Store a bounded set of meaningful links per pet to avoid all-pairs storage and updates. A relationship bound is not an ownership, residency or companion cap.

### M4 pet data and Pet Paradise

The IndexedDB profile transaction remains the single write point for egg purchases, acquisitions, hatch taps and layout changes. The existing save version gains one additive pet record. Migration imports legacy kitten and dragon entitlements and equipped status without spending balances or replacing chicken equipment. An egg stores its outcome at acquisition and retains a hatch receipt, while its pet has a separate stable ID and appearance. A race egg is speculative until the ordinary finish transaction commits it.

Pet species, personalities, shop offers, egg odds and decoration definitions are authored data in `src/pets.ts`. The roster and Paradise share per-pet appearance and identity. Parade rendering is read-only and groups extra companions with a count. Paradise saves individual placements and positions, derives lightweight movement at render time and limits visible actors while keeping the entire collection navigable. The two M4 areas and simple proximity-based decoration reactions precede the mansion and advanced activity scheduler.
