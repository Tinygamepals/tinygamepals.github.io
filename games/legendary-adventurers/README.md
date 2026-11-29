# Legendary Adventurers

Play: https://euv921.github.io/EUVDBD/games/legendary-adventurers/

A cooperative, buildless browser adventure adapted from the supplied
`legendary-adventurers-codex.zip`. One child can play alone, or family members
can share one device. Designed for first/third graders who know multiplication
and division; reading together is recommended. Optional Read aloud uses the
device's English speech synthesis, initiated only by a button tap. There is
no background audio, cloud AI, account, analytics, camera, or network service.

## What is playable

The front page features your current adventure, its rating and progress, plus
exactly two main actions: Start new journey / Continue your journey, and Choose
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
Hints, retries, answers, and
a repair/bypass are free. Physical tasks allow seated, drawn, and solo versions.
There is no real-time timer or loss of health/stars.

Use **Load the supplied story progress** in the home page’s grown-up disclosure
to import the supplied snapshot. Replacing existing progress requires confirmation.
It preserves all seven completed outcomes (73 stars) and academy rounds 1–6
(15 stars), opening round 7 with the Phoenix's first two hints already shown.
The leading-zero solution remains a string. The snapshot includes 26 students,
ten spells, five abilities, four classrooms, and the golden feather. Historical
health/energy/power/time are journal notes, not live penalties or countdowns.

The academy continuation awards 3 + 3 + 2 + 2 = 10 remaining stars. Finishing
reaches 25 academy / 98 overall stars, 30 students, twelve spells, six abilities,
and the rescued headmaster. Completion and rewards are idempotent. Replaying
one world resets only that world's ledger and challenges after confirmation.

## Ten new original adventures

The original eight worlds and their saved puzzle seeds remain unchanged.
Ten new five-challenge adventures add 155 available stars, bringing the library
to 18 adventures and 253 stars. The original imported story still has 88 earned
stars and can finish its original eight-world collection at 98.

| Adventure | Rating | Stars |
| --- | --- | --- |
| The Moonbase Mail Run | Explorer | 10 |
| The Firefly Forest | Explorer | 10 |
| The Penguin Post Office | Explorer | 10 |
| The Pirate Map of Kindness | Adventurer | 15 |
| The Dinosaur Valley Rescue | Adventurer | 15 |
| The Cloud Bakery | Adventurer | 15 |
| The Clockwork City | Expert 🔥 | 20 |
| The Coral Express | Expert 🔥 | 20 |
| The Library of Lost Dreams | Expert 🔥 | 20 |
| The Starlight Observatory | Legendary 🔥🔥 | 20 |

These worlds are new original fiction, not recovered chat history. They use
shared validated puzzle rules with themed story scenes, memory banks, and
whole-number math templates. Fresh runs vary questions and layouts. The final
observatory includes an expert fractional make-24 challenge with free hints
and a repair option. All worlds can be played solo or together. New math
prompts and their answers are checked independently across 100 run seeds.

## Fresh puzzles on new playthroughs

New worlds and **New playthrough** generate local puzzle variations: math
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
it is not seeded from a child's name. New playthrough resets only that world's
stars/progress after confirmation. It is also available before the ending.

Existing started worlds migrate to classic mode. The supplied Phoenix snapshot
also stays classic, preserving its code and two revealed hints. To get fresh
puzzles in one of these worlds, use New playthrough. Unstarted worlds generate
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
continuation, wrong answers, reloads, hints, repairs, replay/reset, two-action home, separate adventure catalog, ratings, route changes,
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

## Optional Math Kangaroo-inspired rooms

The Wonder Workshop adds 24 optional original, interactive rooms. Open
**Choose a different adventure → Optional puzzle rooms**, or use the link in
any adventure journal. Direct link: `#bonus`. Nothing gates the main story,
changes campaign ratings/stars, rerolls a saved puzzle, or replaces Phoenix.
The front page still has exactly its two main journey buttons.

The uploaded pack is preserved byte for byte in `reference/kangaroo/`:
[INTEGRATION.md](reference/kangaroo/INTEGRATION.md),
[PUZZLE_INSPIRATION.md](reference/kangaroo/PUZZLE_INSPIRATION.md),
[BONUS_PUZZLES.json](reference/kangaroo/BONUS_PUZZLES.json),
[ADVANCED_DESIGN.md](reference/kangaroo/ADVANCED_DESIGN.md), and
[ADVANCED_PUZZLES.json](reference/kangaroo/ADVANCED_PUZZLES.json).
Its question numbers are provenance only. No workbook questions or artwork were
copied. These rooms are not an official Math Kangaroo product.

Explorer and Adventurer offer reconstruction, mirrors, views, routes, trades,
balances and transformations. Expert adds reverse operations, repeating cycles,
assignment, small resource optimization, subsets, Latin grids and set deduction.
Legendary adds folded-hole reasoning, minimum graph coloring, longest domino
trails and constrained garden partitioning. Tier filters are optional thinking
levels, the same labels used for adventures. Each room suggests
a hands-on helper role and a reasoning role; solo players can do both.

Controls use taps and keyboard buttons rather than requiring dragging. Symbols
have text or shape labels. All rooms have Undo, Reset, two progressive hints,
and a guided board plus reasoning explanation. Reset clears that room's hints
and board; Undo reverses the last board change. A guide does not automatically
claim a solve: check the idea to restore the room. Alternative valid solutions
count, including color renamings, both optimal stone trails, and exact covers.
The clock requires exactly 90 forward minutes, not an extra full revolution.

The raw specifications live in `bonus-pack.js`. `bonus-registry.js` merges by
stable ID, adds original UI instructions/roles, and only enables bounded instances
with a deterministic proof and validated solutions. It adds certified entries to
`AdventureContent.bonusPuzzles` without changing `campaigns`. Unknown IDs,
conflicting definitions, unsupported adapters, unsatisfiable and ambiguous
single-answer instances are rejected or disabled. Future adventures can use
this registry; new rules require an adapter and tests before release. The
source crystal-reactor hint suggesting 14 was misleading: no valid triple uses
14. The playable hint instead suggests looking for a pair totaling 13 with 11.
Original source files remain unchanged, including their historical hints.

`bonus-engine.js` implements transformations, exact-cover/congruence checks,
right/down path search, orientation-aware robot BFS, overlap order, reachable
resource inventories, reversible swaps, minimum coloring search, maximum domino
trail search, folds, constraint permutations, subset enumeration and Latin-grid
search. Example answers are not treated as the only accepted solutions.
`bonus-app.js` renders original DOM/SVG artwork and independent room sessions.
`legendary-adventurers-bonus-v1` stores board/undo/hints/guidance/room completion
locally; it never writes the campaign key. Malformed bonus sessions are ignored.
Blocked storage permits in-memory play with a notice.

Additional checks:

```sh
node tests/legendary-adventurers/bonus.test.cjs
node tests/legendary-adventurers/bonus-app.test.cjs
GAME_BROWSER=chromium python -m unittest discover -s tests/legendary-adventurers -p 'test_bonus_mobile.py' -v
GAME_BROWSER=webkit python -m unittest discover -s tests/legendary-adventurers -p 'test_bonus_mobile.py' -v
```

The mobile suite runs all 24 room controls at touch viewport size: action, undo,
reset, progressive hints, guided solve, reload, tier filters, layout at
320/390/768 px, and unchanged Phoenix progress. GitHub Actions installs the
browser test dependencies. The game itself still has no runtime dependency,
AI/API account, analytics, or external service. The supplied bonus layouts are
fixed validated instances; existing campaign procedural generation is unchanged.
