# Fun-first review — first increment (v51)

## Scope and guardrails

Reviewed the runtime catalog and adapter chain (Generator → Solo → Variety → Reasoning/Escape/Arithmetic), not just the original campaign text: 42 adventures, 149 checkpoints. Considered the generated controls, validation, requested hints and whole-adventure sequences. Entertainment rankings below are design judgments, not measured child play-test results.

Keep stable scene IDs, linear progression, profiles, seeds, existing completions, one star per checkpoint and free retries. Do not introduce branching, inventory, separate challenge modes or difficulty quotas. Original campaign definitions remain intact. This increment changes five existing checkpoints; enjoyable experiments and spatial puzzles stay intact.

## Priority 0: answer leakage

| Finding | First-increment action |
| --- | --- |
| Bronze Door gave the full code as visible digits | Two separately mirrored plaques; infer normal digits and combine using the Moon/Sun frame order. Static drawings, whole-code submission. |
| Rainbow Icing supplied the final row to copy | Show a starting tray and two spells. Predict the reverse-and-recolor result. All four color buttons remain available; no correct-prefix feedback. |
| Golden Mask used a signed identity confession | Match mask evidence to clothing and writing materials. Preserve the original culprit and easy story beat. |
| Layer hint implied the picture changes after a tap | Explicitly explain mental removal; keep the complete diagram fixed. |

No blanket removal of feedback: hidden-weight scales still report actual submitted weighings, circuits show real ports/connectivity, jugs show quantities, robots show movement and collisions, and resource puzzles show current supplies. Those are essential experimental consequences. Scale candidate sets remain internal. Magic squares do not label correct editable cells; memory and code inputs do not reveal correct prefixes. Full plans remain checked on submission. No artificial cooldowns or retry penalties.

Early icing hints identify the difference between changing positions and changing colors, without giving the transformed row. Mirror hints suggest a spatial operation, never decoded digits. Existing strategy-only hint policy continues to ignore answer-bearing legacy hints.

## Ten weakest candidates, ranked by expected gain relative to effort

| Rank | Existing challenge | Concern | Targeted proposal | Gain / effort | Status |
| --- | --- | --- | --- | --- | --- |
| 1 | Luggage Parade — Coral Express | Timetable bookkeeping after three reasoning tasks | Repair the luggage lift with existing seeded circuit tiles | High / small | Implemented |
| 2 | Rainbow Icing — Cloud Bakery | Copying a visible sequence | Predict a reversed and recolored icing tray | High / small | Implemented |
| 3 | Bronze Door — Midnight Castle | Code copying gives away the answer | Decode two mirrored plaques with a frame-order clue | High / moderate | Implemented |
| 4 | Golden Mask — Wizard finale | Confession removes discovery | Compare visual evidence in the story; keep this short | High / small | Implemented |
| 5 | Welcome Procession — Four Gate Festival | Another date sort after two abstract tasks | Illustrated balancing parade, standing or seated | High / small | Implemented |
| 6 | Star Chart Lock — Starlight Observatory | Another code in a dense abstract sequence | Short constellation observation using an existing visual engine | Medium / moderate | Deferred |
| 7 | Workshop Number Lock — Clockwork City | Another formal numeric task in a demanding sequence | A playful existing mechanical experiment | Medium / moderate | Deferred |
| 8 | Scattered Dream Pages — Lost Dreams Library | Repeated number-order recall | Visual bookmark observation instead of another list | Medium / moderate | Deferred |
| 9 | Hotel’s Signposts — carpet-clue follow-up | Routine date sorting; weaker story connection | A spatial signpost interpretation using existing components | Medium / moderate | Deferred |
| 10 | Two Glowing Portals — Midnight Castle | Obvious moral choice with a single expected response | An expressive homecoming choice with several valid responses | Medium / small | Deferred |

Retain occasional date sorting and recall, including Oliver’s keepsakes. Do not erase a mechanic entirely just because another use is repetitive. Deferred ideas require their own solvability and interaction checks before activation.

## Adventure pacing

- **Midnight Castle:** previously opened with code copying → word recall → routine number work, with obvious choices later. The first task now offers spatial discovery. Keep the movement break and familiar memory puzzle; defer changing its finale.
- **Cloud Bakery:** arithmetic → expression → ingredient equations → copied icing. The icing is now a small transformation puzzle, followed by the friendly picnic ending. The remaining three numeric tasks are a future pacing concern, not a reason to increase calculation size.
- **Coral Express:** ticket optimization → scored route → liar deduction → timetable calculations. Replace the last calculation with hands-on circuit experimentation before the farewell.
- **Clockwork City:** arithmetic → six-layer planning → expression → liar deduction is a long demanding stretch. Retain its successful layers and balancing finale; prioritize a mechanical break in a later increment.
- **Starlight Observatory:** magic square → large shape construction → code → fraction expression is another abstract cluster. Preserve the liked shape construction; prioritize a short observation task later.

Four Gate Festival now finishes deduction → side-view observation → physical balance. Difficulty labels remain the existing shared vocabulary. Easier moments are intentional pacing, not inferior puzzles.

## Validation and limits

Automated checks cover generated instances, valid and invalid submissions, complete-plan validation, seed stability, unchanged legacy credit, profile isolation, refresh persistence, free retries, timers and navigation. Existing suites cover the retained scale, jug, robot, circuit, magic-square, memory and layer behavior. New mirror/icing/circuit generation is checked across 100 seeds.

Browser regression checks include Chromium and WebKit touch input, with the five changed checkpoints also exercised at 768 × 1024. This is tablet-size headless emulation, **not testing on a physical iPad or iPad Safari**. Real-device testing and child play-testing remain useful follow-up evidence; do not claim either was performed here.
