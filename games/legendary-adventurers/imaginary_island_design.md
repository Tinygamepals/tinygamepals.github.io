# ✨ Design Your Own Adventure
*Legendary Adventurers — Complete Feature Plan*

The goal is to encourage children to share their imagination, collect meaningful creative preferences, and turn selected ideas into high-quality adventures through a maximum of two interactions.

Not every submitted idea will become an adventure. However, once an idea is selected and the child completes the personalized follow-up, we commit to publishing it within a week.

# 1. 🏝️ Imaginary Island

A new, permanent island at the end of the existing world list, dedicated to adventures inspired by the player's own imagination.

## Island unlock experience

**Before unlocking**

> 🔒 **🏝️ Imaginary Island**
>
> Where your imagination comes to life.
>
> **Unlock Requirements**
>
> - ○ Complete 8 adventures — 5/8
> - ○ Complete the final adventure in the School of Forbidden Magic

**After unlocking**

> **🏝️ Imaginary Island**
>
> Where your imagination comes to life.
>

## Final unlock rules

| Requirement | Rule |
|---|---|
| Adventures completed | At least 8 distinct adventures |
| School of Forbidden Magic | Final adventure completed |
| Difficulty | Any difficulty level |
| Replay | Does not count as an additional adventure |
| Unlock persistence | Permanent once unlocked, synced to Firebase |
| Profile | Registered profile required |
| Admin | Same unlock requirements as every player |
| Island position | Last island in the world list |

The final adventure in the School of Forbidden Magic also counts toward the eight completed adventures. Both requirements must be satisfied by every profile, including admins.

**M1:** The island is always visible. Before unlocking, its description previews the creator: “Design your own adventure, choose your favorite puzzles, and bring your imagination to life!” All unlocked registered profiles see the existing creator card. Admin and regular players have the same experience. M2 adds personalized invitations and adventures.

## Inside Imaginary Island (M2)

> **🏝️ Imaginary Island**
>
> Where your imagination comes to life.

> **🩰 The Ballerina**
>
> Lily's ballet shoes lead her to a mysterious world where nothing dances quite as expected.
>
> 7 challenges · Inspired by your imagination
>
> **Play**

> **🍁 The Day It Rained Maple Syrup**
>
> A perfectly ordinary day turns into a very sticky adventure.
>
> Example of another published personal adventure
>
> **Play**

---

> **✨ Design Your Own Adventure**
>
> Every legendary adventure begins with an idea.
>
> **Create Your Adventure**

The adventure cards should reuse the existing game card styles. No new adventure card design is necessary. Regular players see only their own published adventures. Admins with last verified catalog access also see implemented Beta adventures, including offline. Published personal cards use the same star and checkpoint system as the public adventures.

# 2. Form 1 — Initial submission (M1)

The adventure name, story and all preference questions are required; other ideas are optional. Use the existing creator tiles and canonical options in `adventure-creator.js` as the authoritative choice list.

| Before | After |
|---|---|
| Unlimited favorite puzzle selections | Pick up to three |
| No story preferences | Story feel, characters, magic, surprises; up to three each |
| No length preference | Short (4–5), Classic (6–7), Epic (8–9), or Surprise me |
| No difficulty preference | Explorer, Adventurer, Expert, Legendary, or Surprise me |

Surprise me is exclusive in every group. Selecting a fourth option retains the first three. All collected preferences persist in the draft, submission and notification email. Notification also includes the authenticated profile name (username), not the PIN or UID.

# 3. Form 1 submission confirmation (M2 success screen)

Before: “Ready to send your adventure?” and “Make sure a grown-up has checked your idea.”

After: “Ready to send your adventure?” with Keep editing / Send idea.

After confirmed submission:

> ## Adventure Idea Submitted!
>
> Every legendary adventure begins with an idea!
>
> **✨ Your Adventure Journey**
>
> **✓ Step 1 — Imagine Your Adventure**
>
> You've shared your amazing idea! We carefully review adventure ideas and select some to bring to life.
>
> **🪄 Step 2 — Bring Your Story to Life**
>
> If your idea is selected, we'll invite you to answer a few more questions to make your adventure uniquely yours!
>
> **🏰 Step 3 — A Legendary Adventure Is Born**
>
> Complete Step 2, and your adventure will be ready to play within a week!
>
> Check back to see if your idea is selected, and keep sharing new ideas!
>
> Your imagination. Your adventure.

Not every submission is selected. The one-week delivery commitment begins only after a selected player completes Form 2 (M2).

# 4. Adventure idea review and selection

We review submitted ideas before committing to adventure creation.

| Selection criterion | What we look for |
|---|---|
| Originality | An imaginative or interesting premise |
| Story potential | A mystery, conflict or exciting goal |
| Puzzle potential | Opportunities for meaningful challenges |
| Entertainment | Fun characters, humor or surprises |
| Variety | Something different from existing adventures |
| Feasibility | Can be completed within nine challenges |

Children do not need to write a polished story. A short but imaginative idea can be enough.

Once an idea is selected, we prepare its personalized Form 2 before displaying the invitation. We only select as many ideas as we can realistically deliver.

# 5. Selected adventure invitation

Display selected invitations inside Imaginary Island using the creator card background. Hide the create card until all invitations are completed.

Example using Shirley's *The Ballerina*.

> ## 🎉 Your Idea Has Been Selected!
>
> **🩰 The Ballerina**
>
> Your adventure is one step closer to becoming legendary!
>
> **🪄 Bring Your Story to Life**

The invitation is personalized, visible only to the original submitter, and remains available until the follow-up is completed. It should never interrupt an active adventure or appear as a blocking popup.

Keep the Imaginary Island banner unchanged when a follow-up is available.

# 6. Form 2 — Personalized follow-up

This is dynamically created for each selected adventure. The structure stays consistent, but the story options and creative details are unique.

Below is the full example for *The Ballerina*.

## 🩰 Bring Your Adventure to Life!

Lily is locked outside her ballet classroom. Let's decide what happens next!

### 1. 📖 Which story would you love to play?

Choose your favorite storyline.

**○ A. 👻 The Secret Ghost Academy**

Lily discovers a hidden ballet school where ghosts dream of dancing like humans. Unfortunately, they're terrible at ballet and need her help.

**○ B. 🪞 The World Behind the Mirror**

Lily enters a magical mirror where reflections have lives and dreams of their own. Her reflection needs help achieving a secret dream.

**○ C. 🩰 The Runaway Ballet Shoes**

Lily's ballet shoes come alive and run away. They dream of becoming famous dancers, but their plans cause magical chaos.

**○ D. 🏆 The Mysterious Ballet Competition**

Lily discovers a secret ballet competition filled with magical creatures. Something mysterious is preventing the competition from starting.

○ 🎁 Surprise me!

### 2. 🔮 What strange thing should happen first?

Choose one.

- ○ 🩰 Ballet shoes start dancing by themselves.
- ○ 🪞 Lily's reflection moves on its own.
- ○ 🎵 Music comes from the empty classroom.
- ○ 🐾 Strange footprints appear in the hallway.
- ○ ✉️ A mysterious letter appears under the door.
- ○ 🎁 Surprise me!

### 3. 🐾 Which characters would you love to meet?

Pick 1–3 favorites! — 0/3 selected

- [ ] 🐱 A cat who knows everyone's secrets
- [ ] 🐭 A suspicious little mouse
- [ ] 👻 A friendly but clumsy ghost
- [ ] 🪞 A mischievous reflection
- [ ] 🦄 A unicorn who cannot dance
- [ ] 🦖 A dinosaur wearing a tutu
- [ ] 🩰 A mysterious new ballerina

### 4. ✨ Which magical things would you love to discover?

Pick 1–3 favorites! — 0/3 selected

- [ ] 🪞 A mirror that leads to another world
- [ ] 🩰 Shoes that dance by themselves
- [ ] 🎵 A music box that whispers secrets
- [ ] 🚪 A door that only opens when you dance
- [ ] 🎀 A ribbon that moves like a snake
- [ ] 🖼️ Pictures that change when nobody looks
- [ ] ⏳ A clock that freezes time

### 5. 😂 Which silly surprises would make you laugh?

Pick 1–3 favorites! — 0/3 selected

- [ ] 🐱 A cat pays for ballet lessons with cans of tuna.
- [ ] 👻 Ghosts are terrified of humans.
- [ ] 👑 Someone gives themselves lots of ridiculous job titles.
- [ ] 🐭 Animals give suspicious and contradictory directions.
- [ ] 🦖 Dinosaurs show up wearing tutus.
- [ ] ✨ Magical creatures struggle to do something humans find easy.

### 6. 🎭 What kind of ending would you love most?

Choose one.

- ○ 😂 So funny that I can't stop laughing.
- ○ 🤯 A surprise I never saw coming.
- ○ 💗 Someone's impossible dream comes true.
- ○ ✨ An amazing magical discovery.
- ○ 🎁 Surprise me!

### 7. 💡 Do you have any other amazing ideas?

Want to mix two stories together? Have your own character, secret or funny ending? Tell us!

*What if...*

**Submit My Ideas**

*Your legendary adventure awaits!*

## Personalized form generation rules

| Question | Generation rule |
|---|---|
| Storyline | Four distinct, short story options based on the original idea |
| Opening | Interesting events that could begin the adventure |
| Characters | Characters relevant to the adventure's world |
| Magical things | Objects, abilities or discoveries appropriate to the story |
| Silly surprises | Creative moments tailored to the child's preferred atmosphere |
| Ending | Different emotional experiences without revealing the actual ending |
| Other ideas | Unrestricted creative input |

The seven-question structure is a template, not a requirement to always include magic or humor. Up to six choice questions (the first has four story directions, with an optional Surprise me) and one optional free-text question are supported. For example, a detective adventure could ask about mysterious objects instead of magical things.

Do not repeat questions about puzzle preferences, length or difficulty from Form 1.

# 7. Form 2 submission confirmation

Once the child submits Form 2, the seven-day delivery commitment begins.

> ## ✨ Let the Magic Begin!
>
> **🩰 The Ballerina**
>
> We have everything we need to bring your adventure to life!
>
> **Check back often — your adventure will be here within a week!**

The Form 2 invitation disappears after submission.

# 8. Adventure creation

After receiving both forms, we independently complete the adventure. No further creative questionnaires are necessary.

1. **Finalize the storyline** — Combine the original idea with the child's favorite choices.
2. **Structure the adventure** — Opening, connected challenges, resolution and ending.
3. **Design the puzzles** — Follow [product guidance](PRODUCT_GUIDANCE.md) for the child's puzzle preferences, variety and puzzle contracts.
4. **Preview and approve** — Show the complete adventure and challenge designs to the owner before implementation, following [repository preview rules](../../AGENTS.md).
5. **Implement, polish and test** — Reproduce approved visual designs faithfully; review story logic, puzzle correctness, difficulty and UI.
6. **Publish the adventure** — Within seven days of Form 2 submission.

## Creative principles

- Preserve the child's original premise and creative ownership.
- Prioritize the selected storyline and explicitly written ideas.
- Treat selected characters, objects and surprises as preferences, not mandatory ingredients.
- Keep the central conflict clear and connect puzzles naturally to the story.
- Preserve the surprise by not revealing the final twist or punchline in Form 2.
- Reuse existing puzzle contracts and game UI styles wherever possible.
- Credit the actual child creator after the final ending story using their exact submitted username, including spaces and emojis; never shorten it or use a generic player credit.

# 9. Published adventure and visibility

No separate published adventure notification.

Every personal adventure must link to a Firebase submission. It is Beta until that submission is published with the matching adventure ID. The Beta label sits in the existing card cover; online admins can open it to Publish. It disappears once published without changing the card height. The creator sees only published adventures; no redeploy is needed. Cache the last verified publication per profile for offline play. Missing/unknown status is hidden from the creator. Manual Firebase status changes can return an adventure to Beta without deleting progress.

| Content | Player | Admin |
|---|---|---|
| Own published adventures | Visible | Visible |
| Implemented, not published (Beta) | Hidden | Visible |
| Other players' personal adventures | Hidden | Visible |
| Own selected idea invitations | Visible | Visible |
| Other players' invitations | Hidden | Hidden |
| Design Your Own Adventure card | After unlocking, without selected invitations | After unlocking, without selected invitations |

Personal adventures should be associated with the player's persistent identity, not just their display name or current device.

For now, there is no public community adventure gallery, sharing feature or browsing other children's submissions.

# 10. Submission lifecycle

**Submitted** (Form 1 completed)

↓

**Review and Selection** (No delivery commitment yet)

- **Selected** — Form 2 invitation
  - ↓ **In Creation** — Form 2 completed; seven-day commitment begins
  - ↓ **Published** — Ready to play in Imaginary Island!
- **Not Selected** — No creation commitment

| Internal status | Game behavior |
|---|---|
| Submitted | Show initial confirmation |
| Selected | Show personalized Form 2 invitation inside Imaginary Island |
| In creation | Remove invitation; implemented adventure is admin-only Beta |
| Published | Show adventure in Imaginary Island adventure list |
| Not selected | No invitation or delivery promise |

Internal review statuses do not need to be displayed to children.

# 11. Submission limits and common rules

| Rule | Specification |
|---|---|
| Form 1 questions | 10 |
| Form 2 questions | Up to 7, personalized |
| Maximum interactions | 2 |
| Multiple-choice limit | 3 favorites per question |
| Selection counter | Visible, e.g. 2 of 3 selected |
| Surprise me | Exclusive choice wherever offered |
| Short adventure | 4–5 challenges |
| Classic adventure | 6–7 challenges |
| Epic adventure | 8–9 challenges |
| Maximum adventure length | 9 challenges |
| Difficulty preference | Guides puzzle design without removing the existing four difficulty levels |
| Delivery commitment | Within 7 days of Form 2 submission |
| Guaranteed creation | Only selected ideas with completed Form 2 |

Both forms require at least one selection per choice question before submission (UI validation only). Multi-select allows one to three choices. A fourth ordinary selection leaves the first three unchanged; selected options can always be deselected. Where offered, Surprise me! is exclusive. Other ideas remain optional.

## Managing submission volume

Each registered profile may submit one new idea per Pacific calendar day and three per Sunday–Saturday Pacific week. Firebase enforces both limits atomically with Form 1 creation; Form 2 is exempt. Existing submissions count.

When limited, replace the create card with the same cream invitation-card style, without artwork or a button:

> **🌱 Give Your Idea Time to Grow!**
>
> You've shared an adventure idea today. Come back tomorrow!

At the weekly limit, use “You've shared 3 adventure ideas this week. Come back next week!” instead. Weekly takes precedence. Selected invitations still take priority; allow pending delivery reconciliation without consuming another slot.


# 12. Overall experience

1. **Play Legendary Adventurers** — Complete at least eight distinct adventures and finish the final adventure in the School of Forbidden Magic.
2. **Unlock Imaginary Island** — Discover a new island dedicated to your imagination.
3. **Share your idea** — Complete Form 1.
4. **Get selected** — A personalized invitation appears inside Imaginary Island.
5. **Bring your story to life** — Complete Form 2 and help shape your adventure.
6. **Play your own adventure** — Your adventure appears in Imaginary Island within a week.

The most important design principle is that **children feel like adventure creators, not questionnaire respondents**. Being selected should feel exciting, the follow-up should feel creative, and seeing their finished adventure should feel rewarding.

# 13. Owner workflow

Use an authenticated Cloud Shell in the repository checkout; the browser never receives administrative credentials. The first-form email contains the authenticated profile name and opaque `submission_reference`. Firebase is the source of truth, including when email delivery fails.

1. Install the Admin SDK in the checkout if needed: `npm install --no-save --no-package-lock firebase-admin`. Use application default credentials with administrative access to `tiny-game-pals`.
2. Review the submitted idea: `node scripts/select_adventure_idea.cjs read idea-<24hex>`. Give ChatGPT the story and preferences, not account credentials. Ask it to draft the personalized form in the JSON structure below. Save it outside the repository.
3. When ready to commit to the one-week delivery after Form 2, run `node scripts/select_adventure_idea.cjs select /tmp/follow-up.json`. This finds exactly one original reference and updates it in a transaction. Only a submitted idea may be selected.
4. The owner sees the invitation when returning to the list. Completed choices are saved to Firebase and notified via the same Formspree endpoint, with username/reference and readable answers; check the database with the same `read` command if an email does not arrive.
5. After Form 2, build the adventure using usual game content modules and register it in `adventure-content.js` and `index.html`. Set `ownerUid` and `submissionRef` to the exact UID and submission reference from the read command. Use a new stable numeric ID, never a retired ID. Keep real profile names, personal information, private questionnaire content and credentials out of the public repository. The owner UID and published story are publicly inspectable in static assets; this feature filters normal gameplay rather than providing confidential content storage.
6. Once deployed, test the Beta in an admin profile. Select Publish on its card to release it to the creator. The Cloud Shell `published <ref> <adventure-id>` command remains an alternative. The first rollout requires deploying the adjacent Firestore rules before merging.

Example input (synthetic reference, replace it with the email reference; add relevant questions as needed):

```json
{
  "submissionRef": "idea-00112233445566778899aabb",
  "followUpForm": {
    "intro": "A magical castle has appeared in the clouds. What happens next?",
    "questions": [
      {
        "key": "story",
        "question": "Which story would you love to play?",
        "max": 1,
        "options": [
          {"id": "a", "icon": "🌈", "label": "The Rainbow Door", "description": "A rainbow opens a mysterious doorway."},
          {"id": "b", "icon": "🐉", "label": "The Lost Dragon", "description": "A tiny dragon searches for its home."},
          {"id": "c", "icon": "👻", "label": "The Ghost Library", "description": "Friendly ghosts need help finding a lost book."},
          {"id": "d", "icon": "🪄", "label": "The Floating Castle", "description": "An unusual spell sends the castle drifting away."},
          {"id": "surprise", "icon": "🎁", "label": "Surprise me!"}
        ]
      },
      {
        "key": "characters",
        "question": "Who would you love to meet?",
        "max": 3,
        "options": [
          {"id": "cat", "icon": "🐱", "label": "A talking cat"},
          {"id": "ghost", "icon": "👻", "label": "A friendly ghost"},
          {"id": "dragon", "icon": "🐉", "label": "A tiny dragon"},
          {"id": "surprise", "icon": "🎁", "label": "Surprise me!"}
        ]
      }
    ],
    "extrasPrompt": "Have your own character, secret or funny ending? Tell us!"
  }
}
```

Deploy the [combined Firestore rules](../../firebase/README.md) to the existing Firebase project before merging the M2 client. The rules allow only a signed-in owner to query selected invitations and complete their own selected form with bounded valid answers; the Admin SDK performs selection and can also publish. Existing Form 1 records without a status are treated as submitted, so no migration is needed.
