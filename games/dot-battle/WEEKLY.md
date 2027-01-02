# Weekly Champions

[champions.js](champions.js) owns the local nickname, avatar, anonymous Firebase session and weekly rankings. The game can start and replay without waiting for Firebase. Local all-time bests are independent of weekly scores. Failed online submissions are not queued.

Weekly Champions and the results preview show saved rows immediately, including after a reload. Each board has one local storage entry tagged with the Pacific week. Expired entries are ignored and removed on access. Only server responses establish the player’s best for submissions.

Opening Weekly Champions refreshes the selected difficulty’s two modes in the background, starting with the visible mode. The other six boards warm once per page session after the selected request finishes. Tabs share pending reads and reuse loaded rows. The score screen displays cached rows immediately (or “Loading scores…” if none exist) and refreshes its board after the score submission settles. Its five leading rows and, if outside the top five, the player's own weekly rank are visible without scrolling. A new weekly best supersedes older reads for that board. The top ten appear before any extra personal rank lookup finishes. Failed refreshes leave saved rankings visible.

Each Sunday at midnight Pacific time the active board changes. Board IDs use the UTC midnight timestamp of the Monday within that Sunday–Saturday week so existing scores stay in place. The shared [Firestore rules](source/firestore.rules) enforce the current week using server time. Old weeks become inaccessible to clients. This is a logical reset, not physical deletion.

Each anonymous player has one document per week and solo mode/range at `dotWeeks/{week}/boards/{mode}-{boardRange}/scores/{uid}`. Playable ranges are 10, 20, 40 and 81. Up to 40 retains ID 50 for its boards, weekly caches and local all-time bests. Up to 81 retains board and weekly cache ID 99 and local all-time best ID 100, so records remain available without a rules change. A higher positive score can replace the stored score; saving a profile may also rewrite the three identity indexes without changing the score. The owner-only `dotProfiles/{uid}` document stores the current three indexes, Sunday-start week and successful edit count. Creating the initial profile on the first score costs no edit. Profile saves that change the name or avatar consume one of three edits per Pacific Sunday–Saturday week, enforced by Firestore server time. A transaction applies the new identity to all eight existing current-week boards and the profile together; canceled or unchanged saves use no quota. Archived weeks remain inaccessible and unchanged. Future submissions use the server profile. Profile editing requires a connection; ordinary play remains local. Keep published word and icon indexes stable and update rule bounds when appending options. Clearing browser data loses access to the previous anonymous identity. Anyone playing can read the current boards. Scores are client-reported and the rules cannot prove gameplay.

## Release

1. Verify Anonymous sign-in is enabled for [tiny-game-pals](https://console.firebase.google.com/project/tiny-game-pals/authentication/providers).
2. Follow the [shared Firebase release steps](../../firebase/README.md) and verify anonymous access before enabling PR auto-merge. Existing scores stay in place and are updated on the next successful profile edit. Deploy and verify the combined rules before merging; score writes from the old client without a profile document will be rejected until the updated client loads.

## Local checks

Use the [Firebase emulator checks](../../firebase/README.md). Localhost connects to the emulators with `?firebaseProfiles=1`. Without that flag gameplay stays local.
