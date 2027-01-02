# Dot Battle power-ups

In Solo Timed/Unlimited and Group Collaboration/Battle, the game picks a gap of **1–7 questions** with equal odds. It rolls for one power-up on that question, then picks a fresh gap even if nothing appears. For example, gaps of 1 and 7 mean rolls on Q1 and Q8. The average remains four questions; consecutive offers are possible. Difficulty does not change the odds.

A banana on **Buzz** shows the offer. Answer correctly to collect it. The game scores that answer before activating the new power. A wrong answer loses the offer and immediately ends shared Freeze, Double Score and Frenzy after applying the applicable penalty. Battle's personal freezes are independent. Different powers can overlap, and collecting the same power again refreshes its duration.

## Odds per scheduled roll

| Power | Timed / Collaboration | Solo Unlimited | Battle (2) | Battle (3) | Battle (4) |
| --- | ---: | ---: | ---: | ---: | ---: |
| ❄️ Freeze | ⅓ | 0% | 0% | 0% | 0% |
| ⛄ Snowball | 0% | 0% | 20% | 40% | 60% |
| ✨ Double Score | ⅓ | 40% | 40% | 30% | 20% |
| 🌈 Frenzy | ⅓ | 40% | 40% | 30% | 20% |
| ❤️ Extra Life | 0% | 0–20% | 0% | 0% | 0% |
| No offer | 0% | 0–20% | 0% | 0% | 0% |

Timed, Collaboration and Battle always offer a power on a scheduled roll.

### Unlimited by question number

Double Score and Frenzy stay at 40% each. The remaining 20% splits as follows when the player has **one or two lives**. At three lives, Extra Life is always 0% and no offer is always 20%.

| Question | Extra Life | No offer |
| --- | ---: | ---: |
| 1–15 | 10% | 10% |
| 16–30 | 13% | 7% |
| 31–45 | 16% | 4% |
| 46–60 | 19% | 1% |
| 61 onward | 20% | 0% |

Both correct and wrong answers count toward the next 15-question stage.

## What each power does

- **❄️ Freeze** pauses the Timed round clock for 5 seconds. The early-buzz window and Double Score timer keep running.
- **⛄ Snowball** freezes a random opponent in Battle for 5 seconds of observation time.
- **✨ Double Score** doubles correct-answer points for 8 seconds, including streak multipliers. A 5× streak earns 10 points. A mistake in Timed costs 6 seconds instead of 3. In Solo Unlimited, it costs one life plus 2 points, with a minimum score of zero. Battle never deducts points.
- **🌈 Frenzy** replaces shapes with emoji for the next 3 puzzles. Each puzzle independently picks 🐥 chick, 🐸 frog, 👻 ghost or 🧁 cupcake at 25% each. Repeats are possible.
- **❤️ Extra Life** immediately restores one life, up to three.

Freeze and Double Score use puzzle viewing time. Pausing, typing an answer and watching feedback use none of it.

## Lucky Buzz (Timed, Collaboration and Battle)

Each correct Timed, Collaboration or Battle answer has an independent 10% chance to earn **+10 extra points**. This includes late buzzes. The bonus stays at +10 even with a streak or Double Score. When a banana is earned too, it appears alongside the clover and +10 on the board. Lucky Buzz adds points immediately without taking a slot on the end-of-round bonus screen.

## Timed end-of-round bonuses

Time’s Up shows the bonus awards and total bonus only. Awards start after 300 ms, animate for 380 ms and start 400 ms apart. After the last award finishes, wait 400 ms, count the total bonus from +0 over 650 ms, then reveal See Score after another 300 ms. The result card uses the same count-up for gameplay score to final score. With reduced motion or no bonus, the action and final numbers are shown immediately.

In Solo, the five highest qualifying rewards count toward the score. Streak, accuracy, ordinary banana tiers, animal balance, and multiples each contribute at most one candidate; other achievements qualify independently.

| Category | Highest qualifying reward |
| --- | --- |
| Streak (longest uninterrupted run of 5× answers) | Streak God (+50) for 30+, Streak Master (+35) for 21–29, Streak Assassin (+25) for 13–20, Streak Apprentice (+15) for 6–12, Streak Rookie (+10) for 1–5 |
| Accuracy (at least 5 correct) | Got Them All (+40) for 0 wrong, All but One (+20) for 1 wrong, All but Two (+5) for 2 wrong |
| Powers collected | Delicious Banana (+20) for 8 or more, otherwise All Three Bananas (+15) for all three types, otherwise Tasty Banana (+10) for 3 or more |
| Frenzy animals correctly answered | Chick Finder (+5) for more chick than frog puzzles; Frog Finder (+5) for more frog than chick puzzles; Frenzy Friends (+15) for equal positive counts. |
| Consecutive bananas | Triple Freeze, Triple Frenzy, Triple Double (+30 each) for collecting three of the same type consecutively. Only collected bananas count; a different collected type breaks the run. Each award can be earned once. |
| Score multiples | Right on a Hundred (+40) for a positive multiple of 100, otherwise Multiple of Ten (+20) for a positive multiple of 10, otherwise Multiple of Five (+10) for a positive multiple of 5. |
| Other special achievements | Triple Digits (+50) when any digit appears at least three times in the gameplay score (e.g. 1211); First & Last Number (+25) when the first and last of at least two correct answers have the same count; Just in Time! (+10) for a correct answer with 0.5 seconds or less remaining on the game clock; Slow and Steady (+10), Lucky Seven (+7) when the gameplay score contains digit 7, Boom Boom! (+20) for at least 5 wrong answers. |

All score-based awards use gameplay points before end-of-round bonuses.

See [battle.js](battle.js) for scheduling and odds (`bonusGap`, `questionStage`, `choosePower`), effects (`puzzle`, `resolve`, `advance`) and bonuses (`timedRewards`).

## Observation timing

Solo Unlimited starts with 4.5, 5, 6 and 7 seconds for ranges 10, 20, 40 and 81 respectively. Reduce the window by 0.5 seconds after intervals of 15, 13, 11, 9, 7, then 5 puzzles per stage (correct and wrong answers both count). The minimum is 1, 1.5, 2.5 and 3.5 seconds respectively. Battle retains its 5-second start, 20-puzzle format and speed increase after puzzle 15, with the same difficulty-specific floors. The 3-second all-frozen Battle window is unchanged.

Timed and Collaboration use fixed early-buzz windows of 4.5, 5, 6 and 7 seconds for ranges 10, 20, 40 and 81 respectively. The window does not shrink during the game. Extra Life odds remain on independent 15-puzzle stages.

## Puzzle layouts

Every puzzle randomly chooses its count and generates a layout to match. The maximum grid sizes for counting up to 10, 20, 40 and 81 are 6×6, 7×7, 8×8 and 9×9 respectively, in every mode. Regular layouts remain available throughout. Unlocks:

- Q10: 1–3 interior gaps, keeping the perimeter complete.
- Q15: staggered columns.
- Q25: 2–3 nonadjacent perimeter gaps, including corners, keeping the interior complete.
- Q35: Z on a square grid of at least four layers, with two opposite full edges joined by one diagonal; rotations and reflections are allowed, never a complete border.
- Q45: I-shaped grid with two full outer lines and a centered rectangular middle section exactly two cells narrower; at least four total layers (two or more middle layers), within the grid limits.
- Q55: alternating long and short lines, with any positive difference and at least four layers within the grid limits. Either length can come first.

From Q25, choose uniformly among eligible unlocked layout families, keeping the count and grid limits intact. Dimensions and orientations vary when possible; shapes and Frenzy emojis use the same layouts. Solo and Collaboration use the same progression; Battle ends after Q20 so the later layouts are not reached.

## Group rules

Both Group modes wait on Get Ready until a player taps anywhere on the game screen (except Pause). The starting tap never counts as a buzz, and no game time passes while waiting.

Group Collaboration shares every reward and penalty across the team. Battle lasts exactly 20 puzzles, with individual scores and the shared streak, Double Score and Frenzy. No hearts, elimination or point deductions. Wrong answers reset the shared streak and freeze the responder for the next two puzzles. A Snowball Banana randomly targets any opponent for 5 seconds of active observation time, even if already frozen; collecting another refreshes that timed freeze. The two freeze types expire independently. A player may buzz only when both have expired. A normal timeout selects an unfrozen player at random and resets the shared multiplier; when all players are frozen at puzzle start, the viewing window is 3 seconds. If still all frozen at its end the puzzle is skipped, counts toward 20 and consumes one Frenzy round if active. A player whose timed freeze expires can buzz during the window. Highest actual score wins, with joint winners for ties. No end-of-round bonuses in Battle.

### Group Collaboration bonus awards

Award up to two highest-value team rewards from the Streak, Accuracy, ordinary banana tiers and consecutive banana achievements above. Triple awards use the team's shared collection order. Animal and special achievements are reserved for individual recognition. Add up to four individual awards, including the guaranteed Best Teammate, to the shared score. Display the winner's player group first with a crown immediately after the name, then the other awarded players in numerical order.

| Player award | Points | Qualification |
| --- | ---: | --- |
| 🏆 Best Teammate | 15 | Exactly one player: highest gameplay score contribution (including Double Score and Lucky Buzz), then fewest mistakes, most answers, fastest average active puzzle-to-submit time across all answers, then random selection among remaining ties |
| 🐸 Frog Friend | 5 | More correct frog than chick puzzles |
| 🐥 Chick Champion | 5 | More correct chick than frog puzzles |
| 🐥🐸 Frenzy Friends | 15 | Equal positive counts of correct frog and chick puzzles |
| 😮 Just in Time! | 10 | Correct answer with 0.5 seconds or less left on the game clock |
| 🦄 Lucky Seven | 7 | Personal gameplay contribution contains digit 7 before bonuses |
| 🖐️ Multiple of Five | 10 | Positive personal gameplay contribution divisible by 5, but not 10 |
| 🔟 Multiple of Ten | 20 | Positive personal gameplay contribution divisible by 10, but not 100 |
| 💯 Right on a Hundred | 40 | Positive personal gameplay contribution divisible by 100 |
| 🎰 Triple Digits | 50 | Any digit appears at least three times in personal gameplay contribution |
| 🔁 First & Last Number | 25 | First and last of at least two personal correct answers have equal counts |
| 🍌 Banana Super Lover | 15 | Collect at least three bananas while every other player collects zero |
| 🍀 Lucky Duck | 10 | Trigger Lucky Buzz |
| 🧁 Cupcake Monster | 5 | Correct cupcake puzzle |
| 👻 Ghostbuster | 5 | Correct ghost puzzle |
| ⚡ Lightning Legend | 15 | At least three correct answers in strictly under one second each, from puzzle appearance through submission, excluding pauses and rotation |
| 🐌 Speedy Snail | 10 | Correct answer at least 10 seconds after buzzing, excluding pauses and rotation |
| 🦸 Comeback Hero | 5 | Correct answer after a mistake on the previous personal turn |
| 🥷 Buzz Ninja | 5 | Buzz within 1 second of puzzle appearance and answer correctly |
| 🐝 Busy Bee | 5 | Answer at least five puzzles, right or wrong |

Select Best Teammate first, even if nobody answered. Shuffle players uniformly once at game end. Visit the other players first in that order, assigning each their highest-value eligible unused award, randomly choosing among equal-point candidates. The winner already has an award. Then repeat passes through all players in the same shuffled order until four individual awards have been selected or a full pass awards nothing. Award names may not repeat across players. Skip players without candidates; never invent unearned awards. Only actual answers earn the other personal achievements. The three frog/chick balance awards are mutually exclusive.
