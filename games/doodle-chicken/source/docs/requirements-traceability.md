# Requirements traceability matrix

M0 baseline. All suites and procedures listed here are planned. No acceptance cases have been run. Each grouped row names the planned owning module and the tests or procedures that will produce evidence.

| Requirement or QA IDs | Scope | Planned owner and evidence | Gate |
| --- | --- | --- | --- |
| PRODUCT confirmed identity and scope | Doodle Chicken, original standalone project and assets, no prototype import or Legendary Adventurers integration | Build and source inspection, asset provenance, U05 | M3 |
| D01 | Studio first, top-right Race, blank gate and hint, free slot and initial wallet | Studio and profile, browser fresh-profile spec | M1 |
| D02 | Pencil, crayons, brush, marker and DPR 1/2/3 mapping | Studio, browser drawing spec with pixel sampling | M1 |
| D03 | Eraser and bucket restore or fill alpha with bounded and open regions | Studio, raster unit and browser responsiveness checks | M1 |
| D04 | Picker, width, shapes, stamps and exact undo/redo with redo invalidation | Studio, raster history and tool browser specs | M1 |
| D05 | Clear confirmation and undo, pointer cancel and off-canvas release | Studio, browser pointer lifecycle spec | M1 |
| D06 | Actual transparent art as racer, tall/wide/tiny crops and fixed collider | Studio export and race renderer, raster unit and browser visual checks | M1 |
| D07 | Editable drawings, rename, duplicate, reload, free slots and paid expansion | Collection and profile, browser lifecycle and slot transaction tests | M2 |
| R01–R02 | 20 distinct racers, countdown, automatic running and unlimited timed taps | Race simulation, seeded clock tests and input browser spec | M1 |
| R03–R04 | Descending landings, swept collision, hazard fall, rivals advance, safe paid rescue | Race and economy, simulation fixtures and rescue browser flow | M1 |
| R05–R06 | Free restart, abandon, pause and tab visibility | Race and profile, simulation clock and browser lifecycle tests | M1 |
| R07–R08 | Overtakes, ties, 1st and 20th, exact-once finish across duplicate entry and navigation | Race and economy, seeded crossing fixtures and production browser rewards flow | M1 |
| R09–R10 | Selector and scaling through tier 5, all eight distinct worlds and reachable geometry | Config and race, tier fixtures, track checks and visual inspection. Full 14,400-case completion sweep at M3 | M2/M3 |
| P01–P02 | Mystery-box temporary charges, full slots, owned charges, explicit selection and spending | Race powers and economy, simulation and browser inventory tests | M2 |
| P03–P04 | Bubble Shield, Rainbow Star priority, Rocket Boost, Super Wings and Coin Magnet | Race powers, deterministic effect and pickup tests | M2 |
| P05–P06 | Freeze Blast, Banana Peel, Double Rewards, Star expiry, effect refresh/combinations and timers | Race powers, seeded interaction and clock tests | M2 |
| PRODUCT power acquisition | Mystery boxes, shop, chests and race wins | Race powers and economy, P01/P02/E02/E05. Direct win award rule pending product decision | M2 |
| E01–E02 | Unique pickups, placement bonus, guaranteed chest and persistent exact-once claim across five chest tiers | Economy and profile, deterministic odds and payout fixtures, finish/claim reload flow | M1 basic, M2 full |
| E03 | All backgrounds, brushes, paints, accessories, sounds, jump effects, pets, tracks and powers | Shop, catalog-driven browser purchase/equip checks and visible or audible verification | M2 |
| E04–E05 | Insufficient funds, rapid taps, stale UI, corrupt saves, unlocks, slots and no real-money flow | Profile, economy and shop, transaction and corruption fixtures plus browser flows | M2 |
| U01–U02 | Portrait, landscape and desktop, touch target and scroll constraints, keyboard play and focus | UI and studio/race input, viewport, keyboard and focus browser suite | M3 |
| U03–U04 | Mute, reduced motion, flash and contrast checks, profile recovery and backup | UI and profile, browser settings/recovery specs plus visual and audio inspection | M3 |
| U05 | Offline after load and absence of tracking, accounts, ads, payment or external dependency | Production build, browser offline/network assertions and source audit | M3 |
| F01–F02 | 60-second frame profile, p95 target, 20 consecutive races and bounded resource use | Race renderer and UI, production traces and representative desktop/mobile checks | M3 |
| QA balance gates | 100 seeds per world/difficulty/tier, strategy outcomes and affordability | Balance harness, 14,400 seeded completions and strategy report | M3 |
| QA human playtest and release | Creator draws, races, recovers, uses powers, claims rewards, shops and unlocks a slot | Observed playtest following QA.md, followed by creator/product/QA decisions | Release review |

## M1 implementation and test paths

The M0 rows retain the full specification. This section tracks the shipped scope. Deferred portions remain pending.

| Acceptance scope | Implementation and executed test path | M1 result |
| --- | --- | --- |
| D01–D05 | Studio and screen controller. `tests/game.browser.ts` drawing tools, cancellation, fill, exact pixel history and blank profile. | Pass, Chromium and WebKit, including targeted dialog rerun |
| D02/D06 | Studio and race renderer. `tests/game.browser.ts` three DPRs, unusual-art crops, full production race and screenshot. | Pass, both engines |
| D07 partial | Studio and profile. `tests/game.browser.ts` production loop and tablet refresh test. Slot duplication, expansion and collection deletion are M2. | Pass for art and name refresh; remaining cases not run |
| R01–R03 | Race model. `tests/rules.test.ts` ID-tagged physics checks and `tests/game.browser.ts` production loop. | Pass |
| R04–R06 | Race model, profile and screen controller. `tests/rules.test.ts` ID-tagged checks and `tests/game.browser.ts` production loop, unaffordable rescue, free restart and abandon. | Pass |
| R07–R08 | Race model and profile. `tests/rules.test.ts` ranking, 20th-place completion, transaction replay. `tests/game.browser.ts` finish, reload and chest claims. | Pass |
| E01–E02 basic | Race model and profile. `tests/rules.test.ts` unique pickups, placement bands, chest odds and claim replay. `tests/game.browser.ts` finish and chest persistence. | Pass for M1 |
| U01 preliminary | CSS, studio and race input. `tests/game.browser.ts` tablet and phone-sized touch, DPR-2 reload and scroll checks. | Pass in emulation; physical iPad not run |
| F01 preliminary | Race and renderer. `tests/game.browser.ts` five-second production frame measurements. | Measured: Chromium 59.40 fps / p95 16.8 ms, WebKit 49.95 fps / p95 33 ms. Full gate not run |
| First-race geometry and balance | Track and race model. `tests/balance.test.ts` 100 Tropical Island Easy seeds per strategy. Full multi-world gate beyond M1. | Pass, 100/100 deliberate Easy completions. 400 attempts total |
| First-place bonus and power overflow | Approved in `docs/product-decisions.md`. Not run. M2 will implement and verify victory unlock ordering, uniform selection and exact-once five-coin overflow. | Not run, M2 |

## Deferred acceptance

Full D07 slot purchase, duplication and deletion, R09 win scaling, R10 eight-world validation, P01–P06, full E02 consumable rewards, E03–E05, full U01–U05 and full F01–F02 have status **not run for M1**. The M1 tests exercise the live wallet without negative balances, replay finish and claim operations, and spot-check keyboard pause and touch controls. Those checks do not close the corresponding later-milestone acceptance cases. The child playtest and product and QA release decisions are pending.

## v2 crosswalk

[Incoming requirement audit](audit-v2.md) distinguishes verified, partial and missing features. [Revised milestones](roadmap-v2.md) supersede the old M2/M3 roadmap. Original QA cases remain mapped above.

| IDs | Requirement and verification | Gate / current status |
| --- | --- | --- |
| B01 | Studio and ten tools D01–D06; art/name refresh D07; paid slot, duplicate/delete and entitlement D07/E05 | M1 existing subset exercised; full collection not run, M2 |
| B02 | Running, taps, track, fall/rescue/restart, 20 racers, rank R01–R08; difficulty scaling R09 | M1 core; player rapid taps in `tests/rivals.test.ts`; win progression not run, M2 |
| B03 | Eight distinct worlds and friendly hazards, R10/E03/E05 | Tropical Island exercised; rest not run, M2 |
| B04 | Pickup and rank ledger, chests and exact-once payout E01/E02/R08 | M1 currency subset; consumables not run, M2 |
| B05 | All original store categories and actual effects E03–E05, with v2 pet acquisition rules | Missing, M2/M4; not run |
| B06 | Eight powers P01–P06, victory grant and full-slot five-coin overflow E05, tap behavior R02 | R02 exercised; powers missing, not run, M2 |
| N01 / V01 | Kid-drawn silhouettes, all 30 transparent PNG assets (`01`–`09` child-reviewed, `10`–`30` candidates), stable names and 19 unique seeded picks, aspect-preserving baseline alignment, collider invariant; `tests/rivals.test.ts`, Chromium/WebKit browser race & PNG checks, contact sheet | Automated pass. Visual QA verified in browser emulation; candidates `10`–`30` pending individual child review |
| V02 | `tests/game.browser.ts`, `tests/rules.test.ts`, `tests/balance.test.ts` and production screenshots | Pass for M1, Chromium and WebKit. See v2 QA report |
| N02 / C01–C04 | Ownership sources and charges; mix/fit and persist outfits; one ability and two consumables; effect combination and expiry | M3 implemented. See C01–C04 evidence below. |
| N03 / T01–T03 | 12 species and acquisition routes; persistent hatching/duplicates; unlimited equip and identical seeded race outcomes with pets | M4 implemented. See M4 core pets evidence below. |
| N04 / T03–T04 | Parade counts, hazard visibility and independent persistent instance editing | M4 implemented. See M4 core pets evidence below. |
| N05 / H01–H02 | Six home decoration categories and placement, six care interactions, no neglect or loss | M5, not run |
| N06 / A01–A03 | Seven playable titles, all six reward categories, retry/abandon, independent painting and no farm or double claim | M6, not run |
| X01 | Full mixed-profile migration and quota recovery | M4/M7, not run; M1 schema unchanged and basic persistence covered in V02 |
| X02 | Full device, offline, accessibility, audio/motion and endurance/pet stress validation | M7, not run; M1 emulation and initial frame samples only |
| X03 | Full 14,400-scenario sweep, costume combinations and affordability | M7, not run; M1 initial 400 Tropical Island strategy runs only |

## Expanded M1 supersedes the earlier M1 scope

| Scope | Implementation evidence | Remaining |
| --- | --- | --- |
| D07 / B01 collection | Stable IDs, per-chicken raster and equipment, one free slot, earned-currency slot purchase, switch, duplicate and delete. `tests/expanded-m1.test.ts` and expanded browser flow. | Physical iPad review. |
| E03–E05 / B05 store | Catalog drives categories, pricing, purchases, ownership, previews and applied effects. Unit tests cover each SKU and equip category. Browser flow purchases accessories, brush and boost. | Spot-check audio and all cosmetic variants on physical devices. Other tracks and complete pet catalog are later. |
| P01–P06 / B06 powers | `src/effects.ts`, `src/race.ts`, `src/profile.ts`. Unit tests cover all eight effects and acquisition rules, race-only boxes and fixed overflow. Browser tests activate a bought boost and verify charge persistence. | Physical iPad inputs and broader effect-combination balance. |
| R09 / B02 win scaling | Tier progression and capped speed and gap configuration. `tests/expanded-m1.test.ts`, Easy and Hard samples. | Broad difficulty and tier balance, including all worlds later. |
| E02 / B04 reward tiers | Tests reach five tiers, cover saved chest powers and exact-once victory and chest grants. Old awards retain their original contents. | Broader economy calibration. |
| R10 / B03 worlds | Tropical Island is free and playable. The Tracks category shows only the delivered track. | Remaining seven worlds and purchases are M2. |
| N01 / V01 and X01 subset | Replaced procedural SVGs with 30 kid-drawn raster PNG sprites mapped to existing rival IDs, normalized without distortion or baseline floating. Round of 19 unique rivals and all 30 PNGs tested. V1 profile migrates cleanly. | Individual child review of candidates `10`–`30` and future X01 scenarios involving advanced inventory and pets. |

## v3 Pet Paradise acceptance

These cases are planned. Earlier requirements and acceptance cases remain applicable.

| ID | Gate | Acceptance evidence |
| --- | --- | --- |
| PP01 | M4 | Open Paradise from the main navigation while collecting pets. Decorate and reload indoor and outdoor areas. Navigate available rooms, floors and outdoor areas. Locate duplicate pets by distinct IDs. |
| PP02 | M5A | Expand through counted race victories and unlock new rooms, floors and outdoor areas. Combine premade and custom construction. Verify touch placement, previews, edit operations, undo/redo and autosave. Exercise door, wall and stair navigation and recovery without losing designs or trapping pets. |
| PP03 | M5A | Draw and classify custom furniture, adjust an anchor, place multiple instances, reload and observe a pet using it. Cover representative interactions from the six confirmed categories and verify coin purchases and the shared decoration reward grant. Arcade sourcing is integrated at M6. |
| PP04 | M5B | Observe automatic exploration. Pick up a pet, place it at an interactive fixture, observe the directed action and confirm autonomous scheduling resumes. |
| PP05 | M5B | Verify independent identity and persisted personality assignment for hatch, purchase and win acquisition. Exercise all eight preference configurations and verify activities remain accessible across personalities. Discover and reload all four favorite types, with a positive visible or audible response. |
| PP06 | M5B | Shared activities form persistent best friendships and groups. Pets remain friendly, join group activity and retain meaningful links after reload. Verify bounded links and nearby processing in large collections. |
| PP07 | M5B | Deterministically trigger all five events with valid participants and locations. Verify no damage, inventory or currency consumption, penalties or scheduled-login conditions. Verify authored speech, emoji/expression and sound, clutter limits, mute and accessibility. |
| PP08 | M5B | Complete all six care interactions. Reopen after simulated absence and verify no care penalty, timers or pet loss. Existing H02 obligations still apply. |
| PP09 | M5C | Use the named rack to preview, mix, change and remove outfits on individual pets, including duplicates. Verify independent saved outfits, manual selection and no impact on fixed race outcomes. |
| PP10 | M5C | Draw custom pieces with shared tools including unlocked premiums. Set category and transform, preview on a pet, mix with premade pieces, reuse one design on multiple pets and reload. Underlying pet art stays intact. |
| PP11 | M7 | Run representative browser journeys covering compatible old saves, layouts, pets, art and equipment. Profile large, uncapped collections for responsiveness and individual access. Test iPad-sized portrait and landscape touch and record physical-device coverage separately. |

## M2 worlds

R10 is exercised by 144 deterministic finishes across eight worlds, three base difficulties, two progression endpoints and three seeds. `tests/worlds.test.ts` checks track ownership, repeat purchase behavior, selected track and result identity. The focused browser run covers buying Candy Land, reload, themed rescue, free restart and existing Tropical Island flows on Chromium and WebKit. Full cross-world balancing and physical iPad play remain later verification.

## M3 Costume Shop and Dressing Room

C01–C04 use `tests/costumes.test.ts` for purchases and ownership, chest reservations, victory entitlements, shop card states and thumbnails, visual Dressing Room markup, decorative `feet`-slot footwear isolation, per-chicken placement, exact-once rewards, all passive and button effects with feedback state/mute coverage, and consumable priority. `tests/game.browser.ts` (Chromium and WebKit emulation plus visual QA screenshots) covers Costume Shop thumbnails and state indicators, dropdown-free visual Dressing Room with scroll/focus/expanded-panel preservation across equipment edits, footwear in the `feet` slot, an unusual original drawing, mute persistence, tablet and phone layouts, and an activated costume ability with on-screen feedback beside the two consumable slots. Physical iPhone/iPad testing and broader balance remain open.

## M4 core pets

| Requirement | Evidence |
| --- | --- |
| N03–N04 Pet species, acquisition, duplicates, identity, equipment and appearance | `tests/pets.test.ts` exercises old entitlements, race and shop eggs, hatch receipts, duplicate identities, affordability, victory grants and 500 equipped pets. The M4 browser flow exercises egg purchase, tap-hatching, renaming, equipping and an existing drawing across reload. |
| N05 / PP01 Basic Paradise | `tests/pets.test.ts` covers indoor and outdoor layout state and movement. The M4 browser flow covers area switching, touch placement, pet repositioning, an optional care activity and reload in iPad-sized viewports. Mansion construction, expanded activity scheduling, friendships, favorites, events, pet fashion and Arcade belong to later milestones. |
| PP11 Device coverage | Chromium and WebKit emulation is used for the focused M4 test. Physical iPad play and large-collection device profiling remain pending. |
