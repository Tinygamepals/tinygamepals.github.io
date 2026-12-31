# Weekly Champions

[champions.js](champions.js) owns the local nickname, avatar, anonymous Firebase session and weekly rankings. The game can start and replay without waiting for Firebase. Local all-time bests are independent of weekly scores. Failed online submissions are not queued.

Each Monday at 00:00 America/Los_Angeles the active board changes. The key is the UTC midnight timestamp in milliseconds of that Monday’s calendar date. The shared [Firestore rules](../legendary-adventurers/firestore.rules) enforce the current week using server time. Old weeks become inaccessible to clients. This is a logical reset, not physical deletion.

Each anonymous player has one document per week and solo mode/range at `dotWeeks/{week}/boards/{mode}-{max}/scores/{uid}`. Ranges are 10, 20, 50 and 99. Only a higher positive score can replace the stored score and three profile indexes. Keep published word and icon indexes stable and update rule bounds when appending options. Clearing browser data loses access to the previous anonymous identity. Anyone playing can read the current boards. Scores are client-reported and the rules cannot prove gameplay.

## Release

1. Verify Anonymous sign-in is enabled for [tiny-game-pals](https://console.firebase.google.com/project/tiny-game-pals/authentication/providers).
2. Review the shared rules against production and deploy from the repository root with an authorized Firebase CLI account.

   ```sh
   firebase deploy --only firestore:rules --project tiny-game-pals --config games/legendary-adventurers/firebase.json
   ```

3. Verify anonymous access before enabling PR auto-merge. No existing player data needs migration.

## Local checks

Run `firebase emulators:start --only auth,firestore --project demo-weekly --config games/legendary-adventurers/firebase.json` from the repository root. Localhost uses the emulators only with `?firebaseProfiles=1`. Without the flag, gameplay stays local. To check the rules run `node tests/dot-battle/weekly.cjs` with both emulators running.
