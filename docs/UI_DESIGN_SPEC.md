# Repository UI design specification

## Shared principles
Simplicity is a product requirement.
- Prefer existing game styles and shared components for typography, line height, spacing, colors, borders and controls. Inspect comparable UI before introducing CSS; reuse existing classes or tokens wherever practical. Introduce a new style only when it provides a concrete user-experience improvement that existing styles cannot achieve; keep any justified exception scoped and reusable.
- A UI defect requires a component-family audit and shared root-cause fix, not a game/content-specific patch.
- Share interaction behavior within the applicable game and shared components without forcing specialized presentations into identical layouts or fixed dimensions. Comparable objects within a presentation use matching visual scale, typography and spacing; selection must not change geometry. Preserve existing compact layouts and unspecified visual properties unless explicitly approved. Evaluate total vertical footprint, not just individual card stability.
- Present each instruction, clue, or choice once. Use text when sufficient; add visuals only when they improve understanding or interaction. Compact ordered answers use one display, not unnecessary slots or simulations.
- Shared action styling and placement: selection → answer display → Undo/Reset → Check answer. Maintain consistent board/palette alignment, stable inspection panels, and intentional spacing around movement controls.
- Inspect actual content and representative phone/tablet layouts before publishing; preserve working UI and gameplay semantics.
- Decorative illustrations can be simple emojis; remove misleading illustrations rather than making them unnecessarily elaborate.
- Functional diagrams must accurately represent information needed to solve the puzzle.
- Evaluate visual length using paragraph count, content density, and scrolling, not word count alone.

## Responsive and interaction contracts

- Publish every page with `viewport-fit=cover` so the background extends behind rounded screen edges. The Pages build adds it to existing viewport metadata, preserving other settings. Keep interactive controls within safe-area insets without painting a separate solid strip; do not change the shared zoom policy.
- Keep the first text and controls on every game screen clear of the app’s blurred top edge. Allow at least 26 CSS px below the device safe area, using `calc(26px + env(safe-area-inset-top, 0px))` on the outer header or screen. Preserve larger spacing. Apply this once, including on narrow and landscape layouts, sticky headers and full-screen views. Account for the extra space in viewport-height layouts.
- The game shelf displays Beta from game metadata. An in-game Beta label is optional.
- The Pages build also supplies the centralized `game-touch.js` iPhone/iPad Safari gesture fallback on all public screens, including the shelf. Do not duplicate its handlers in game controls.
- Primary targets: iPhone portrait (390×844; also check 320px narrow layouts), iPad portrait (820×1180), iPad landscape (1180×820), compact landscape (1024×768), and desktop when applicable. Use intrinsic/container geometry rather than separate device-specific game logic. Every playable HTML entry (including secondary game pages) must load the root `game-touch.css` before its own stylesheets. The Pages build supplies this shared low-specificity policy on all public screens, including the shelf. Disable double-tap and pinch zoom while preserving ordinary scrolling, taps, browser-level zoom and game-specific gestures. Keep stricter gesture handling local to drag surfaces.
- Keep actionable touch targets at least 44 CSS px where practical. Use stable selected, focus-visible, disabled and feedback states without resizing elements. Selection belongs to the object, including after placement; disabled source slots must not duplicate selected state. Use the game's shared color tokens and non-shifting outlines; do not rely on color alone.
- Keep comparable cards equal-sized, artwork centered, and palettes wrapped rather than horizontally scrolling where feasible. Preserve physical scale for comparable diagrams unless an explicit compact miniature contract applies. Do not impose Legendary Adventurers-specific dimensions on other games.
- Keep empty destinations visually uncluttered; retain accessible labels and stable capacity-based geometry. Preserve state, scroll, focus/caret and unrelated audio on ordinary interactions. Clear outdated incorrect feedback only when an answer changes, not on selection, hints or blocked actions.
- Use concise natural wrapping, consistent typography, clear action hierarchy and no duplicate instructions. Evaluate vertical density and use meaningful paragraphs. Decorative art must not obscure gameplay; functional diagrams must be accurate.
- Gate cosmetic hover effects for fine pointers; avoid layout shifts on press. Use semantic controls, accessible names, keyboard focus and reduced-motion support. See [testing and release](TESTING_AND_RELEASE.md) for verification.
