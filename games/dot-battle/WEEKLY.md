# Weekly Champions

[champions.js](champions.js) owns the local nickname, avatar, anonymous Firebase session and weekly rankings. The game can start and replay without waiting for Firebase. Local all-time bests are independent of weekly scores. Failed online submissions are not queued.

Opening Weekly Champions loads all eight boards in parallel once per page session. The score screen alone loads only the current board. The results preview and the full board share the same rankings. A new weekly best refreshes only that board. Reloading the page picks up other players’ recent scores.

Each Sunday at midnight Pacific time the active board changes. Board IDs use the UTC midnight timestamp of the Monday within that Sunday–Saturday week so existing scores stay in place. The shared [Firestore rules](source/firestore.rules) enforce the current week using server time. Old weeks become inaccessible to clients. This is a logical reset, not physical deletion.

Each anonymous player has one document per week and solo mode/range at `dotWeeks/{week}/boards/{mode}-{max}/scores/{uid}`. Ranges are 10, 20, 50 and 99. Only a higher positive score can replace the stored score and three profile indexes. Keep published word and icon indexes stable and update rule bounds when appending options. Clearing browser data loses access to the previous anonymous identity. Anyone playing can read the current boards. Scores are client-reported and the rules cannot prove gameplay.

## Release

1. Verify Anonymous sign-in is enabled for [tiny-game-pals](https://console.firebase.google.com/project/tiny-game-pals/authentication/providers).
2. Follow the [shared Firebase release steps](../../firebase/README.md) and verify anonymous access before enabling PR auto-merge. No existing player data needs migration.

## Local checks

Use the [Firebase emulator checks](../../firebase/README.md). Localhost connects to the emulators with `?firebaseProfiles=1`. Without that flag gameplay stays local.
