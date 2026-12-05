# Legendary Adventurers maintenance

Current v67 shared-UI scope: both engines use equivalent adventure/story/panel
structures and shared typography/spacing/actions. Puzzle engines, all data,
metadata, saves, rewards and Undo scopes stay unchanged. Wide layout is selected
by puzzle needs, not engine. Use AdventureUI for canonical labels and moving
existing controls into shared action groups; keep submit buttons associated
with their original forms. No new Undo/reset mechanics, guides or redesign.
Preserve encoded board colors and readable solved boards. Publish after tests.


Catalog metadata is now canonical in adventure-catalog.js, keyed by stable ID
with the exact v66 mapping. Display records are cloned; original campaign/room
names and scene IDs stay intact. byRoom returns the canonical display record.
Keep ordering, ratings, icons, rewards, URLs and retired IDs29/36 unchanged.
Metadata edits do not authorize chapter changes beyond the current adventure24
copy refinements; no further consolidation. Use existing card styles.


Current v66: apply the exact concise adventure24 Chapter2–5/ending text in
underwater-copy-v66.json. Chapter1 and PR57 interactions/typography stay unchanged.
Authored scene hints override policy only where supplied; keep original coordinate
hints, saved hint counts, boards, Undo, rewards and migration. Empty reasoning
scene instruction intentionally hides the redundant cube overview (including
Read aloud). No other adventure or consolidation is in scope. Publish after tests.


Current v65 user override: use matching rotatable isometric support models, not
numeric height grids. Shared view-only turns must never modify board/Undo/stars.
Use the exact two spatial instructions and retain one raw numeric total input;
no guessed-total increment buttons, numeric stack labels, automatic totals or
correctness coloring. Preserve source boards, hints, rewards, history and story.
All story, dialogue, instruction, clue and success text now uses shared body
typography across regular/reasoning adventures. Preserve emphasis/title/button
hierarchy and purple clues; no adventure-specific font-size overrides. Use the
latest short Chapter1 copy and camera instruction verbatim. Publish after tests;
no QA gate.


The user now authorizes merging and publishing v64 directly once tests pass;
no separate product-QA approval, formal report or screenshots are required.
Use the exact opening/Chapter1 and3 success copy in underwater-qa-copy.json,
and the approved explicit cube-count instruction. Safety-card display labels differ from saved tokens; preserve
Anchor/Switch/Lower/Lock values and the original solution, saves and rewards.
Keep Chapter2, ending, Ghost Post Office and other adventures unchanged.


Clarity follow-up v63: palace furniture floating upward is a real problem;
Clack must not call it perfectly safe. The support task shows matching target
and current height grids, ★ on the adjustable stack, then a typed whole-support
total. Keep original board schema, answers, Undo and saved progress; check both
parts together, with no correctness colors or computed total.


Current scope v62 (2026-12-05): the child played expanded Ghost Post Office:
“So much better,” nothing disliked, story “a little weird, but it’s fine.” Keep
Ghost Post Office unchanged. The user explicitly approved underwater consolidation
24 + 29 + 36 now. This supersedes historical pause / fixed-count instructions
below. No additional formal survey is needed to implement this increment.

Host 24 is The Palace That Forgot Which Way Was Up, five linked chapters:
original sky photo; two-trace investigation; original sea-star coordinates;
original temple reconstruction; safety-order cards. Preserve the three original
board definitions/keys. Internal IDs29/36 are retired aliases to24, not selectable
adventures. Visible collection40 /154 stars are incidental, not targets.

Engine restoration maps old24:0→24:0,29:0→24:2,36:0→24:3 with marker
underwaterProgressVersion1. Preserve weighted rewards, source annotations,
manual flags, seeds and board undo/history. Never grant new chapter credit.
Back up exact source records per profile before persistence; verify writes,
roll back failures and invalidate old tabs. Import/export/manual undo/reset and
old links must honor all three source scene mappings. Test migration before
retiring donor cards. Keep all other adventures and original18 definitions.

Use the survey priorities: funny connected stories, hidden clues, meaningful
discoveries, memorable funny endings and mixed difficulty. Preserve substantial
flagships and independent reasoning. Do not start robot consolidation or broader
reorder automatically; evaluate underwater first. The proposed30/25/20/15/10
review weights are authoring aids, not measured preferences.

Current story-first direction (v54): the user permits expansions, cuts, merges,
reordering and changed star totals when earned progress is preserved. Historical
42/149 and fixed-length rules below are superseded. CONTENT_CURATION_PLAN.md
covers all current adventures and proposed sequencing; only Ghost Post Office
is implemented now. It has four standard linear checkpoints (152 available
stars in the current catalog). Preserve its original mirror board and earned
first star, and use the existing backed-up expansion migration for new chapters.
Show its opening story on the reasoning screen. Keep all other adventures,
including Golden Mask/Homecoming, unchanged in this pilot. Do not implement
proposed mergers or reorderings until this pilot receives gameplay feedback.
Any later donor retirement needs an explicit stable-ID migration preserving
earned rewards, boards, partial progress, manual flags and import/export.


Preserve the existing 18 campaign definitions, imported Phoenix challenge,
seeded generator outputs, features and versioned adventure saves. Keep one interleaved 42-adventure catalog, including 24 reasoning adventures.
Do not create a separate optional-room section or label content by the source
competition name in the product. Original IDs 1–18 and reasoning IDs 19–42
remain stable regardless of display order. Preserve partial and completed boards.

Read these original incremental-pack documents before extending the reasoning adventures:

- [Integration](reference/kangaroo/INTEGRATION.md)
- [Younger puzzle inspiration](reference/kangaroo/PUZZLE_INSPIRATION.md)
- [Younger specifications](reference/kangaroo/BONUS_PUZZLES.json)
- [Advanced design](reference/kangaroo/ADVANCED_DESIGN.md)
- [Advanced specifications](reference/kangaroo/ADVANCED_PUZZLES.json)

The JSON files are authored specifications, not trusted validators or workbook
art. Create original prompts and interactive diagrams. Keep stable IDs; never
silently overwrite a different registered definition. New mechanics/instances
must pass bounded deterministic solving, equivalent-answer checks, reset/undo,
progressive hints and mobile interaction tests before enabling them. Unknown or
invalid adapters stay disabled. Use one shared difficulty vocabulary throughout all adventures:
Explorer, Adventurer, Expert 🔥, Legendary 🔥🔥. Difficulty is independent of stars. No retry penalties; support solo,
mixed-age cooperation, labeled symbols and tap alternatives to dragging.

Run the engine, generator, app, bonus, and bonus-app Node suites plus
`scripts/build_adventurers.mjs`. Mobile Chromium/WebKit tests run in the
`Legendary Adventurers tests` GitHub Actions workflow. Report unexecuted checks
accurately. Keep bonus progress isolated from the adventure storage key.

User preference: hints only. Never expose a solution/reveal/guide/repair shortcut
or fill a board from a hint. Do not show answer-bearing legacy hint strings.
Keep validation solvers internal. Keep completed-puzzle review controls removed. The user now explicitly authorizes
file import/export and manual challenge completion edits inside collapsed Help.
Replacing progress or applying completion edits requires a clear confirmation.
Completed catalog cards must be clearly marked with a text check/badge, not color alone.

Profiles: support at most three browser-local profiles. Preserve legacy keys for
profile p1; namespace p2/p3 progress. Bind storage to the page's selected profile
so another tab cannot redirect writes. Resets must affect only the selected
profile. Never overwrite an occupied slot when creating/recovering profiles.

Scoring: each solved puzzle challenge earns exactly one star (149 total across
42 adventures). Keep the existing challenge/adventure terminology. Preserve legacy
weighted checkpoint ledgers without rewriting saves. Validation uses their original
weights, while displayed stars count solved challenges, including partial adventures.
Never silently overwrite an unreadable profile save with fresh progress.

One-time domain recovery is authorized: `old-domain-recovery.html` reads original
Player 1 keys only on euv921.github.io without writing; `recover.html` validates,
previews and copies them only into an empty new-site Player 1 save. The later authorized Help tools support selected-profile import/export and manual
completion edits. Preserve other profiles and keep source data intact.

Progress files now export legendary-adventurers-progress version 2 with selected
profile records, names and main/board state; keep v1 single-profile import support. Validate both before replacing either record. Bind writes
and a previous-save backup to the page profile; preserve seeds, hints, names and
other profiles. Manual completion edits never fill puzzle answers. Marking a
reasoning challenge not done must clear its board solved flag so it stays undone
after reload. Historical completions expand into original weighted checkpoints
when edited; display remains one star per challenge.

Solo activity adapters are explicitly authorized: preserve original story IDs,
checkpoint weights, seeds and progress. Red Crystal birthdays use a selected month,
its number, and two pretend teammates (February/March), accepting tied months.
Non-physical activities support typed or tapped responses where practical; pose
activities now use visible illustrated letters for a friend to guess, with a completion check, or
timed balance tasks with seated options. Never fill
answers from hints, reset existing completions, or reroll pose choices on reload.

Adventure lengths: preserve the original 18 longer adventures. Keep 8 of the added
24 as one-challenge adventures; the other 16 have three challenges. Stable IDs and
original first puzzles stay intact. New follow-ups append scene indices 1/2; their
internal checkpoint weights are zero to preserve historical validation totals,
while each still earns one visible star. Old one-question versions retain only their first star and become in progress
at the first new challenge. Never grant appended completion credit automatically. A newly completed first puzzle
must remain partial until both follow-ups are finished. Board catalogVersion 2
distinguishes new first-puzzle saves from legacy whole-adventure completions.

Number/math questions, including Blue Crystal patterns, must require typed answers
without multiple-choice answer suggestions. Keep selection for months, poses and
questions whose actual mechanic is a choice; a code digit keypad is still allowed.

Birthday month numbers must also be typed, with no month-number choice buttons.
The month itself may be selected and the ordering task may use person cards.

Expanded progress correction version 1 removes earlier auto-granted follow-up
checkpoints without attempt evidence and removes stale whole-adventure completion
flags. Keep earned follow-up checkpoints, seeds, hints and original first stars.
Back up the selected profile before persisting a correction. New manual edits
record explicit per-challenge completion markers; do not undo those on reload.

Multi-profile files are explicitly authorized. Export lets the user select one to
three profiles into a version-2 progress file. Import supports v1 and v2 files,
selected source profiles and explicit destination slots, replacing both names and
progress only in selected slots after a preview/confirmation. Preserve unselected
profiles, max-three slots, p1 legacy keys, earned expansion credit and manual flags.
Back up destination records and metadata, verify the entire batch, and roll back
on failure. Invalidate stale tabs for imported slots so they cannot overwrite
newly imported progress. Remove the profile-strip explanatory sentence.

Difficulty labels match the games-list category pills: soft pastel backgrounds,
dark text, rounded .5rem corners, no outlines. Explorer uses sky blue
(#cce9fa/#245a78), Adventurer lavender (#e3dbf9/#5b4098), and Expert/Legendary
peach (#ffd9cb/#8c4430), matching the home game-card palettes. Keep full names
and existing fire emojis so difficulty remains distinguishable without color.
Do not change difficulty definitions.

Puzzle navigation uses “Home” to return directly to the game home screen. Keep difficulty
badges but omit adventure ordinal counts, source/provenance notes and the
Adventure journal. Preserve saved progress and story milestones.

Inside adventures, put the difficulty pill immediately to the left of the
adventure title. All adventures, including one-challenge reasoning adventures,
show an earned-challenges progress bar. Do not show adventure ordinal counts.

Card-based choices, reflections and ordering answers are tap-only; keep typed
inputs for numeric answers and ordinary keypad/expression entry. Birthday month
numbers remain typed but birthday lines use only person cards. Preserve stars.

Beta’s former counting activity is a memory game with Bella: seed a maximum
from 4–10, alternate human/Bella turns, display only the latest number and keep
all number buttons visually identical. A repeat loses only the current attempt;
retry is free. Bella automatically picks an unused number after a brief turn
delay. Persist the round, cancel pending turns on navigation, and provide no
hints. Finishing every distinct number grants the existing checkpoint once.

Next-challenge navigation skips earned checkpoints and completed adventures,
including partial adventures, and wraps to remaining unfinished work. All-done
profiles have no next button. Reasoning progress headers match story headers:
pill, adventure title, stars, progress bar and completed-challenge count, with
no story paragraph or “Challenge 1 / 3” text in the progress area.

Royal Pantry in Candy Kingdom stays Adventurer and now uses a three-letter word
deduction. Four clue words count exact-position and misplaced matching letters.
Each clue set must have exactly one answer across all 26^3 strings, including
repeated-letter candidates. Preserve seed, checkpoint and earned progress.

Mixed-up diary clues appear in A, B, C, D label order, never chronological
answer order. Preserve the existing seeded label-to-event mapping and answers;
children sort by tapping the letter cards. Apply to classic saves too.

Five retained checkpoints use seeded number recall:
9:cargo, 22:robot-rescue-followup-2, 13:nests, 32:ghost-swap-followup-1 and
17:pages. The later quality review replaces 16:luggage and
42:kingdom-split-followup-1 with visible reasoning tasks. Use the existing adventure
tier: Explorer = 3 distinct numbers 1–9; Adventurer = 6 from 1–49 (two single-digit and four double-digit numbers); Expert = 6
from 10–49; Legendary = 8 from 10–99. Keep other memory/ordering mechanics.
Preserve original definitions, seeds, checkpoint rewards, profiles and earned
completions. On first opening a converted checkpoint, show its new numbers and
clear only that checkpoint’s obsolete word answer. Persist study/recall state;
“Show numbers again” clears the answer just like “Show words again.” Card-only
recall, strategy-only number hints, and one star per completed challenge remain.

Puzzle-variety replacements are authorized at existing stable checkpoints:
- Date sorting: 10:bridge, 23:carpet-clues-followup-2, 37:creature-gates-followup-2.
  Display month/day/year explicitly; compare years, months, then days. Tap cards.
- Exactly one liar: 13:keeper, 15:keeper, 16:signal, 17:key. Show 3–5 statements,
  exactly one false and a uniquely deducible liar; validate every instance.
- Scored paths: 21:lava-crossing-followup-1, 7:laser, 16:route,
  31:frost-fold-followup-1, 34:stone-bridge-followup-1. Right/down moves only;
  apple +1, pear +3, wall −6, impassable water. Accept every optimal-score path.
  Keep 19:the toothbrush canal and 12:the island trail as simple mazes.
- Existing physical-pose checkpoints use letter charades (3,7,10) or illustrated
  10-second balance poses (13,15,8). Keep the performer’s letter and illustration
  visible; offer only “My friend guessed the letter” for letters, and seated balance. Cancel timers on
  navigation. Do not expose solutions through hints.
All replacements preserve scene IDs, weights, stars and completion flags: an
already completed old checkpoint still counts as completed. New state stays
inside the current profile and checkpoint. Keep 42 adventures / 149 stars.

Profile deletion is explicitly authorized inside the profile screen. Preview
the current profile name and what will be removed; require confirmation. Delete
only that profile’s records/backups, preserve others and invalidate stale tabs
before a deleted slot can be reused. Player 1 may be deleted; retain its legacy
key mapping when that slot exists. If deleting the last profile, clearly explain
that one new blank Player 1 will be created. Verify writes and roll back failed
deletions. Never silently recreate a deleted slot from stale-tab saves.

Spatial and arithmetic variety (v39): preserve the original easy tiling, rug and
top-view puzzles. Runtime replacements keep IDs, weights and existing credit.
- Larger tilings: 7:piano, 38:dragon-trade-followup-2,
  40:rune-security-followup-2 (5x4/five tetrominoes),
  33:tower-network-followup-2, 18:circuit (6x5/six pentominoes).
  Rotations allowed, reflections forbidden; bounded MRV exact-cover verification.
  Do not expand the older bonus solver's grid limits. Tap paint/erase, preview
  rotation, Undo and Reset; never automatically place an answer.
- Overlapping layers: 23:carpet-clues-followup-1 (lost-property shelf: five
  lettered pencils), 15:power (six coverings), 32:ghost-swap-followup-2
  (six pencils), 34:stone-bridge-followup-2 (seven pencils). Validate actual
  polygon overlaps and every legal top-to-bottom order, with Undo/Reset.
- Tower side photos: 28:color-cauldron-followup-1 front,
  39:crystal-reactor-followup-1 right, 37:creature-gates-followup-1 left,
  31:frost-fold-followup-2 back. Rows run back to front, columns left to right.
  Front uses column maxima; back reverses them. Left uses row maxima; right
  reverses them. Show labelled towers and floor heights; tap occupied photo cells.
- Ordinary Adventurer/Expert/Legendary supply arithmetic becomes two-step math;
  patterns, expression locks, evidence-based choices and Explorer stay intact.
  Six Candy Lanterns specifically subtracts used candies, then divides among six.
  Clear only obsolete in-progress numeric input on first conversion.
- Rainbow bridge: use the actual seeded color mapping to present relation clues,
  never a second sentence listing the complete answer order.
Run spatial-word-math.test.cjs as well as existing Node/build/mobile checks.

Reasoning puzzles use the same simple hint controls as story puzzles: requested
hints in .hint-area followed by one “Give us a hint” button (disabled with
“All hints shown” after exhaustion). Do not restore the “Try it your way” /
“A little help” sidebar, role-sharing paragraphs or repeated help disclaimers.
Keep board controls, stored hints, stars and saved board state unchanged.

Letter poses: ask the child to perform the letter while a friend guesses without
looking at the screen. Check off only after the friend guesses correctly. Keep
the letter/illustration visible; no hidden-card, typed guessing or solo selector.

Adventurer number recall uses version number-recall-v2. On first opening an
unfinished converted checkpoint, restart only its study/answer state. Keep all
earned checkpoints, hints, adventure seeds and other profiles. Explorer, Expert
and Legendary retain number-recall-v1 and their original generated sequences.

Layer planning keeps the complete pencil/covering diagram unchanged after every
tap. Accept any unused letter into the planned order without revealing whether
it can lift. Validate only the complete order on Check order. Undo/Reset edit
the plan; retain existing saved prefixes and earned checkpoint credit.

Pickles and the Feather Shield (dragon-scale, adventure 26) is Adventurer. Use
a typed numeric feather answer and a static scale with an unknown right-hand
quantity. Never tilt/level the scale based on input or show add/remove buttons.
Keep the original count-state schema, Undo/Reset, hints and earned credit; accept
saved counts from the old interactive scale. Check only when submitted.

The Mystery Mansion’s secret bookshelf (7:books) is an Expert four-digit
code deduction, not digit copying. Five exact/misplaced clues must yield exactly
one solution among all 5,040 distinct-digit codes, including leading zeros.
Seed by permuting a verified base instance and shuffling clues. Clear only an
obsolete unfinished bookshelf answer; keep checkpoint credit, seeds and profiles.
Use existing typed code/keypad controls and strategy-only hints.

Escape-room replacements keep existing checkpoints and earned credit:
12:code mirrored four-digit seven-segment display; 17:lock upside-down display;
40:rune-security-followup-1 picture → Greek letter → digit decoder, with numbered
cards; 27:carnival-parade-followup-1 has 6–10 numbered shoes and a matching numbered
lock. Children infer the connection and enter only Up/Down; do not explain
sorting in the prompt or provide a size input.
Use deterministic seeds, uniquely decodable glyphs, bijective cipher keys and
distinct shoe sizes. Illustrations never change or reveal correctness while
entering a code. Validate on submission only. Persist entry/order, offer
Undo/Clear for shoe codes, keep strategy-only hints and 42 adventures/149 stars.

7:cupcakes now hides one heavier box among 12 in a three-weighing balance task.
Require equal nonempty pan counts with no overlap. Do not reveal the heavier
box, candidate set or correctness before Check. Results follow submitted
weighings only. Completion requires both the correct box and exactly one box
consistent with a valid history of at most three trials; lucky guesses do not
count. Clear pans must not erase used weighings. Retry starts a new plan with
the same seeded hidden box. Persist trials/selections/guess and preserve credit.

Instruction editing: show each clue/rule once. When a widget supplies a rule
list, equation key, coordinate strip, swap history or patrol loop, the top
instruction should state the goal and refer to that display rather than repeat
its contents in prose. Keep dynamic progress/result labels and accessible
control labels. Review both the story/prompt and rendered widget when adding
future adventures; remove duplicated paraphrases as well as verbatim repeats.
Never remove a clue needed to solve the puzzle.

Shoe-lock version escape-v2 preserves old completion credit while clearing only
the obsolete unfinished four-shoe input. Keep the shoe picture fixed and
persist direction steps; number the lock slots so the code is deducible.

The costume basket (27:carnival-parade-followup-2) now uses punched costume tags,
not word memory. A visible three-position key has weights 1, 2, 4 in seeded
order; each tag decodes to the sum of its dark holes. Four distinct tags include
one blank (0) and one multi-hole tag. Show all clues continuously, type four
digits, preserve leading zeros and use strategy-only hints. Keep stable IDs,
weights, seeds, profiles and earned completion credit.

Layer label version 2 uses a seeded Fisher–Yates shuffle independent of stacking
depth, not a cyclic alphabet offset. Reject every alphabetic rotation and its
reverse as a legal solution. Keep labels fixed on reload, geometry unchanged,
all legal geometric orders accepted and the picture static while planning.
Clear only obsolete unfinished label plans through the layer-labels-v2 marker;
preserve earned checkpoints, seeds, hints and other profiles.

Typed exchange variants retain the interactive Goblin Key Shop and Dragon Egg
Exchange. At 15:parts (Expert), trade iron → brass → cogs using whole bundles
and initial brass; at 42:kingdom-split-followup-2 (Legendary), maximize copper →
silver → gold using two competing offers. Keep numbers modest and use leftovers
for reasoning. The Legendary templates must defeat blindly taking the best-rate
offer first. Render only the normal numeric answer input, with strategy hints
and no trade buttons. Preserve stable checkpoints and earned completion credit.

Quality review v50 audits all 42 adventures / 149 checkpoints. Runtime adapters
retain original campaign definitions and all earned credit. New/stronger tasks:
- 6:wheel: static eight-basket wheel; track three clockwise/counterclockwise
  turns without simulating the answer. Type a three-digit code.
- 7:accuse: five suspects and three traits; every pair of clues remains
  ambiguous, while all three identify the existing story culprit uniquely.
- 8:thirteenth: infer the count of large lanterns from two sizes and a total.
- 13:tracks: alternating jumps, explicitly repeating in pairs.
- 14:oven: three-card mixed-operation targets; 15:lock and 17:spell: four cards.
  Accept every valid equivalent expression. Targets must require more than
  multiplication alone or a sequence of only addition/subtraction.
- 14:recipe: visible ingredient-picture equations; 16:tickets: fewest sealed
  ticket packs for an exact total; 16:luggage: compare arrival times from a
  visible departure board; 42:kingdom-split-followup-1: derive a three-symbol
  code from sum/product/inequality clues. No hiding or recall controls.
- The Singing Window uses six givens with one certified Latin-grid solution.
  They are a subset of the old givens, so legacy filled/solved boards and undo
  histories remain loadable. Do not reset older partial boards.
Keep delivery/nest recall, Oliver’s keepsakes, friendly story choices, profiles
and cooperative/physical activities. Clear only obsolete unfinished answer
inputs when a checkpoint changes; preserve completed answer data too.
Read-aloud includes the visible equation, table and code-order facts, never
internal answers. Keep all clues in one place and remove stale repair promises.
Run reasoning-puzzles.test.cjs with the other Node and mobile checks.

Fun-first v51 supersedes any assumption that harder always means better.
Preserve fun, natural experiment feedback and breathing room. No difficulty
quotas, new progression, branching or separate modes. Consult
FUN_FIRST_REVIEW.md for ranked findings and deferred candidates.
16:luggage now repairs a generated circuit rather than comparing timetables.
14:rainbow predicts reverse/recolor spells, with a fixed starting row and full
submission; sequenceVersion clears only obsolete unfinished answer tokens.
3:bronze decodes two static mirrored plaques, combined Moon then Sun.
8:wizard uses evidence rather than a signed confession; keep Professor Quill.
37:creature-gates-followup-2 is an illustrated balance parade, not date sorting.
Keep all checkpoint IDs/credit and natural scale/jug/circuit/robot feedback.
Never add per-cell, per-digit or correct-prefix markers or automatic deductions.
Physical iPad Safari testing must be reported separately from WebKit emulation.

Small follow-up v53: Golden Mask has three suspects; each single trace matches
two suspects and both identify Professor Quill. Reuse the choice UI/table, leave
all candidates available, and never name suspects in hints. Midnight Castle's
portal is a three-option creative homecoming using reflection choices; all are
valid, with the same checkpoint/star and ending. Keep the other four deferred
puzzles, Luggage Parade and Welcome Procession. Runtime inventory has four
circuit repairs / 149 checkpoints; do not default to circuit replacements.
After this increment, pause major content changes until actual child gameplay
feedback arrives. Deferred proposals are observations, not an automatic backlog.
Keep profiles, saves, IDs, seeds, linear progression and architecture unchanged.

Pilot flow correction v55: Ghost Post Office shows the mirror's discovery
inline with Continue the story, including after reload. Reserve its completion
card and Adventure complete heading for the end of all chapters. Preserve
checkpoint credit and solved boards. Reasoning-screen Reset adventure belongs
in the top nav between Home and Read aloud, matching the story screen; retain
its existing reset confirmation and scope.

Use touch-action: manipulation for page gestures to suppress double-tap zoom.
Keep pinch-to-zoom and scrolling; do not add viewport zoom restrictions.

User override v56: in the cupcake scale, Clear pans resets the whole current
attempt, including both pan selections, all weighing trials, typed guess and
active tool (Left pan). Keep the same seeded heavy box and earned credit.
This supersedes the older requirement that Clear pans retain weighing history.
Put aside can remove selected boxes between weighings without erasing history.

All movement controls place Right to the right of Down. Audit weighted-energy
paths, scored paths and four-way mazes, since they use different renderers.
Keep the same route rules, natural feedback, Undo and saved paths.

Visual proportions v57: floor-board cells stay square at all viewport widths,
matching piece previews. The 5L/3L jugs have equal widths, bottom-aligned bases
and different heights proportional to capacity. Keep water-level fractions,
controls and saved state unchanged.

Result consistency v60: every reasoning puzzle retains its original title,
instructions and completed board after submission. Show the scene's after text
in bonusFeedback, lock editing, and continue on the same screen. Do not replace
the view with a story-only transition or an intermediate completion card. This
supersedes the v55 mirror transition behavior. Use Continue the story between
chapters and See your ending after the last puzzle. All final cards say
Adventure complete, Next adventure and Choose a different adventure. Preserve
ledger credit, partial boards, positions, profiles and existing completions.
