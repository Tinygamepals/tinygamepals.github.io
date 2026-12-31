# Dot Battle power-ups

In Timed and Unlimited, the game picks a gap of **3, 4 or 5 questions** with equal odds. It rolls for one power-up on that question, then picks a fresh gap even if nothing appears. For example, gaps of 3 and 5 mean rolls on Q3 and Q8. Difficulty does not change the odds.

A banana on **Buzz** shows the offer. Answer correctly to collect it. The game scores that answer before activating the new power. A wrong answer loses the offer and immediately ends Freeze, Double Score and Frenzy after applying any Double Score penalty. Different powers can overlap, and collecting the same power again refreshes its duration.

## Odds per scheduled roll

| Power | Timed | Unlimited |
| --- | ---: | ---: |
| ❄️ Freeze | ⅓ | 0% |
| ✨ Double Score | ⅓ | 40% |
| 🌈 Frenzy | ⅓ | 40% |
| ❤️ Extra Life | 0% | 0–20% |
| No offer | 0% | 0–20% |

Timed always offers a power on a roll. Group uses the same odds as the matching solo mode.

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
- **✨ Double Score** doubles correct-answer points for 8 seconds, including streak multipliers. A 5× streak earns 10 points. A mistake in Timed costs 6 seconds instead of 3. In Unlimited, it costs one life plus 2 points, with a minimum score of zero.
- **🌈 Frenzy** replaces shapes with emoji for the next 3 puzzles. Each puzzle independently picks 🐥 chick, 🐸 frog, 👻 ghost or 🧁 cupcake at 25% each. Repeats are possible.
- **❤️ Extra Life** immediately restores one life, up to three.

Freeze and Double Score use puzzle viewing time. Pausing, typing an answer and watching feedback use none of it.

## Lucky Buzz (Timed only)

Each correct Timed answer has an independent 10% chance to earn **+10 extra points**. This includes late buzzes. The bonus stays at +10 even with a streak or Double Score. When a banana is earned too, it appears alongside the clover and +10 on the board. Lucky Buzz adds points immediately without taking a slot on the end-of-round bonus screen.

## Timed bonuses tied to powers

At the end of a round, the five highest qualifying rewards across all categories count toward the score. Each row below contributes at most one candidate.

| Category | Highest qualifying reward |
| --- | --- |
| Powers collected | Banana Bonanza (+20) for 8 or more, otherwise Got Them All (+15) for all three types, otherwise Banana Collector (+10) for 3 or more |
| Frenzy animals seen | Frenzy Friends (+10) for both, otherwise Chick Finder (+5) or Frog Finder (+5). Repeats add nothing. |

See [battle.js](battle.js) for scheduling and odds (`bonusGap`, `questionStage`, `choosePower`), effects (`puzzle`, `resolve`, `advance`) and bonuses (`timedRewards`).

## Streak and Group rules

Timed awards the longest uninterrupted run of 5× answers. Quick Starter earns +5 for 1–3, On Fire +15 for 4–6, Streak Master +25 for 7–9 and Streak God +35 for 10 or more.

Group Timed shares every reward and penalty across the team. Group Unlimited shares Double Score and Frenzy. An error clears both for everyone. Extra Life uses the same odds when a survivor is missing a heart. Only players missing hearts see that banana and only the responder can earn it. A timeout selects a random survivor and resets only their multiplier.
