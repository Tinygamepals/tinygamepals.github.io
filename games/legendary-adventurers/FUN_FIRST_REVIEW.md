> Archived design reference. Current runtime, persistence, scope and release requirements are in [ARCHITECTURE.md](ARCHITECTURE.md) and AGENTS.md. Historical migration requirements and implementation sequences below are superseded by P0. Remaining content work stays paused.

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

## Small follow-up (v53) — pause for child play feedback

Only two checkpoints change in this increment:

- **Golden Mask (8:wizard):** keep the existing choice UI and Professor Quill
  ending. Add Dr Finch and a three-person notebook. Golden feathers match Quill
  and Finch; violet ink matches Quill and Moss. Only both traces together identify
  Quill. All suspects remain selectable; hints suggest combining evidence without
  naming or eliminating anyone. Reuse the existing table and choice controls.
- **Two Glowing Portals (3:portal):** the homeward portal is already open. Choose
  a paper-star shower, squeaky trumpets or ghost footprints to welcome the family.
  All three are valid, using the existing reflection-choice UI. The same checkpoint,
  star and homecoming remain. This gives the castle a short creative ending after
  its reasoning, recall and physical activities; it does not branch progression.

### Individual decisions on the five deferred proposals

| Candidate | Decision in this increment | Reason |
| --- | --- | --- |
| Star Chart Lock | Keep | Its complete-code deduction is sound and gives a different task from the preceding tiling. Replacing it with another spatial widget has no clear benefit without child feedback. The observatory remains a pacing concern to observe. |
| Workshop Number Lock | Keep | Make-a-target expressions retain experimentation and multiple valid solutions. Clockwork City already includes layers, liar deduction and a physical finale. Monitor the demanding stretch rather than replacing a working lock speculatively. |
| Scattered Dream Pages | Keep | This is the only recall task in its adventure, between mirror reading and liar deduction. Children may enjoy that change of pace. Wait for feedback on the six-number recall before changing it. |
| Hotel’s Signposts | Keep | Only two date-sorting checkpoints remain in the entire catalog. This one follows spatial layer planning, so its mechanic differs from its neighbors. The weak story connection alone does not justify another replacement yet. |
| Two Glowing Portals | Implement the creative welcome | A clear small benefit: remove a foregone moral answer and add playful expression at the ending using existing controls, without adding another reasoning demand. |

These decisions replace the earlier blanket “weakest” ranking with a more
selective assessment; they are still design judgments, not child-test findings.

### Mechanic and pacing check

Runtime inventory at v53: four circuit-repair checkpoints out of 149
(22:robot-rescue-followup-1, 8:circuit, 33:tower-network-followup-1, 16:luggage).
None are adjacent within the same adventure. Keep Luggage Parade; add no circuits
in this increment. There are seven recall checkpoints and two date sorts. These
counts are descriptive, not quotas: context, actual constraints and children's
responses matter more than equalizing totals. Keep Welcome Procession and other
physical/creative breaks. Do not make every challenge demanding.

The original natural-feedback and full-submission rules remain in force. No
storage/schema changes, new modes, progression changes or automatic deductions.
Existing profiles, seeds, partial positions, hints and earned credit remain.
Validation includes independent single-clue ambiguity checks, combined-clue
uniqueness, every creative option, wrong-answer retry, refresh, legacy credit and
profile isolation, alongside the existing regression/build suites. Touch checks
use Chromium/WebKit, including tablet-size emulation; physical iPad Safari remains
unverified.

**Pause major content changes after this increment until the children have
played and provided feedback.** Keep the remaining candidates as observations,
not an automatic implementation queue. Bug fixes may continue as needed.
