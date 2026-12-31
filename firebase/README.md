# Shared Firebase setup

[client.js](client.js) supplies the public web configuration and lazy SDK imports. Keep session names, authentication choices, data and UI in each game. Only the browser client is copied from this directory into Pages.

Firestore deploys one complete ruleset. [build.cjs](build.cjs) combines [ownership and Pacific week helpers](shared.rules) with the rules for [Adventurers](../games/legendary-adventurers/source/firestore.rules) and [Dot Battle](../games/dot-battle/source/firestore.rules). Edit the source files. Never deploy a fragment separately. Register new game fragments explicitly in the build and update CI scope and emulator checks.

## Test from the repository root

Use Node 22 and Java 21 with the pinned Firebase CLI. No production account is required.

```sh
node firebase/build.cjs
npx --yes firebase-tools@14.27.0 emulators:exec --only auth,firestore --project demo-weekly --config firebase/firebase.json "node tests/dot-battle/weekly.cjs"
```

For an interactive local session replace `emulators:exec` with `emulators:start` and omit the test command. The local game flag is `?firebaseProfiles=1`.

## Release

Before merging a database change, generate and review the complete local rules against the production rules. Resolve any untracked production changes first. Use an authorized Firebase CLI account to deploy only Firestore rules from the repository root. The predeploy hook rebuilds the generated file.

```sh
node firebase/build.cjs
firebase deploy --only firestore:rules --project tiny-game-pals --config firebase/firebase.json
```

Verify the affected games’ permissions before enabling auto-merge. See [Dot Battle prerequisites](../games/dot-battle/WEEKLY.md) and [Adventurers rollout](../games/legendary-adventurers/firebase_migration_design.md).
