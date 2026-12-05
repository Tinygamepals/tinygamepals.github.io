# Legendary Adventurers

Play: https://tinygamepals.github.io/games/legendary-adventurers/

A cooperative, buildless browser adventure adapted from the supplied
`legendary-adventurers-codex.zip`. One child can play alone, or family members
can share one device. Designed for first/third graders who know multiplication
and division; reading together is recommended. Optional Read aloud uses the
device's English speech synthesis, initiated only by a button tap. There is
no background audio, cloud AI, account, analytics, camera, or network service.

## What is playable

The front page features your current adventure, its rating and progress, plus
exactly two main actions: Start / Continue your journey, and Choose
a different adventure. New users start with Survival Island (Explorer). Selecting
Choose a different adventure opens a separate catalog screen; Home returns to
the featured journey. Completed adventures yield to the next unfinished one
on home. Existing direct links and saved progress are preserved.

Every adventure has an overall rating: Survival Island and Atlantis are Explorer;
Seven-Day Rescue, Midnight Castle and Candy Kingdom are Adventurer; Cursed Carnival
and Mystery Mansion are Hard; School of Forbidden Magic is Legendary. These
are whole-adventure labels, not a user-selectable puzzle level. All eighteen
worlds remain selectable in any order. New games use whole-number arithmetic,
patterns, logic, ordered recall, memory, teamwork, magic square, jug pouring,
circuit rotation, and maze navigation. Older saves keep their existing math
mode, including the optional fractional make-24 lock, without exposing a level
selector or changing an unfinished puzzle.
Hints and retries are free. No answer reveal, guided filling or repair/bypass
action is offered. Physical tasks allow seated, drawn, and solo versions.
There is no real-time timer or loss of health/stars.

Existing saved progress, including older academy/Phoenix snapshots, is preserved
and restored automatically in the same browser. Help now contains the explicitly
requested progress export/import and manual completion editor. Imports and edits
require confirmation and affect only the selected profile. The supplied historical
story JSON remains documentation/test provenance, not a replacement progress file.
Board reset and undo remain practice controls and keep earned stars.

Each solved puzzle challenge earns one star, including challenges within an
unfinished adventure. There are 149 challenges across the 42 adventures. Adventure
completion still requires finishing its story. Completing the academy continuation
rescues 30 students, twelve spells, six abilities, and the headmaster.

Old weighted checkpoint values are retained unchanged for save compatibility.
They no longer determine displayed stars; historic completed adventures count all
their challenges. Saves from both the original scoring and the reverted
one-star-per-adventure release retain earned checkpoints, seeds, hints, boards and
profile keys. Expanded adventures are in progress until all their questions are done. Unreadable saves are protected from automatic
overwriting; only a confirmed profile reset permits replacing them.

## Ten new original adventures

The original eight worlds and their saved puzzle seeds remain unchanged.
Ten new five-challenge adventures expanded the original collection to 18 adventures
and 93 challenges. The mixed catalog adds 24 more one-challenge adventures.

| Adventure | Rating | Stars |
| --- | --- | --- |
| The Moonbase Mail Run | Explorer | 5 |
| The Firefly Forest | Explorer | 5 |
| The Penguin Post Office | Explorer | 5 |
| The Pirate Map of Kindness | Adventurer | 5 |
| The Dinosaur Valley Rescue | Adventurer | 5 |
| The Cloud Bakery | Adventurer | 5 |
| The Clockwork City | Expert 🔥 | 5 |
| The Coral Express | Expert 🔥 | 5 |
| The Library of Lost Dreams | Expert 🔥 | 5 |
| The Starlight Observatory | Legendary 🔥🔥 | 5 |

These worlds are new original fiction, not recovered chat history. They use
shared validated puzzle rules with themed story scenes, memory banks, and
whole-number math templates. Fresh runs vary questions and layouts. The final
observatory includes an expert fractional make-24 challenge with free hints
and free retries. All worlds can be played solo or together. New math
prompts and their answers are checked independently across 100 run seeds.

## Fresh puzzles on new playthroughs

New worlds and **Reset adventure** generate local puzzle variations: math
operands and targets, patterns, memory items/order, digit codes, Phoenix clues,
logic names/key holders, sequence orders, magic-square starter cells, circuit
paths/rotations, and maze walls. Answers and hints are built with each variation.
The story, milestones, and star rewards remain curated. Teamwork tasks, the
5 L / 3 L jug challenge, and evidence-based story decisions retain their rules.
This is procedural generation in the browser, not an AI service.

Each world gets a fresh seed from crypto.getRandomValues plus timestamp and
an in-session nonce, with a Math.random fallback if crypto is unavailable.
Version 1 of the generator uses a deterministic PRNG per scene. The run seed
is saved, so refreshing, revisiting the map, hints, wrong answers, and speech
do not reroll a puzzle. A new run can occasionally repeat a question by chance;
it is not seeded from a child's name. Reset adventure resets only that world's
stars/progress after confirmation. It is also available before the ending.

Existing started worlds migrate to classic mode. The supplied Phoenix snapshot
also stays classic, preserving its code and two revealed hints. To get fresh
puzzles in one of these worlds, use Reset adventure. Unstarted worlds generate
new variations automatically. No puzzle-level selector is shown; adventure ratings guide the choice of world.

## Provenance and assumptions

`reference/` preserves the supplied campaign summary, original specification,
proposed engine design, puzzle data, and state byte for byte. It contains
**spoilers** and is not a verbatim chat transcript.

Earlier worlds are condensed adaptations using validated replacement prompts
where the source lacks them. They preserve their recorded endings and total
stars, rather than claiming to reconstruct every original round. Newly written
scenes are labeled in the game. The source describes a repaired circuit; the
replacement supplied there is used and its reachability is tested. The missing
maze is newly authored with an eight-step shortest path. Earlier completed
campaigns remain as historical ledger entries until deliberately replayed.

The classic Phoenix clues, owl logic, magic square and jugs are preserved;
new runs vary the puzzles as described above. The new
Phoenix spell names, Professor Quill's identity, signed note, and Togetherlight
ending are original continuation content, not historical facts. The new
villain puzzle supplies evidence before asking for an answer. Story and code
are English. Memory choices use words (with optional reading aloud), so adult
reading support may help younger children.

## Local progress

`legendary-adventurers-v1` in localStorage holds a versioned reward ledger,
scene positions, local puzzle inputs, attempts, hints, repairs, legacy math mode,
completed campaign IDs, and versioned per-world run seeds. No personal names are requested. Progress survives
refresh on the same browser/origin and is separate from other EUVDBD games.
If storage is blocked, play continues in memory with a notice. Old/damaged
saves are rejected without crashing. Reset requires confirmation. Local answers
are inspectable: this is a cooperative game, not an anti-cheat system.

## Development and verification

No install is needed. Open through any static server or GitHub Pages.

```sh
node tests/legendary-adventurers/engine.test.cjs
node tests/legendary-adventurers/generator.test.cjs
node tests/legendary-adventurers/app.test.cjs
node scripts/build_adventurers.mjs /tmp/legendary-adventurers-build
```

The dependency-free rules suite verifies exact rational expression parsing
(no eval), operand multisets, leading zero, unique Phoenix/owl solutions,
all magic-square symmetries, six-move jug BFS, circuit connectivity,
eight-move maze BFS, every scene's solution/hints, totals and saved-state checks.
The generator suite checks 100 seeds across all scenes at both levels, including
unique code/logic solutions, numeric prompt/answer consistency, reachable layouts,
seed diversity, legacy saves, and refresh stability.
The DOM/event harness runs the actual app through all eighteen classic and generated worlds, the Phoenix
continuation, wrong answers, reloads, hints, legacy progress, reset, two-action home, separate adventure catalog, ratings, route changes,
blocked storage, difficulty, memory controls and speech toggling. It does not
verify browser layout, native dialog behavior or actual speech output.

The production build validates local asset references, compiles scripts for
syntax checks, and copies the static game into a deployable directory. The
repository workflow runs the suites and build on relevant changes. GitHub
Pages uses the source files directly; the library's existing generator scans
`game.json` and lists the new folder automatically.

Browser preview was unavailable in the implementation environment. Responsive
CSS is implemented, but visual layout, iPad/iPhone touch flow, native speech
and screen-reader behavior still need a real-device check. Speech availability
and voices depend on the browser. No unvalidated campaign generation is exposed.

## Unified 42-adventure catalog

All 42 adventures live in one interleaved catalog. The original IDs 1–18 are
unchanged. Reasoning adventures have stable IDs 19–42 and are mixed among the
originals, with at most two adjacent reasoning adventures. Display order is
separate from persisted IDs. One Explorer / Adventurer / Expert 🔥 / Legendary
🔥🔥 vocabulary is used throughout. No separate optional-room catalog or source
competition branding is shown in the product.

`adventure-catalog.js` combines the original 18 definitions with 24 certified
reasoning adventures. Each addition has an original story, title, ending,
interactive challenge worth one star. The maximum is 149 (93 original challenges + 56 across the added adventures).
The home recommendation follows the mixed order, and every card uses the same
navigation, stars and completion state. All adventures remain selectable.
Original generated puzzles, saved IDs, and the Phoenix challenge stay
unchanged. Existing source-inspired layouts remain fixed, with undo/reset,
two strategy hints, solo/mixed-age roles and read-aloud narration.

Completed boards from the former workshop migrate to their corresponding
adventure completions once, earning one star each. Partially solved boards,
undo history and hints remain in the existing `legendary-adventurers-bonus-v1`
key to avoid data loss. Campaign stars/completion use the original campaign
ledger key. Rechecking cannot award twice. Reset board is practice and keeps
earned stars; Reset adventure confirms before resetting that adventure's stars
and board. Old `#bonus/<id>` bookmarks redirect to their adventure; `#bonus`
opens the unified catalog. No separate rooms section is exposed.

The uploaded pack is preserved byte for byte in `reference/kangaroo/`:
[INTEGRATION.md](reference/kangaroo/INTEGRATION.md),
[PUZZLE_INSPIRATION.md](reference/kangaroo/PUZZLE_INSPIRATION.md),
[BONUS_PUZZLES.json](reference/kangaroo/BONUS_PUZZLES.json),
[ADVANCED_DESIGN.md](reference/kangaroo/ADVANCED_DESIGN.md), and
[ADVANCED_PUZZLES.json](reference/kangaroo/ADVANCED_PUZZLES.json).
Source question numbers are provenance only; no workbook questions or artwork
were copied. The later user instruction to use regular adventures supersedes
the original pack's optional-room placement proposal.

`bonus-pack.js`, `bonus-registry.js`, `bonus-engine.js` and `bonus-app.js` retain
internal filenames/IDs for compatibility. Certified adapters solve and validate
exact covers, mirrors, routes, robot programs, overlap orders, tower views,
resource trades, balances, orders, transformations, coordinates, clocks,
folds, reverse swaps, minimum coloring, maximum domino trails, cycles, cube
reconstruction, assignments, subsets, Latin grids and set deduction. Valid
equivalent arrangements count. Unknown adapters and invalid instances stay
disabled. The source crystal-reactor hint suggesting 14 was repaired because
no valid triple uses 14. Its original source file remains unchanged.

Additional checks:

```sh
node tests/legendary-adventurers/bonus.test.cjs
node tests/legendary-adventurers/bonus-app.test.cjs
GAME_BROWSER=chromium python -m unittest discover -s tests/legendary-adventurers -p 'test_bonus_mobile.py' -v
GAME_BROWSER=webkit python -m unittest discover -s tests/legendary-adventurers -p 'test_bonus_mobile.py' -v
```

The mobile suite checks all 24 interactive adventures: touch, undo/reset,
hints/guidance, completion/stars, reload, layout at 320/390/768 px and preservation
of Phoenix progress. The game still has no AI/API account, analytics or runtime
external dependency.


## Challenge completion

Finishing a reasoning adventure opens a dedicated completion screen immediately.
Original story adventures use the same screen after their final story step.
The ending and earned stars appear above Next challenge and Choose a different
challenge. Next follows the mixed catalog order, never the numeric saved ID.
The last adventure offers selection/replay without an invalid next target.
Completed adventures reopen on this screen after refresh. Completed puzzles do not offer a review/practice entry point. Reset adventure
confirms before resetting progress.
The home page's new-game action is simply Start.


## Hints only and clear completion status

`hint-policy.js` supplies strategy hints for every original and reasoning
puzzle. It does not use answer/solution fields, legacy hint text or guided
explanations. No hint fills or changes the board. The UI has no solution,
guide, reveal, repair/bypass, story-import or puzzle-review control. Old stored
solution flags are ignored; existing progress remains. Memory objects are
shown for initial study, then stay hidden during recall. Reference clues and
study materials remain part of the questions, not answer-reveal actions.
Solvers still compute answers internally to validate guesses and certify
instances. Test-only tap plans exercise real controls; no application script
loads those plans.

The shared adventure catalog marks finished adventures with a ✅ header icon,
a second footer check, a stronger outline and a completed/remaining count.
Completion is still based on the saved ledger/status. Reset controls are
explicitly labeled and confirmed before clearing adventure progress.


## Up to three browser-local profiles

The profile control above the game switches between up to three named profiles.
The first profile (Player 1, renameable) keeps the browser's existing adventure
and board saves byte for byte. Creating another profile starts fresh. Profile
switches return to Home and reload the game using the selected profile's stars,
completion ledger, current adventure, seeded puzzles, hints and saved boards.
No account, sign-in, external storage or personal information beyond a display
name is required. Names render as text. Names can change without changing progress.
There is no profile-delete control. Import, export, completion editing and
confirmed resets are profile-scoped; file transfers can select multiple profiles.

`legendary-adventurers-profiles-v1` stores up to three names/IDs and the last
selected ID. Player 1 uses the original progress keys. Players 2 and 3 use the
same base keys with `:profile:p2` / `:profile:p3` suffixes. Each page binds to its
profile at startup, so another tab's profile switch cannot redirect its writes.
Malformed metadata recovers occupied slots rather than overwriting their data.
Storage failures keep the current game playable and disable profile changes.
Reset this profile's progress clears only the selected profile; Reset adventure
clears only that adventure in the selected profile. Other profiles and games
are unaffected. Clearing site/browser data removes browser-local profiles.

Additional tests: `profiles.test.cjs` checks legacy preservation, slot limits,
renames, tab isolation, recovery and storage failures; `profile-app.test.cjs`
checks independent actual game progress, boards, switches and resets. The mobile
Chromium/WebKit suite also covers the three-profile limit and multi-tab isolation.


## Read-only save diagnostics

`save-check.html` is a support page for missing browser-local progress. It reads
all three fixed profile save keys and reports whether each save is missing,
empty, unreadable, or contains progress. It also checks surviving reasoning boards
and lists other adventure storage key names. It never initializes profiles,
loads either game app, writes storage, or transmits the report. Copy report lets
the player share status/counts/IDs without names, answers, or board contents.
This is a diagnosis tool, not a claim of recovery or a progress import control.


## Recover Player 1 after the domain move

Saves belong to the browser origin, so `euv921.github.io` storage cannot be read
from `tinygamepals.github.io`. The old Pages URL now returns 404. To access an old
save, host `old-domain-recovery.html` as `index.html` in the root of a public
`euv921/euv921.github.io` repository and enable GitHub Pages from main / (root).
No game files or save data belong in that repository; the recovery page is a
standalone file and reads only the visiting player's browser-local save.

Open `https://euv921.github.io/` in the original browser. Copy progress to the new
site opens `recover.html` with data in the URL fragment (never sent to the server).
A recovery file download is also available for larger saves. The receiving page
removes the fragment, validates old saves and boards, previews the recovered
counts, and requires a deliberate Recover Player 1 click. It only fills missing
or empty Player 1 saves, refuses to overwrite progress, backs up prior destination
values, and never changes the old origin or other profiles. This one-time domain
recovery remains separate from the later explicitly requested progress tools in Help. Recovery cannot reconstruct data no longer present in
the original browser.


## Help: progress files and completion editing

The collapsed Help section on Home contains Export progress, Import progress,
and Edit completion. Export opens a checklist of existing profiles and saves the
selected profiles together as JSON: format `legendary-adventurers-progress`,
version 2, export time, and a profiles array containing stable slot ID, name, main
state and saved boards. Version-1 single-profile files remain readable. Export
includes puzzle positions, seeds, hints, attempts, inputs and completion markers.

Import opens a checklist of saved profiles with an editable destination slot for
each one. Slots must be different. Confirmation previews old and incoming names;
only selected slots have their names, progress and saved boards replaced. Empty
slots can be created up to the three-profile limit. Unselected slots remain intact.
Single-profile v1 files default to the active slot; v2 files default to their saved
slots. Names render as text and use the existing 24-character profile limit.

Edit completion lets a grown-up select an adventure and mark individual challenges
or all its challenges done/not done. Changes stay in a draft until Save changes
and confirmation. Each checked challenge earns one star. All checked marks the
adventure complete; otherwise it resumes at the first unchecked challenge.
Historical completion records expand into original weighted checkpoints as needed.
Puzzle answers are never filled in, and existing inputs/hints/seeds are kept.
Unchecking a reasoning challenge clears its board's solved flag to prevent an
automatic re-completion on reload while preserving the board and undo history.

Both import and manual edits back up the prior selected-profile records in
`legendary-adventurers-progress-backup-v1:profile:<id>`, verify both replacement
writes, and roll back if saving fails. Writes remain bound to the page's profile
when another tab switches profiles. These explicit user-requested replacement
controls supersede the earlier preference against import/manual override.


## Solo-friendly challenge controls

`solo-challenges.js` adapts the existing activity definitions at play time without
changing adventure IDs, scene IDs, checkpoint weights or saved completions.
The Red Crystal asks for a chosen birthday month, its typed numeric month number, and
a calendar-ordered line with two pretend teammates born in February and March.
The month number must be typed, with no answer buttons; the line accepts month names/numbers or
person-card taps, including ties when the player shares a teammate's month.
Only the month is requested, never a day/year, and it stays in profile-local progress.

The counting activity becomes a checked missing-number puzzle. Creative story
endings offer suggested responses or a typed idea. Pose activities offer three
specific, seated-friendly pose cards; the child picks one, tries it and confirms.
Menus are deterministically selected from the adventure's existing seed so reloads
preserve the choices and resetting can create a fresh set. No camera or automatic
physical assessment is used. Team play remains optional.

Math questions require typed answers without multiple-choice suggestions; codes add digit
buttons; word-based decision questions accept their existing choice buttons or a typed name
(case-insensitive). Numeric decisions and missing-number sequences require typing. Existing word-sequence/memory pads, grid inputs and interactive
reasoning boards remain available. Hints stay strategy-only. Original generated
math/clue seeds and existing progress files remain compatible.


## Adventure length balance

Eight of the 42 adventures remain short one-challenge journeys (about 19%).
Sixteen formerly short adventures now have three challenges each. The original
18 adventures retain all their existing questions and lengths. The catalog has
149 possible stars, one per completed challenge. Each expanded journey starts
with its original interactive reasoning board, followed by two themed challenges
selected from navigation, memory, ordering, circuits, number grids, jug puzzles,
number-card expressions, clue locks and direction/swap deduction.

`adventure-expansion.js` appends stable follow-up scene IDs without replacing
original questions. Previously finished one-question versions now keep one star and become in progress. Their original
checkpoint weights stay intact; appended internal checkpoints use weight zero
for old save-total compatibility, and count as one visible star like every other
checkpoint. On loading an old one-question completion, no appended checkpoints are granted;
the adventure resumes at the first new question. New play saves board catalogVersion 2, so completing
only the first board earns one star and does not incorrectly complete the whole
three-challenge adventure. New and partial follow-ups keep progress through
reload, profile switches, file import/export and manual completion edits.


## Correcting expansion credit

`expandedProgressVersion: 1` distinguishes corrected saves from the earlier release
that automatically credited both new questions. Original one-question completions
now retain their first checkpoint/star and resume at question two. Old automatic
follow-up checkpoints are removed when they have no recorded attempt or explicit
manual completion marker; follow-ups with attempt evidence are preserved. A stale
whole-adventure completion flag is cleared if any question remains unfinished.
New manual edits record `manualCompletions` so deliberate done/not-done choices
remain stable. Save-file import and old-domain recovery apply the same rule.

Before the game persists an automatic correction, it keeps the previous main and
board records at `legendary-adventurers-expanded-progress-backup-v1:profile:<id>`.
The correction is bound to the selected profile and verifies the written copy.
Other profiles, original story checkpoints, seeds, hints and saved boards are kept.


## Multi-profile import transactions

`AdventureProfiles.planImport` captures destination names/records/revisions and
metadata without writing. `applyImport` rejects a stale preview, saves the prior
values under `legendary-adventurers-multi-profile-backup-v1`, applies all selected
records and names, verifies them, and restores the previous values on failure.
The active page's profile remains selected; import reloads Home to use its current
name/data. Imported slots receive a revision token so older open tabs cannot save
stale progress over the replacement; those tabs are asked to reload. Unselected
slots retain their revision and remain writable.

## Puzzle variety and profile deletion

Selected repeated checkpoints now feature date sorting in explicit month/day/year
format, uniquely solved one-liar deductions with 3–5 speakers, and scored picnic
paths. The harder paths use apples (+1), pears (+3), walls (−6) and impassable
water; every route tied for the optimal score is accepted. Two simple mazes stay
available. These replace checkpoints inside the existing 42 adventures, keeping
149 possible stars. Old earned completions remain complete.

Pose checkpoints now use original SVG illustrations for letter charades or timed
balance poses. Letters stay visible with their illustration; the child taps
“My friend guessed the letter” after a friend identifies the body pose without
looking at the screen. Balance activities include a 10-second timer and
standing/seated versions. No camera or physical-motion detection is used.

The profile dialog offers Delete current profile with a name-specific
confirmation. Other profiles remain unchanged; the slot can be reused. If the
last profile is deleted, the confirmation explains that a blank Player 1 will be
created. Deleted-slot revisions prevent older tabs from restoring removed saves.

## Spatial puzzles, word clues and two-step supplies

Later adventures include five-piece 4×5 tilings and six-piece 5×6 tilings. Children
select a labelled piece, tap its squares, rotate the preview, erase, undo or reset.
Shape checks allow turns but not flips. A bounded exact-cover solver validates
instances in tests; no solution-filling UI is provided.

The lost-property shelf now uses lettered overlapping pencils. Other later
checkpoints add six/seven objects. Actual polygon intersections define which
objects cover which; every legal top-to-bottom order is accepted. The picture stays unchanged while
the child taps a complete planned order; correctness is checked only on submit. The original
easy rugs remain. Tower photos now include front, back, left and right views in
later adventures, while Coral’s original overhead puzzle remains.

Royal Pantry uses a seeded three-letter word deduction with four clue words.
Exact-position matches and misplaced matches are disjoint, with duplicate-letter
counts capped. All twelve clue sets are verified to have exactly one solution
among all 17,576 possible letter strings, not just a small word list.

Adventurer and harder supply word problems require two operations; numeric
answers stay typed. Six Candy Lanterns uses subtraction then equal sharing
among six. Rainbow Bridge displays relation clues without printing a second
answer-order instruction. Strategy hints never disclose a solution.

These changes keep all 42 adventures, 149 checkpoints, stable IDs, saved seeds
and previously earned completions. They replace obsolete local work only for
the changed unfinished checkpoint. Profile storage and recovery are unchanged.

All puzzle screens use compact hint controls: a single button below the puzzle,
with strategy hints displayed only when requested. Reasoning puzzles no longer
show a separate roles/help sidebar. Saved hints and board progress are preserved.

Adventurer number-recall checkpoints, including The Delivery Checklist, use six
distinct numbers: two single-digit and four double-digit values from 1–49. The
order stays seeded. An unfinished older four-number attempt restarts in study
mode; completed checkpoints retain credit. Other tiers retain their sequences.

Pickles and the Feather Shield is Adventurer difficulty. Children type the
number of feathers for the right-hand pan; the illustration stays unchanged
and never signals equality before checking. Old board counts and earned stars
remain valid, with Undo, Reset and hints preserved.

The secret bookshelf in The Mystery Mansion now uses a four-digit deduction
lock with five exact/misplaced-digit clues. A seeded digit permutation and clue
shuffle preserve a unique solution across all 5,040 distinct-digit candidates.
Leading zero is allowed. The Expert label, stable checkpoint and earned stars
are retained; an obsolete unfinished copying answer is cleared on first opening.

## Escape-room clues

Four existing checkpoints now use new room clues: The Shell Lock has a mirrored
seven-segment display; The Whispering Book Lock is upside down; The Garden’s
Music Cards use a picture-to-Greek-letter key followed by a letter-to-digit key;
The Lantern Crew has 6–10 numbered shoes and a numbered direction lock,
entered using only Up/Down. Children infer how the clues connect.
The alphabet is this room’s invented cipher, not a claim about historical
Greek numbering. Seeds, checkpoint IDs, earned stars and profiles are preserved.

Displays and shoes stay fixed while children plan. Only submission checks an
answer. Shoe code steps support Undo/Clear and survive reload, as do typed
digital/cipher codes. Each generator has a bounded construction and a unique
decoding; hints provide strategies without flipping displays or filling codes.

Seven Cupcake Clues now hides one heavier box among twelve. Children can use a
balance scale at most three times, with equal numbers on each pan. A guessed
box earns credit only when the recorded results uniquely prove it. Candidate
sets are internal; the UI shows only chosen boxes, actual weighing results and
history. Clearing pans keeps the trial budget; retry begins a new plan.

Puzzle copy uses one place for each rule: the top instruction states the goal,
while rule lists, equation keys and clue cards carry the details. New adventure
reviews should compare both areas and avoid repeating the same clue in prose.
Dynamic status, results and accessible control labels remain visible.

The Costume Basket replaces another recall task with a punched-tag decoder. A
visible key maps three hole positions to values 1, 2 and 4. Add each tag’s dark
holes to obtain one digit; an unpunched tag is zero. The four-tag lock stays
seeded and visible throughout, with no hiding step. Old completion credit stays.

Pencil/covering letters are fully shuffled independently of depth. Alphabetical
and reverse-alphabetical cycles are excluded as valid answers. A checkpoint’s
labels remain stable after reload; earned credit is kept. Existing unfinished
plans restart once when their old labels are replaced.

Typed exchange puzzles appear later in The Clockwork City (iron → brass → cogs)
and The Lantern Garden Promise (copper → silver → gold with competing offers).
Children submit the maximum final amount as a number. Whole-bundle leftovers
matter, and the harder puzzle requires comparing combinations instead of always
choosing the best rate first. Existing interactive exchange shops remain.

## Full adventure quality review (v50)

Reviewed all **42 adventures and 149 checkpoints** against the family’s feedback.
Twelve puzzles were strengthened while keeping the catalog and earned progress:

| Adventure / challenge | Improvement |
| --- | --- |
| Cursed Carnival / Ferris wheel | Follow a static wheel’s turns to decode three stops. |
| Mystery Mansion / thief | Combine three clues across five suspects; no signed confession. |
| Forbidden Magic / thirteenth spell | Infer small/large lantern counts from a total. |
| Dinosaur Valley / tracks | Find alternating jumps instead of one repeated addition. |
| Cloud Bakery / oven | Varied mixed-operation three-card targets. |
| Cloud Bakery / recipe | Visible ingredient equations replace word recall. |
| Clockwork City / workshop lock | Four-card mixed-operation lock. |
| Coral Express / tickets | Minimize sealed packs while making an exact total. |
| Coral Express / luggage | Compare arrival times from a departure board. |
| Library of Lost Dreams / binding spell | Four-card mixed-operation lock. |
| Lantern Garden / welcome line | Deduce a three-symbol code instead of recalling eight numbers. |
| Singing Window | Six givens, rather than twelve, with one validated solution. |

Ordered recall tasks decrease from ten to seven. Keep the recently tuned
Delivery Checklist, dinosaur nests, Oliver’s keepsakes, easier practice,
friendly story decisions and cooperative activities. Difficulty stays in the
existing Explorer / Adventurer / Expert / Legendary system.

All replacements use stable IDs and runtime adapters. Previously earned stars,
profile names, completion marks and saved positions remain valid. Unfinished
answers are cleared only for changed questions; completed answer data is kept.
The revised window’s givens are a subset of the originals, so older partial
boards remain playable. New clue tables/equations also work with Read aloud.
No answer-reveal controls, extra difficulty selector, timers or penalties added.

## Fun-first improvements (v51)

See [the targeted review](FUN_FIRST_REVIEW.md) for leakage findings, ten ranked
challenge proposals, pacing clusters, the first five replacements and deferred
work. The first increment reuses circuits, mirrored displays, sequence cards,
choices and illustrated balance poses. Existing adventure IDs, stars, profiles
and earned completions stay intact. Browser checks include tablet-size WebKit
touch emulation; this does not establish physical iPad Safari compatibility.

The v53 follow-up changes only Golden Mask (combine two traces across three
suspects) and the castle's creative homecoming choice. See the individual
keep/change decisions in FUN_FIRST_REVIEW.md. Major content changes pause here
until there is gameplay feedback from the children.

## Story-first pilot (v54)

[Content curation proposal](CONTENT_CURATION_PLAN.md) reviews all current
adventures, selective future mergers/cuts and a proposed sequence. Only Ghost
Post Office changes in this release: Oliver's missing birthday invitations lead
through the unchanged mirror puzzle, a mailbag maze, delivery-order reasoning
and Nib's silly welcome dance. Each stage advances the same story. The pilot
has four challenges; the current catalog has 152 available stars. Old mirror
credit and saved boards remain, with new chapters continuing after the mirror.
No other adventure, merge or catalog reorder is implemented. Play-test this
pilot with the child before making further content changes.

## Underwater consolidation (v62)

The child played expanded Ghost Post Office and said “It’s so much better,”
with nothing disliked. It remains unchanged. The user approved the next bounded
increment: **The Palace That Forgot Which Way Was Up**, hosted at stable ID24.
Coral investigates ceiling furniture, follows two physical traces, decodes a
hidden service chart, repairs the machine’s support and restores its safety
sequence. Inspector Clack’s portrait and helmet jokes pay off in the ending.

The original photo, coordinates and cube boards keep their definitions and
saved state. IDs29/36 redirect to24 and remain internal validation aliases.
The selection now shows40 adventures with154 possible challenge stars; counts
are outcomes, not targets. Existing earned stars transfer without duplication.

Migration maps24:0→24:0,29:0→24:2,36:0→24:3. It keeps run seeds, hints,
attempts, local answers, manual flags, defects and the original board keys.
It grants no credit for new chapters. Source-completed players continue at the
first unfinished story chapter. A one-time exact main/board backup is stored in
`legendary-adventurers-underwater-backup-v1:profile:<id>` before writing.
Old tabs are invalidated; failed writes roll back. Import/export use the same
mapping. Reset covers all three boards; manual undo clears the corresponding
board’s solved flag. Other profiles and adventures remain unchanged.

Run `node tests/legendary-adventurers/underwater.test.cjs` with the existing
Node suites, build and touch-browser regressions. Chromium/WebKit emulation is
not a physical iPad Safari test. See the [curation plan](CONTENT_CURATION_PLAN.md)
for the revised feedback, story outline, mapping and later proposals. Evaluate
underwater gameplay before implementing robots or broader content/order changes.

### Underwater clarity follow-up (v63)

The opening states the floating-furniture problem and mission directly. The
support repair uses matching plan/current grids, with ★ marking the only stack
that changes. Two steps explain repair versus counting the whole structure;
a typed total and the existing increment buttons share the original saved
state. Check validates both parts together. No automatic total, correctness
colors, changed puzzle answers or progress reset.

## Spatial support and shared typography (v65)

The support repair now uses two matching SVG isometric models with synchronized
quarter-turn view controls. View rotation lives outside saved board/Undo state.
Only the marked stack changes; target, solution, original boards and earned
progress remain. Hidden cubes must be reasoned about; no height labels or
computed total is displayed. One numeric total field keeps raw input unchanged
until checked, including blank/incorrect entries. Older numeric board totals
and Undo snapshots still load. No new 3D dependency is used.

Story, instruction, clue and success text share body typography while retaining
responsive root sizing and title/button/emphasis hierarchy. Chapter1 uses the
latest concise approved text. Other story chapters/configurations are unchanged.
Run isometric-cubes.test.cjs with the existing suites; it checks quarter turns,
source-coordinate stability, surface occlusion, view/state separation and input
compatibility. Touch browser tests also cover model layout and shared fonts.

## Shared adventure presentation (v67)

Regular and reasoning puzzles now share navigation, headers, chapter/story
sections, panels, feedback and action placement. The puzzle engines and save
formats remain separate and unchanged. AdventureUI selects full-width layouts
from puzzle needs and moves only existing Undo/reset/check controls. Submit
buttons stay associated with their original forms, including Enter-key entry.
Standard labels are Check answer, Undo, Reset puzzle and Give me a hint;
intermediate gameplay actions keep their meaning and labels. No new Undo/reset
capabilities are added. Home, catalog and profile designs are unchanged.

Shared CSS centralizes body/chapter/button typography, spacing and feedback,
while preserving board geometry and encoded colors. Solved boards remain
readable, and supported cube-view turns remain available. Run adventure-ui
unit tests plus the existing full suites and touch-browser layout checks.
