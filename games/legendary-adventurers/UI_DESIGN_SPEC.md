# Legendary Adventurers — UI Design Specification

This specification is the authoritative component-level UI reference for Legendary Adventurers.

**Permanent requirement:** Before adding new UI, restoring or redesigning adventures, or modifying shared puzzle layouts, inspect the shared components (`controls.js`, `app.js`, `style.css`, and the `*-ui.js` modules) and follow this specification. Keep interactions unified through shared declarative configurations—never add adventure-ID-specific UI overrides.

## Shared guidance
Follow [repository UI design](../../docs/UI_DESIGN_SPEC.md) and [testing and release](../../docs/TESTING_AND_RELEASE.md). The following are Legendary Adventurers-specific component contracts.

## Shared shell, spacing, and actions
- **Story panel padding:** `16px` horizontal padding on mobile; `16px` on tablet and desktop, applied consistently to chapter titles and story paragraphs.
- **Single instruction source:** Render the primary puzzle instruction once in `#puzzlePrompt`. Individual renderers must not duplicate `p.prompt` or `p.instruction`.
- **Action hierarchy and history:** Place secondary Undo/Reset controls before final submission (including inside forms), with full-width primary action (`Check answer`, etc.) underneath. Maintain ≥ 44px touch targets.
- **Universal selection contract (selection belongs to the object, not its location):** Ordinary buttons explicitly inherit `--ink` and unselected choices/tools use white surfaces. A selectable object must show consistent shared green selection feedback (`var(--adventure-selected)` `#d5ebdf` fill, `var(--green)` border, `var(--adventure-selected-ink)` `#285b3d` text, non-shifting inset outline/border) wherever displayed—both in the source palette and when placed on a destination board, grid or SVG assembly frame (`note-assembly`, `fragment-assembly`, numbered seat placement, `equal-distribution`, `small-assignment`, `position-memory`). Highlight only the currently selected piece (never duplicate `aria-pressed="true"` onto disabled source slots). Update selection immediately—and locally in place without rebuilding the puzzle when only selection changes—on tapping a placed piece, moving, rotating, removing or undoing, while keeping artwork, dimensions, spacing and stable source slots unchanged. Momentary replay/preview buttons (`.is-playing` / `[data-playing="true"]`) share the visual highlight style without showing checkmarks or misrepresenting playback via `aria-pressed`. Reserve solid green + white text strictly for primary action buttons. Semantic puzzle states (`.bonus-cell`, `.fit-cell`, `.tower-photo [aria-pressed="true"]`, `.tile`, `.path-cell`, `.scale-box`, `.page-order-badge`, `.inspection-check`) retain domain-specific fills without tinting unselected evidence cards.
- **Audio-only listening puzzles:** Listening clues (`listening-audio.js`) render one Listen button (`🔊 Listen`) per clip with unlimited tap-to-restart replay (every tap restarts from the beginning; no Stop toggle, no speed switcher, and no Transcript / Sound pattern / visual tone fallback DOM anywhere). Keep Listen controls outside `<fieldset disabled>` so solved chapters remain replayable. Playback failures show only a neutral accessible retry status (`Couldn't play audio. Tap Listen to try again.`). Story Read aloud and listening audio are mutually interrupting through central session-token invalidation. Tone testing rows use compact single-row layout (`Test: | ♪ Low | ♪ Middle | ♪ High`). Tone-pattern answer choices (`.tone-btn`) are always silent (including when slots are full or during active playback); only explicit `Test:` preview buttons play individual reference tones, and `Test:` buttons never alter the player's answer.
- **Crossing puzzles:** Use one compact two-bank layout based on the Rescue Cart: matching passenger cards, active-bank highlight and a vehicle icon in its header. Show weight and unit only when a weight limit applies, and trip count only for optimization objectives. Omit the separate vehicle illustration and selected-passenger summary; preserve authored movement labels, rules and operator semantics. Reserve equal capacity-based space on both banks.
- **Stable container geometry:** Interactive containers (such as crossing banks) must reserve capacity-based space independent of current game state so heights and downstream control Y positions never jump during moves, splits, undo, or reset.
- **Read aloud:** Optional story-only narration reads the displayed `#storyText` from the beginning, never puzzle content, clues, instructions, hints or answers. See the lifecycle contract below.

## Component contracts

### 1. Numeric and code inputs
- Use direct typing only for ordinary numeric answers and numeric passwords (`inputMode="numeric"` to open the native numeric keyboard).
- Do not render redundant on-screen `0–9` keypads or `Delete digit` buttons.
- Preserve leading zeros in codes and support native form submission (`Enter` / keyboard Go) for ordinary typed answers.
- Expression puzzles use a read-only answer display (`inputMode="none"`); enter numbers and operators only through the supplied buttons, clear with Clear, and submit with Check answer. Tapping the display must not open a keyboard; typing, paste and implicit form submission must not edit or submit expressions.
- Keep interactive number cards only when selecting or arranging cards is essential to the puzzle mechanic (e.g., `number-memory`, `expression`, `small-assignment`, or shell-digit selection).

### 2. Code deduction clues
- Display each guess with aligned tabular digits (`.clue-guess`).
- Render exact and misplaced counts as separate semantic `.clue-phrase` spans inside `.clue-counts` with no isolated bullet/dot separators, so narrow viewports wrap cleanly between phrases rather than mid-phrase.

### 3. Magic square (`grid`)
- Left-align `.grid-board` with `max-width: 252px` and nine equal square cells (`aspect-ratio: 1 / 1`).
- Use one standard input border per cell (no nested boxes), centered digits, and direct numeric entry.
- Clear stale incorrect feedback immediately when edited cells change or editable values reset.
- Provide `Reset puzzle` (clears editable cells, preserves givens, clears in-memory state) and full-width `Check answer` underneath. Accept every mathematically valid magic square.

### 4. Jug and barrel instructions
- Write capacities and goals in natural prose without parenthesized capacities (e.g., *"Jug A holds 5 liters, and jug B holds 3 liters. Your goal is to get exactly 4 liters in jug A."*), followed by the allowed operations and pouring stop rule.

### 5. Logic and deduction (`logic` quote cards and `one-liar`)
- When a logic puzzle presents speaker statements/quotes, render the clues in a compact non-selectable `.logic-clue-list` (`.logic-clue-card` items) above explicit answer buttons (`.choices`) without repeating quotes inside the answer buttons or duplicating the question heading.
- Speaker names (`.logic-clue-speaker`) must use normal inline paragraph flow (`display: inline`), inherit body font size, line height, and normal letter spacing (bold inline only), wrapping naturally at word boundaries.
- Keep visual/route/portal/shelter choices as direct selectable cards.

### 6. Physical and charades activities (`letter-charades`, `performance`)
- Show a single clear instruction, pose illustration (`art(p)`), and an inclusive note that seated hand/body gestures count; do not offer drawing.
- Do not add countdown timers or group height-ordering requirements.
- Wrap secret targets (such as a secret charades letter) in `.performance-secret` so general Read aloud skips them while preserving accessible labels.
- `performance` and `letter-charades` ask another person to guess the hidden shape, character, animal or letter. Complete with one `They guessed it` button after a correct guess; no solo-completion alternative or hints that bypass guessing.

### 7. Inspection and investigation (`inspection`)
- **All inspection modes** (single, grouped, accumulating, inline, one-field, multi-field, choice, visual cards, compact choice cards, code/number) follow one hierarchy: concise investigation instruction at top (`#puzzlePrompt`) → `.inspection-investigation` (or `.inspection-inline-evidence` for inline clues) → `<hr class="inspection-divider">` (`12px` above, `12px` below) → `.answer-form.inspection-answers` with explicit regular body weight (`400`) questions and choice labels (`8px` above choices or associated `<label for>` input). Short conditions use plain wrapping lines; never duplicate the question above clues or rely on heuristic suppression.
- **Short inline evidence rule:** When an inspection puzzle has 1–4 short plain-text objects and no explicit exploration/discovery gameplay reason (`discoveryReason`), use `displayMode: 'inline'` to render `.inspection-inline-clue` paragraphs (`icon` + `<strong>Name:</strong> description`) directly with natural inline word wrapping (no click-to-inspect buttons or empty central panel). Keep 5+ objects, structured records/tables/marks, and grouped/discovery scenes interactive (`displayMode: 'single'` or accumulated notebook).
- Use `groups` when evidence and suspects are conceptually distinct, placing evidence above the central panel and suspects below.
- Allow concise `shortLabel` text on suspect buttons while preserving full names in evidence text, answer options, and `aria-label`.
- Keep button grids balanced: `data-count="3"` uses 3 columns; `data-count="4"` uses 2×2 on iPhone portrait (`<640px`) and 4 columns on iPad/desktop (`>=640px`). Compact choice fields (`presentation: 'compact'`) use equal columns via `--compact-cols`.

### 8. Memory activities (`memory`, `number-memory`)
- Share one word-card component across study and recall screens: natural content-based width, flexible wrapping, ≥ 44px height, `10px 14px` padding, `8px` gap, white card with neutral border and `8px` radius inside a light green container.
- Sequence word recall: Explorer 3 words forward; Adventurer 4, Expert 6, Legendary 8. Preserve the authored forward/backward direction; study and retry are unlimited. Missing-object recall is distinct (`sequence-ui.js`): five familiar objects with one missing.
- Number recall uses distinct values, in seeded shuffled order: Explorer 4 single digits (1–9); Adventurer 2 single + 4 double digits (10–49); Expert 3 single + 5 double; Legendary 8 double. [`memory-rules.js`](memory-rules.js) is authoritative for resolved puzzles and fixed variants (applied across generated outputs, solo overrides and authored variants). Keep existing turn-taking number-memory rules separate. Position recall uses four columns for eight pages and preserves hidden-memory speech privacy.
- A changed list does not invalidate earned credit. Unfinished attempts are memory-only; keep recall layout and reveal/retry controls.

### 9. Board, assignment and experimental puzzles
- Exact-total selection has two canonical templates: The Lighthouse That Shone Backward — The Three-Crystal Reactor (numeric, shared `board-ui.js` subset_sum); The Day It Rained Maple Syrup — The Super Syrup Sucker 3000 (visual, shared `variety-ui.js` subset-sum). Preserve selection states, common cell scale, explicit Check and no running sum; additional constraints are declarative, not a new UI. See PRODUCT_GUIDANCE.md for difficulty.
- Water synchronization uses The Naughty Baby Dragons — The Magical Bubble Bath as the canonical shared `mechanical-ui.js` template for every tier: equal marked sections, tank labels and release-beat rows, explicit Run the machine, actual arrivals after simulation, Undo/Reset and unlimited retries. When speeds differ, label each tank's beats per section without showing calculated travel times. No separate tier renderers. See PRODUCT_GUIDANCE.md for difficulty.
- Gear rotation uses The City That Ran Backward — The Gear That Goes the Wrong Way as its sole canonical template (`gear-ui.js`). Two and three gears use the same proportional meshed diagram, upright hub labels, turn input, direction controls and explicit Check. Mesh all adjacent gears at their pitch circles using symmetric tapered teeth and a tooth-to-valley phase that accounts for odd/even tooth counts. Maintain visible clearance throughout rotation for all 4–9 tooth combinations; use the shared outline and geometry. Tooth counting and preview are optional configuration, not separate templates; inverse questions retain their existing no-preview behavior. See PRODUCT_GUIDANCE.md for difficulty.
- Fold/unfold uses Oops! Too Much Snow! — Snowflakes for Breakfast as its canonical shared `board-ui.js` template: folded top-left quarter above the full sheet, equal square scale, visible fold guides, tap-to-toggle holes, Undo/Reset and explicit Check. The difficulty contract lives in `board-registry.js`.
- Partition uses The Window That Went Bananas — The Great Garden Mix-Up as the canonical template (`board-ui.js`): one shape reference, visible markers, colored section tools, tap-to-paint/erase, Undo/Reset and explicit Check. Section count and shape size are data-driven; see the tier contract in `board-registry.js`.
- Tile fitting uses The Garden That Grew Overnight — The Gardening Machine as its canonical UI template, implemented by the shared `tile-fit` renderer in `variety-ui.js` and `styles/boards.css`. Every tier uses three equal-width, equal-height palette cards per row on phones and larger screens; additional pieces occupy subsequent rows without horizontal scrolling. All palette SVGs use the same centered, rotation-invariant canvas sized for the largest piece's allowed rotations, with artwork capped at 84 CSS px across. Miniature squares retain matching relative proportions across pieces but intentionally use a separate scale from the 44–56 CSS px playable board cells to keep three cards visible and preserve touch targets. Center the compact board, maintain 1/12-square gaps at each scale, and preserve selection and counters during rotation. Board-local scrolling is only a fallback when minimum touch size cannot fit. The tier/shape contract is defined in [`tiling-puzzles.js`](tiling-puzzles.js); partition remains distinct.
- Never display automatic running sums, partial correctness or computed deductions (e.g., `subset_sum` shows selected count and target, never the current sum).
- Use direct tap-to-place controls, labeled non-color-only symbols, Undo/Reset and explicit checking. Bell exact-cover selections and room-count routes use shared declarative controls and pure validators; route grids expand cleanly within panel width with unbroken direction labels.
- Grid `small-assignment` uses matching three-column package/destination grids with shared padding and minimum height and no visible empty captions; spatial row/circle/triangle/crown layouts keep their geometry separate, identifying filled slots via destination name, piece icon and full accessible `aria-label`.
- A weighing puzzle's `Clear plan` empties pans without erasing collected evidence, `Start over` resets the experiment, and guessed boxes are never validated before conclusive proof.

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
- Enforce complete connected-diagram semantics (all reciprocal openings, designated external ports only, full active-tile coverage, no leaks, mixing, or misleading overlaps).
- Use clean continuous colored lines alone for trail-following maps when sufficient; keep shared segments laterally separated and crossings independently traceable with subtle neutral halos.
- Reuse a numbered read-only grid paired with a single direct numeric code input for secret-position puzzles, demonstrating the convention with one example code in the prompt rather than prose coordinate explanations; omit unnecessary start markers or cell highlights when locating a code on the grid is the challenge.
- Use direct tap-to-rotate true cropped fragments with minimal legible text (no assembly frame or multi-step placement controls when rotation alone is the reading aid).
- Use concise, accurate visual choice cards with consistent dimensions and full accessible descriptions when comparing visual attributes (e.g., illustrated worksheets), and keep countable diagrams (such as gears) free of redundant text labels (upright hub labels only, no tooth-count captions) while reusing lightweight post-answer animation.

## Catalog baseline and diversity gate
Catalog counts, reuse eligibility and duplicate/collision checks are governed authoritatively by [PRODUCT_GUIDANCE.md](PRODUCT_GUIDANCE.md) and [ARCHITECTURE.md](ARCHITECTURE.md) (`audit_adventurer_diversity.cjs`).

## Family admin profiles and sync UI
### Family admin profiles
- Entry is the quiet `Admin code` action inside collapsed home Help only. The four-digit client-side lock is bypassable; remembered cloud credentials follow [family progress sync](../../docs/family-progress-sync.md). No automatic imports.
- Use the shared dialog, secondary-button and confirmation styles. Keep exact permanent names naturally wrapped. Color only `.profile-name.is-admin` dark gold; no additional avatar, crown, badge, label or account roster. Guest treatment remains unchanged.
- Hide inactive associated accounts in the player picker. A verified association chooser labels locked slots neutrally without exposing saved progress; guest replacement requires confirmation and one local recovery record.
- Only active admins see Import progress and Manual override. Guard handlers and pending async/confirmation callbacks as well as visibility. Keep guest export and ordinary self-reset.
- Put admin `Reset all progress` at the bottom of Manual override, using the shared fresh-progress replacement primitive. It affects only the effective active account key and retains identity/association.

### Optional family sync UI
- Keep guest UI unchanged with no sync status. Admin Help reports local-only state when disabled. Use `Synced`, `Syncing…`, `Saved locally`, and `Sync failed · Retry`; last success time appears in Help. Show Help's `Retry` only when status is `Saved locally` or `Sync failed · Retry`; hide it when `Synced`, `Syncing…`, or sync is disabled.
- On sync failure, show `Copy error` inline beside the status (fitting naturally without overflow on narrow phones), briefly show `Copied` after native clipboard copy, and hide on success. Never show tokens, provider response messages, parser payload excerpts, repository details or hidden puzzle data in the child interface; follow [family progress sync](../../docs/family-progress-sync.md) for redacted diagnostics and sync lifecycle.
- Preserve gold admin names and the existing four-digit login. Remote star updates refresh progress without rebuilding or scrolling the active puzzle.

## Reusable interaction contracts
- Inspection references contain only known suspect/record data. Short interactive clue sets reveal evidence on inspection; speech never exposes unseen evidence. Declarative required-evidence IDs gate only discoveries explicitly required by the authored puzzle, with neutral premature-submission feedback.
- Fragment assembly has a source pool independent of destination capacity. Note scraps retain their own art/crop, including decoys. Construction and riddle answers are independent; neither alone awards credit. Rotation, placement, relocation, removal, Undo and Reset use scene-local state.
- Gear previews rotate continuously with countable teeth, matching pitch, moving reference marks and accumulated angles. Preview reset preserves answer fields; previews never calculate or fill answers and cancel on scene exit.
- Periodic signal observation starts at beat 0; Next beat advances all signals together, with visible on/quiet state and only observed history. Reset preview preserves the prediction. Checking remains explicit.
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
- Prioritize readable artwork and text: derive shared source/destination units from available puzzle content width. Follow explicit component contracts, including the three-column miniature tile-fit exception above. Reference sizes such as a roughly 100px paper scrap/200px note board illustrate comfortable reading, not limits.
- All `fragment-assembly` challenges use My Homework Grew Wings! — The Land of Lost Papers as the canonical UI and interaction template (`image-ui.js`, `image-activities.js`). Placed source pieces remain visible, dimmed, disabled and unselected in their original palette slots. Placement clears selection; tap the placed piece on the frame to select, rotate, relocate or remove it. A displaced or removed piece becomes available again immediately. Undo, reset and reload derive disabled and selected state from current placement; no duplicate selected highlights or layout shifts. Artwork and answer validation may differ; note assembly is not a separate interaction family. Transparent overlays retain their distinct adjustable-layer controls.
- Note assembly uses one `--fragment-unit`: each 120-unit source crop matches a 120-unit destination square. Scale the entire frame proportionally. Placed sources stay visible and disabled in their original slots, and placed SVG frame selection rings use an inset stroke so borders never resize or shift artwork. Crop art, rotations, decoys and validation remain unchanged.
- Image fragments and overlays share their SVG coordinate scale with the frame. Tile-fitting uses the separate miniature and board scales, equal cards and three-column wrapping defined in the tile-fitting component contract above. Allow board-local horizontal scrolling where geometry requires it. Parcel and seat artwork use shared icon sizes on both sides.


Developer preview: open `reference/ui-preview.html` locally (excluded from production builds).

- Rotation connectivity uses The Day It Rained Maple Syrup — The Pancake Weather Machine as the canonical `renderNetworkPipes` template in `mechanical-ui.js`: same square tap-to-rotate tiles, emoji endpoints aligned to rows, concise legend, Undo/Reset, explicit Check, distinct network colors only after success. Use data-driven dimensions and labels for every tier and theme; no adventure-specific renderer. Adjacent two-port tiles use a smooth curved elbow joining the exact edge midpoints with matching tangents; straight, T and cross tiles retain their connections and stroke weight. Rotation changes the logical ports and corresponding artwork together. Maintain stable board scale and accessible controls.

- Cycle prediction uses Beta and the Delivery Disaster — Catch That Robot! as the canonical shared `board-ui.js` template: one complete directed loop, Start label, identical appearance for repeated station labels, one choice per distinct station, standard selection and explicit Check. No calculated remainder, automatic counting or answer leakage. See PRODUCT_GUIDANCE.md for difficulty.

- Arrow-row reflection choices use The Ghost Who Crashed the Party — Oliver’s Mirror Mail as the canonical template (`choice-ui.js`, `styles/activities.css`). Keep the reference row and vertical mirror, and render each labeled answer on its own full-width row at every viewport size. Preserve arrow order, readable symbols, accessible labels and existing answer checking. Never apply the generic two-column illustrated-choice layout to arrow sequences.

- Mirror rows: Oliver’s Mirror Mail (`board-ui.js`) is canonical. Label and arrows left-aligned, one option per row. Grid reflection: The Reflected Signal is canonical; Expert has one editable 3×3 image; Legendary has two editable 3×3 cards, fixed clues shaded and missing cells dashed with question marks distinct from empty dots. Share one palette and explicit Check, Undo and Reset.

- Arrow-reflection options keep their letter and first arrow together at the left edge, with a fixed label column and 12px gap. Extra width remains empty on the right.
