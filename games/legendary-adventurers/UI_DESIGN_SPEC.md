# Legendary Adventurers — UI Design Specification

This specification is the authoritative universal UI reference for Legendary Adventurers. Puzzle-specific templates, layouts, interaction rules and difficulty live together in the authoritative source files linked from [PRODUCT_GUIDANCE.md](PRODUCT_GUIDANCE.md).

**Permanent requirement:** Before adding new UI, restoring or redesigning adventures, or modifying shared puzzle layouts, inspect the shared components (`controls.js`, `app.js`, `style.css`, and the `*-ui.js` modules) and follow this specification. Keep interactions unified through shared declarative configurations—never add adventure-ID-specific UI overrides.

## Shared guidance
Follow [repository UI design](../../docs/UI_DESIGN_SPEC.md) and [testing and release](../../docs/TESTING_AND_RELEASE.md). The following are Legendary Adventurers-specific component contracts.

## Shared tables
All reasoning tables use automatic content-based column sizing, white cells, paper-colored header cells, inherited typography, and the shared line color. Use a continuous single-width grid with rounded outer corners and zero cell spacing; header fill must meet borders directly. Never reserve a fixed percentage for the first column. Preserve timetable controls and their compact padding.

## Shared shell, spacing, and actions
- **Home navigation:** Keep the Home secondary button at the top left of the adventure chooser, active gameplay and completion screen. On completion it uses the standard bold button typography, sits outside the card, aligned with its left edge, and returns to the game homepage without changing earned credit; keep next-adventure and choose-adventure actions inside the card.
- **Story panel padding:** `16px` horizontal padding on mobile; `16px` on tablet and desktop, applied consistently to chapter titles and story paragraphs.
- **Single instruction source:** Render the primary puzzle instruction once in `#puzzlePrompt`. Individual renderers must not duplicate `p.prompt` or `p.instruction`.
- **Action hierarchy and history:** Place secondary Undo/Reset controls before final submission (including inside forms), with full-width primary action (`Check answer`, etc.) underneath. Maintain ≥ 44px touch targets.
- **Universal selection contract (selection belongs to the object, not its location):** Ordinary buttons explicitly inherit `--ink` and unselected choices/tools use white surfaces. A selectable object must show consistent shared green selection feedback (`var(--adventure-selected)` `#d5ebdf` fill, `var(--green)` border, `var(--adventure-selected-ink)` `#285b3d` text, non-shifting inset outline/border) wherever displayed—both in the source palette and when placed on a destination board, grid or SVG assembly frame (`note-assembly`, `fragment-assembly`, numbered seat placement, `equal-distribution`, `small-assignment`, `position-memory`). Selection never adds a checkmark or reserves icon space; the shared green fill and inset outline are sufficient. Checkmarks are reserved exclusively for inspected evidence in puzzle UI; all other selection and visited states use highlighting without ticks. Highlight only the currently selected piece (never duplicate `aria-pressed="true"` onto disabled source slots). Update selection immediately—and locally in place without rebuilding the puzzle when only selection changes—on tapping a placed piece, moving, rotating, removing or undoing, while keeping artwork, dimensions, spacing and stable source slots unchanged. Momentary replay/preview buttons (`.is-playing` / `[data-playing="true"]`) share the visual highlight style without showing checkmarks or misrepresenting playback via `aria-pressed`. Reserve solid green + white text strictly for primary action buttons. Semantic puzzle states (`.bonus-cell`, `.fit-cell`, `.tower-photo [aria-pressed="true"]`, `.tile`, `.path-cell`, `.scale-box`, `.page-order-badge`, `.inspection-check`) retain domain-specific fills without tinting unselected evidence cards.
- **Stable container geometry:** Interactive containers (such as crossing banks) must reserve capacity-based space independent of current game state so heights and downstream control Y positions never jump during moves, splits, undo, or reset.
- **Read aloud:** Optional story-only narration reads the displayed `#storyText` from the beginning, never puzzle content, clues, instructions, hints or answers. See the lifecycle contract below.

- **Inherited puzzle typography:** The existing `.adventure-challenge` rule owns the shared body family, size, weight and leading tokens. Ordinary instructions, prose, clues, evidence, hints and feedback inherit them automatically, including newly introduced text classes. Remove redundant local resets and class-by-class typography lists; override only an intentional semantic difference. Preserve margins, shared control/input styling, headings, emphasis, compact metadata and specialized puzzle symbols. Body text outside the panel retains its shared typography rule.

## Component contracts

### Numeric and code inputs
- Use direct typing only for ordinary numeric answers and numeric passwords (`inputMode="numeric"` to open the native numeric keyboard).
- Do not render redundant on-screen `0–9` keypads or `Delete digit` buttons.
- Preserve leading zeros in codes and support native form submission (`Enter` / keyboard Go) for ordinary typed answers.
- Fraction scaffold slots remain visually empty until filled, including the active slot; retain accessible blank labels and stable dimensions.
- Expression puzzles use a read-only answer display (`inputMode="none"`); enter numbers and operators only through the supplied buttons, clear with Clear, and submit with Check answer. Tapping the display must not open a keyboard; typing, paste and implicit form submission must not edit or submit expressions.
- Keep interactive number cards only when selecting or arranging cards is essential to the puzzle mechanic (e.g., `number-memory`, `expression`, `small-assignment`, or shell-digit selection).

### Shared board and experimental controls
- Use direct tap-to-place controls, labeled non-color-only symbols, Undo/Reset and explicit checking. Bell exact-cover selections and room-count routes use shared declarative controls and pure validators; route grids expand cleanly within panel width with unbroken direction labels.

## Story writing and visual density
- Count paragraphs **and** words, evaluating vertical density on iPhone portrait (`390×844`) and iPad rather than word count alone.
- Prefer one or two compact, meaningful paragraphs per chapter story, success message, and adventure ending. Use a third only when a real narrative transition or exceptional ending needs it; avoid four or more unless deliberately approved.
- Typical chapter stories run roughly 25–55 words (with shorter success transitions where appropriate) as guidance rather than a rigid cap; preserve longer passages when essential for comprehension or a key story moment.
- Integrate standalone sound effects, short dialogue lines, and tiny action fragments into nearby prose instead of giving each its own blank-line paragraph. Use punctuation—and a deliberate paragraph break before a punchline when helpful—to preserve comedic timing.
- Preserve humor, suspense, concrete events, names, quantities, causes, motives, rewards, and memorable endings. Never remove necessary puzzle clues from story text unless equivalent information is already presented in the challenge, and keep challenge instructions concise and separate.
- Show story credits (`.story-attribution`) only after the final ending story on the completion screen, with 24px visible top separation and no duplicate credits in chapter 1.

## Interaction states, visual scale, and puzzle integrity
- Use shared green focus indicators (`:focus-visible` on buttons/links/interactive SVGs; neutral 2px border turning green on focused inputs/selects without brown outer outlines). Gate cosmetic hover rules under `@media (hover: hover) and (pointer: fine)` and avoid `button:active` layout shifts or unnecessary purple tool outlines. Keep focus, selected, disabled, and correct/incorrect states distinct without resizing elements.
- Preserve consistent visual scale across comparable diagrams within a puzzle (same unit = same rendered dimensions, such as compact side-by-side 3×2 battery arrays with container-derived common unit scale, folded vs. unfolded paper grids, and proportional shoe silhouettes). Use equal-width single-row icon/name layouts for four short reference items on phone and tablet, with accessible narrow-screen wrapping.
- Maximize usable board width: use compact icon-only row-aligned endpoint indicators with accessible labels instead of wide text badges, place compact legends outside boards, and leave 24px visible separation before the action area.
- Keep realistic units and quantities consistent across prose, cards, validation, and feedback; never reveal an optimum or computed answer when discovering it is the puzzle.
- Use clean continuous colored lines alone for trail-following maps when sufficient; keep shared segments laterally separated and crossings independently traceable with subtle neutral halos.
- Reuse a numbered read-only grid paired with a single direct numeric code input for secret-position puzzles, demonstrating the convention with one example code in the prompt rather than prose coordinate explanations; omit unnecessary start markers or cell highlights when locating a code on the grid is the challenge.
- Use concise, accurate visual choice cards with consistent dimensions and full accessible descriptions when comparing visual attributes (e.g., illustrated worksheets), and keep countable diagrams (such as gears) free of redundant text labels (upright hub labels only, no tooth-count captions) while reusing lightweight post-answer animation.

## Catalog baseline and diversity gate
Catalog counts, reuse eligibility and duplicate/collision checks are governed authoritatively by [PRODUCT_GUIDANCE.md](PRODUCT_GUIDANCE.md) and [ARCHITECTURE.md](ARCHITECTURE.md) (`audit_adventurer_diversity.cjs`).

## Family admin profiles and sync UI (legacy; retained until M1 cleanup)

Production M0 uses the Firebase profile UI described in [Firebase migration](firebase_migration_design.md). The legacy admin login and GitHub sync UI below apply only to the retained legacy runtime used by regression tests.
### Family admin profiles
- Entry is the quiet `Admin code` action inside collapsed home Help only. The four-digit client-side lock is bypassable; remembered cloud credentials follow [family progress sync](../../docs/family-progress-sync.md). No automatic imports.
- Use the shared dialog, secondary-button and confirmation styles. Keep exact permanent names naturally wrapped. Color only `.profile-name.is-admin` dark gold; no additional avatar, crown, badge, label or account roster. Guest treatment remains unchanged.
- Hide inactive associated accounts in the player picker. A verified association chooser labels locked slots neutrally without exposing saved progress; guest replacement requires confirmation and one local recovery record.
- Only active admins see Manual override. Guard handlers and pending confirmation callbacks as well as visibility. Keep ordinary self-reset; there are no progress import or export controls.
- Put admin `Reset all progress` at the bottom of Manual override, using the shared fresh-progress replacement primitive. It affects only the effective active account key and retains identity/association.

### Optional family sync UI
- Keep guest UI unchanged with no sync status. For enabled sync display only `Synced`, `Syncing…` (including pending/local transitions), `No internet`, `Sync conflict`, `Server error`, or `Sync failed`. Status and retry appear only in the profile strip, not in Help. Show retry only for the four error/offline states.
- Keep the existing profile switch left aligned and anchor the entire sync group to the right edge of the profile strip, including on a wrapped row. Right-align the status text inside its touch target; keep retry and copy icons immediately after the text. Wrap only if necessary. Retry is one borderless button containing status text, one space and a refresh icon. Only retry text/icon are yellow for offline or red for other errors; normal states and the separate error-document icon are neutral. Hide the copy action offline and during normal states. After successful native clipboard copy show neutral `Copied!` on a right-aligned second line for two seconds, without a popup, checkmark or layout shift. Preserve minimum 44px touch targets and accessible labels. Never display private/provider details; follow [family progress sync](../../docs/family-progress-sync.md) for redacted diagnostics and sync lifecycle.
- Preserve gold admin names and the existing four-digit login. Remote star updates refresh progress without rebuilding or scrolling the active puzzle.

## Reusable interaction contracts
- **Blank destination contract:** Unoccupied seats, slots, boxes, banks and containers do not display an Empty caption. Keep geometry and identifying labels stable, retain accessible empty labels and meaningful instructions or feedback.
- Arrangement boards use numbered destinations and stable source slots. Placed sources remain visible in their original slots with the universal disabled style; select placed pieces at their destinations to relocate, swap or remove them. Do not hide or collapse used source items. Do not apply seat placement to ordinary sequence or memory recall.

## Universal gameplay presentation
- One internal puzzle presentation. The page is stacked or side-by-side and approved visual activities scale responsively; never split puzzle tools/reference/response into tablet workspaces. Renderers do not classify devices.
- Canonical challenge border box: 358px (390px phone minus 16px outer insets); padding 16px and mobile-equivalent 16px typography on larger devices. Phones retain their available width. Tablet portrait story/default challenges center at 358px; navigation/header shell max 540px. Landscape tablet/desktop use a 40/60 page grid only when the gameplay shell is at least 760px wide, with story max 420px. Approved visual puzzle families on tablet/desktop (mazes and route grids, mirror relays, river crossings, balance scales, gear and bell simulations, battery arrays, plus responsive paper, image, overlay, and shape-fitting assemblies) expand `.adventure-challenge` up to `540px` stacked / `580px` landscape via container queries without separate tablet renderers; out-of-scope activities (including memory recall and visual investigations) remain at 358px.
- Component responsiveness uses the named puzzle content container, intrinsic geometry and shared gameplay rem unit. No height budgets, auto-shrink, CSS zoom, nested vertical scrolling or device-specific puzzle templates. Ordinary page scrolling and necessary board-local horizontal scrolling remain available.
- Phones block only gameplay in landscape with an accessible rotate/Home notice; mounted state, inputs and memory phase survive. Unknown desktops/narrow multitasking windows remain playable with stacked fallback. Never disable zoom.
- Read aloud is optional story-only narration: tap starts current displayed story from the beginning; a second tap cancels even pending speech. Natural end/error restores idle. No clues, instructions, hints or answers are narrated. Ordinary puzzle updates do not stop narration; chapter/navigation/profile/reset and real orientation transitions do. No autoplay or persistent preference.
- Essential Listen remains independent, audio-only and tap-to-restart, with unchanged previews, validation and replay. Supported tablet rotation stops optional narration only; blocked phone landscape stops gameplay audio through the existing lifecycle boundary.

## Same-chapter interaction and object scale
- Ordinary tool selection, placement, movement, rotation, answer editing, previews, Undo and individual Reset retain the chapter shell (`#storyText`, `#sceneTitle`, `#puzzleListening`, `#hintArea`, `#feedback`) following the four-tier rendering contract in [ARCHITECTURE.md](ARCHITECTURE.md) without a custom DOM reconciliation engine.
- Preserve scroll position, caret/selection, board-local horizontal scroll, revealed hints and unrelated audio across puzzle updates via semantic control keys (`data-puzzle-focus`, `id`, `data-*`) and `puzzle-viewport.js`. Only genuine navigation focuses the new heading at the top.
- Manage timers and animations within their relevant activities, check chapter ownership before mutating state, and cancel them on navigation/reset. Editing or undoing an answer must not interrupt an unrelated active preview; update affected controls in place. Listen remains tap-to-restart, silent answers remain silent, and optional narration stays story-only.
- **Feedback-clearing contract:**

| Interaction | Expected feedback behavior |
| --- | --- |
| Actual answer change | Clear outdated incorrect feedback |
| Tool selection only | Retain feedback |
| Blocked move or unchanged answer | Retain feedback (or show explicit blocked-move guidance) |
| Hint, inspection or preview | Retain feedback |
| Undo or Reset that changes the answer | Clear outdated feedback |

- The same physical object uses one visual unit in source and destination. Matching SVG coordinate scales, fixed capacity slots and non-shifting selected borders/inset rings matter more than matching outer card padding. Abstract list controls, different projections and intentionally enlarged references are distinct cases.
- Prioritize readable artwork and text: derive shared source/destination units from available puzzle content width. Follow the authoritative puzzle-family source for any approved exception. Reference sizes such as a roughly 100px paper scrap/200px note board illustrate comfortable reading, not limits.
- Allow board-local horizontal scrolling where geometry requires it. Use consistent icon sizes across comparable source and destination objects.

Developer preview: open `reference/ui-preview.html` locally (excluded from production builds).


## Adventure list worlds
The adventure chooser alone groups playable adventure cards into four always-expanded illustrated pastel sections in this order: Wonder Island (5), Whimsy World (9), Starwave Islands (7), Moonshadow Kingdom (9). World membership and card order are explicitly curated in `catalog-worlds.js` for story appeal, an approachable introduction and mixed difficulty; never dynamically sort by difficulty, length or score. Wonder Island retains its first five adventures; Whimsy opens with The Day It Rained Maple Syrup followed by Oops! Too Much Snow!, and Moonshadow includes The Town Where Time Went Crazy after The Ghost Who Crashed the Party. Keep the existing responsive card grid, ordinary card appearance and earned-credit indicators unchanged. The School of Forbidden Magic is the final listed adventure, after The Naughty Baby Dragons and The Library of Lost Dreams; it remains directly playable. Its declarative final-adventure card spans the full grid row with the standard cover, rating, subtitle and footer, plus a final-adventure label. Before completion, show Your Magic Awaits with a neutral dotted wand silhouette, Your Magical Wand and the invitation “Complete the adventure to earn it!” After completion, replace the teaser with one keepsake for the actual saved wand, on both its completed card and completion screen: colorful shared wand art, gold sparkles, Your Magic Awakens!, wand name and trait. Both states share the compact 200px panel, 16px top and bottom padding, 8px title-to-description gap, matching description typography (.83rem, 1.45 line height), aligned art and text slots, existing paper surface (`--paper`) and line border. Retain the green completed card. No collection count, locked slots, unlock or replay incentive; if no wand was saved (e.g. manually awarded credit), do not invent one. Reuse the existing saved wand and completion state; normal navigation/sync retains the reward and explicit progress resets retain their existing semantics. The completion screen’s Next Adventure follows this same flattened world/card order, skipping completed adventures, crossing world boundaries and wrapping to earlier unfinished adventures; hide Next when none remain. Both the chooser and completion navigation use `CatalogWorlds.group` as their ordering source. Do not reorder the underlying gameplay catalog, require world selection, lock adventures, or change progress. World membership and artwork live in `catalog-worlds.js`. Show a brief invitation to explore above the worlds, and a current-profile completed/total adventure count in each playable world banner (not a global completion summary).


### Transparent overlay

Canonical UI template: **The Broken Cancellation Stamp** (Oops! Too Much Snow!). Use the shared `image-ui.js` renderer and `styles/activities.css` for every overlay challenge; do not create challenge-specific UI forks.

- Exactly two square transparent sheets, side by side at all supported viewport sizes. The combined picture has the same dimensions and artwork scale as each source (compact, up to 116px).
- Each sheet has its own Rotate (90°) and Place/Remove buttons. No selection step. A placed sheet stays adjustable; rotation immediately updates the combined picture. Keep controls in stable positions and retain the placed-state border.
- Short instructions: rotate and combine the two sheets to reveal the hidden code. Use numeric input for Explorer (2 digits) and Adventurer (1 digit); text input for Expert (2 uppercase letters) and Legendary (1 uppercase letter). Undo and Reset before Check answer.
- The code must have exactly one readable orientation, including 180° rotation. At least one glyph must become unreadable as a valid character when inverted; avoid all-rotatable codes such as 62/29. Use certified glyph artwork and check every rotation/partial stack for alternative readable codes.
- Both sheets and the correct composite and code are required to solve. Preserve entered code across refresh, and earned credit across compatible content updates. Enforce tier rules for base, Challenge and authored variants via `image-activities.js` and catalog validation.


### Latin square

Canonical template: **The Dancing Flowerpots**. Use the shared `board-ui.js` symbol palette and square board, with 3 or 4 columns determined by adventure difficulty. Keep the same cell style at all tiers; show only the symbol in each pane and a dot in an empty pane. Fixed etched clues are visibly disabled and immutable; edited panes remain editable without a persistent selection tint. Select a symbol, then tap a pane; tapping the same symbol erases it. Use accessible row/column names, Undo/Reset and explicit Check. No answer leakage or guesses required. See `board-registry.js` for the exact tier contract.


### Equal weight distribution

Canonical template: **The Wobbly Sled**. Use `planning-ui.js` and shared styles, never a challenge-specific interaction fork. Explorer: four pieces, two each side; Adventurer: five pieces, freestyle; Expert: six pieces, three each side; Legendary: six pieces, freestyle. Fixed tiers display exact slots; freestyle tiers show two flexible side areas and a Place here control, with no target count. All pieces must be used exactly once and total weight must match; one partition modulo side swaps and order. Keep placed source cards visible, dimmed and disabled; select destination cards to move or Remove. Preserve stable selection feedback and Undo/Reset. Only Check answer reveals tilt; do not show running weight totals. Preserve earned credit on content updates.


### Lever reasoning

Canonical template: **The Enormous Lever**. Shared `choice-ui.js` renderer for `choice` puzzles with `leverReasoning`, using a compact seesaw illustration with clearly labeled heavy chest, light duck and pivot. Show the initial tilt or level state, without numbers, formulas, torque values or premature motion. Four full-width text choices; use shared selected state and a single Check answer button. Only after Check answer animate the chosen action and resulting tilt, with reduced-motion support and concise child-friendly feedback. Explorer asks what helps; Adventurer asks what does NOT help; Expert predicts one movement from balance; Legendary predicts two movements from balance. Funny choices can be right or wrong; include at least one silly distractor. Do not reuse equal-weight-distribution slots or balance-scale deduction UI. Preserve credit on scene-local content migration.

## Adventure Creator
- **Catalog placement & isolation:** Append Imaginary Island as the fifth, always-expanded section after the playable worlds, separated from the finale by the original thin line divider (12px equal top and bottom margin, in addition to the catalog gap). Its warm pastel banner uses the existing banner typography, title, description “Where your imagination comes to life.”, and a lock or island icon. While locked replace the description with “Design your own adventure, choose your favorite puzzles, and bring your imagination to life!” and show “Unlock Requirements”, the capped completed count (X/8), “Complete The School of Forbidden Magic”, and gold checks (shared star color) for fulfilled requirements. Both requirements apply to all profiles; the finale counts toward the eight. Once permanently unlocked, omit the requirements. Render the unchanged `#creatorCardTemplate` (`assets/creator-map.svg` on `#f6f0df`) inside the island for every unlocked registered profile. Direct `#creator` navigation requires both the unlock and a current registered profile; otherwise redirect via `history.replaceState` to `#map`. Keep the public adventures and their order unchanged. After unlock, append only the current profile’s personal adventures inside Imaginary Island, then selected invitations and the create card. Personal adventures reuse the ordinary card and Next Adventure ordering.
- **Single-column form & tiles (`styles/creator.css`):** Display all preference tiles in 2 columns on phones, 3 columns from `640px` upward and 1 column at `<= 300px`, reusing `controls.css` inputs and shared green selection without checkmarks (`#d5ebdf` / `#438363` / `#285b3d`, `:not([aria-pressed="true"]):not(:disabled):hover`) with zero layout shift. Multi-select groups accept up to three choices; length and difficulty accept one, and Surprise me is exclusive. Keep validation, `Clear draft`, privacy note, inline delivery status and `Check if it was sent` directly on the form, disabling editable inputs, tiles and `Clear draft` during active requests or unresolved pending delivery.
- **Confirmation & outcome states:** Tapping `Send my adventure idea` opens the shared `#confirmDialog` (`Ready to send your adventure?`, `Keep editing`, `Send idea`); no separate preview screen or checkbox is rendered. Confirmed delivery shows the three-step adventure journey, selection expectations and conditional one-week commitment (adding a non-resubmission note if clearing the local draft failed). Reserved `reference/mailbox-full.svg` is not shown. Selected invitations use the creator card style; story direction options are full-width with a short description, other choices reuse the responsive tiles. Form 2 uses the same creator screen with an independent lifecycle and its own success panel.

## Approved compact placement and sequence contract

- Scope: the sixteen scenes explicitly marked with scene.interaction. Placement accepts source or destination first, moves/swaps occupied destinations, protects fixed pieces, and supports erase, undo and reset. Unique used sources remain in place, dimmed and disabled. Standard empty destinations use a centered dot.
- Sequence appends to the next position, with repeats only when allowed. Undo and reset use existing controls. Keep inline diary order badges, rainbow arch, numbered shoe shelf, listening controls, and meaningful destination artwork. Do not duplicate diary prose or force custom presentations into generic answer grids.
- Preserve existing borders, colors, typography, card dimensions, padding and responsive density. Use existing shared styles, not a universal minimum card height. Keep question and instruction concise and nonduplicated. Review the implemented After preview against the approved design before claiming visual fidelity.
