# Firebase migration — Legendary Adventurers

## M0 — Profiles and authentication

Use Firebase Auth Email/Password in `tiny-game-pals`; the game remains on GitHub Pages. Production uses real authentication. A normalized, case-insensitive Unicode profile name (2–20 visible characters, emoji supported, trimmed) is hashed to a synthetic email. Original display name is saved in Firebase Auth. Profile names are permanent in the UI; six-digit PINs (including leading zeros) are sent directly to Firebase, never stored by the game. Registration reminds children to remember their name and PIN and choose a nickname. No rename, PIN change, logout or recovery UI.

Reuse the existing profile selector, controls, colors and spacing. Maximum three registered profiles on a device, with independent Firebase-managed persistent sessions. Switch without another PIN. Remove (×) signs out that profile without deleting its UID-scoped local progress or Firebase account. Removing the current profile selects the first remaining registered profile; removing the last returns to a fresh Guest. Create Profile appears below Guest or below the registered list; Create Profile and Log In are hidden at three profiles.

Guest exists only if no registered profiles are signed in. Creating the first profile transfers guest progress automatically. Successful login discards guest progress; failure/cancel leaves it intact. Creating additional profiles starts fresh. No warning on login.

**Production transition:** Firebase is the only production login/profile path. A single unambiguous legacy guest save is copied once; original local records are left untouched for M1. Existing family cloud records remain in the private GitHub repository, but cannot be accessed in-game in M0. Firebase profiles save locally until M1; admin permissions and admin-only features return with M1. Firestore deny-all rules remain unchanged. No dual writes. Migration must map verified Firebase UIDs rather than assume matching names.

Firebase Auth is loaded on demand, with one named SDK app per identity. The SDK stores its own sessions; the game keeps only the list of profile identities and active slot. The M0 local emulator preview at `http://localhost:PORT/games/legendary-adventurers/?firebaseProfiles=1` uses Auth emulator port 9099; normal localhost runs preserve legacy mode for CI. No production credentials are used in automated tests. A cold offline start with remembered Firebase sessions requires the SDK to be cached; M1 must verify offline startup.

## M1 — Progress, permissions and cutover

- Back up and migrate legacy family and local progress to verified Firebase UIDs; reserve/verify existing family account names and assign the three existing family UIDs admin permissions in the database. Use stronger admin credentials. No admin code or management UI after cutover.
- One Firestore document per UID per game, with each adventure containing `adventureVersion`, `lastCompletedChallengeId`, `lastResetAt`, `lastCompletedAt`, `completed` and applicable reward fields. Use device action times, not sync times. Audit nonsequential legacy credit before conversion; do not silently invent or lose stars.
- Compare local/cloud records in priority order: latest reset, higher version, completed, latest completion time. Stop at first difference; cloud wins ties. Resolve winning record against current adventure version separately: older unfinished restarts, older completed retains completion/rewards, newer saved version is never downgraded.
- Save progress locally, sync through Firestore transactions on relevant events (entry, completion, reset, retry); no journal, generation, revision, polling or background listener. Retain reset tombstones. Keep local progress when offline or a sync fails.
- Imaginary Island requires a registered profile, eight distinct completed adventures including the finale, no admin exemption. Sync permanent unlock with logical OR. Keep creator rollout separate.
- Replace GitHub submission transport, enforce owner-scoped Firestore rules and protected admin records, verify progress/rewards, cut over and remove old runtime code and revoke obsolete GitHub credentials. No new gameplay, other-game abstractions or paid services.
- Security: PINs are intentionally low entropy and unsuitable for admins. Real public registration for children needs appropriate privacy safeguards. Firebase Auth prevents duplicate synthetic emails; client-owned progress is not a competitive integrity guarantee. Do not deploy Firestore rules until M1.
