# Dot Battle power-ups

In Solo Timed/Unlimited and Group Collaboration/Battle, the game picks a gap of **3, 4 or 5 questions** with equal odds. It rolls for one power-up on that question, then picks a fresh gap even if nothing appears. For example, gaps of 3 and 5 mean rolls on Q3 and Q8. Difficulty does not change the odds.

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

In Solo, the five highest qualifying rewards across the six categories count toward the score. Each category contributes at most one candidate, using the highest applicable tier or the listed priority order.

| Category | Highest qualifying reward |
| --- | --- |
| Streak (longest uninterrupted run of 5× answers) | Streak God (+50) for 16+, Streak Master (+35) for 10–15, Streak Assassin (+25) for 7–9, Streak Apprentice (+15) for 4–6, Streak Rookie (+10) for 1–3 |
| Accuracy (at least 5 correct) | Got Them All (+20) for 0 wrong, All but One (+10) for 1 wrong, All but Two (+5) for 2 wrong |
| Correct answers | Unbelievable Counter (+30) for 40+, Ultra Counter (+20) for 30–39, Mega Counter (+10) for 20–29, Super Counter (+5) for 10–19 |
| Powers collected | Delicious Banana (+20) for 8 or more, otherwise Banana Mix (+15) for all three types, otherwise Tasty Banana (+10) for 3 or more |
| Frenzy animals seen | Frenzy Friends (+10) for both, otherwise Chick Finder (+5) or Frog Finder (+5). Repeats add nothing. |
| Special achievements (priority order) | Just in Time! (+10), Slow and Steady (+10), Lucky Seven (+7) when the gameplay score contains digit 7 before end-of-round bonuses, Boom Boom! (+5) |

See [battle.js](battle.js) for scheduling and odds (`bonusGap`, `questionStage`, `choosePower`), effects (`puzzle`, `resolve`, `advance`) and bonuses (`timedRewards`).

## Group rules

Group Collaboration shares every reward and penalty across the team. Battle lasts exactly 20 puzzles, with individual scores and the shared streak, Double Score and Frenzy. No hearts, elimination or point deductions. Wrong answers reset the shared streak and freeze the responder for the next two puzzles. A Snowball Banana randomly targets any opponent for 5 seconds of active observation time, even if already frozen; collecting another refreshes that timed freeze. The two freeze types expire independently. A player may buzz only when both have expired. A normal timeout selects an unfrozen player at random and resets the shared multiplier; when all players are frozen at puzzle start, the viewing window is 3 seconds. If still all frozen at its end the puzzle is skipped, counts toward 20 and consumes one Frenzy round if active. A player whose timed freeze expires can buzz during the window. Highest actual score wins, with joint winners for ties. No end-of-round bonuses in Battle.

### Group Collaboration bonus awards

Award up to three highest-value team rewards from the Streak, Accuracy, Correct answers and Powers collected categories above (one tier per category). Animal and special achievements are reserved for individual recognition. Add up to three player awards to the shared score, with the recipient displayed on each award.

| Player award | Points | Qualification |
| --- | ---: | --- |
| 🏆 Super Teammate | 15 | Highest positive gameplay score contribution, including Double Score and Lucky Buzz; tied leaders are eligible |
| 🐸 Frog Friend | 5 | Correct frog puzzle |
| 🐥 Chick Champion | 5 | Correct chick puzzle |
| 🐥🐸 Frenzy Friends | 10 | Correct frog and chick puzzles |
| 😮 Just in Time! | 10 | Correct answer with less than 1 second left on the game clock |
| 🦄 Lucky Seven | 7 | Personal gameplay contribution contains digit 7 before bonuses |
| 🍌 Banana Super Lover | 15 | Collect at least three bananas while every other player collects zero |
| 🍀 Lucky Duck | 10 | Trigger Lucky Buzz |
| 🧁 Cupcake Monster | 5 | Correct cupcake puzzle |
| 👻 Ghostbuster | 5 | Correct ghost puzzle |
| 🦜 Copycat | 15 | Same correct number on consecutive personal turns |
| 🐌 Speedy Snail | 10 | Correct answer at least 10 seconds after buzzing, excluding pauses and rotation |
| 🦸 Comeback Hero | 5 | Correct answer after a mistake on the previous personal turn |
| 🥷 Buzz Ninja | 5 | Buzz within 1 second of puzzle appearance and answer correctly |
| 🐝 Busy Bee | 5 | Answer at least five puzzles, right or wrong |

Shuffle players uniformly once at game end. Visit them in this order, assigning each their highest-value eligible unused award, randomly choosing among equal-point candidates. Award names may not repeat, including across players. Skip players without candidates and repeat the same order until three awards have been selected or a full pass awards nothing. Super Teammate competes in the same pool; no award is guaranteed. Only actual answers earn personal achievements. Players who qualify for Frenzy Friends can also qualify for the two individual animal awards.
