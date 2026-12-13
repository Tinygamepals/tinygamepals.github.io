# Family progress sync — production rollout

## Current release

Production sync is **enabled** in `games/legendary-adventurers/cloud-progress-config.js` for the three provisioned permanent profiles. Guest gameplay remains local. The owner reports that offline provisioning, production repository initialization, record verification and upload of the verified ciphertext configuration are complete. This release preserves those envelopes, profile mappings and existing records; it does not initialize or replace them again.

On December 13, 2026, the owner explicitly authorized activation and waived disposable-repository CORS/preflight testing and physical iPhone/iPad verification, including device unlock benchmarking. Those checks were **not performed**, and the waiver is not evidence of browser or physical-device compatibility. Repository/token scope and initial star totals were verified through the owner-operated process, not independently accessed by the assistant.

Automated verification continues to use synthetic credentials, identities and intercepted GitHub Contents responses. Ordinary browser regression tests receive a disabled configuration from their loopback test server; they never load production credential envelopes. The actual production build retains the enabled configuration. Only Legendary Adventurers is integrated. The pinned API version remains `2022-11-28`.

## Owner-only prerequisites

1. Create a dedicated **private** `Tinygamepals/game-progress` repository, initialized on `main`. Keep Pages, Actions and executable code off. Do not store other confidential data there.
2. In the owner's GitHub settings, create a fine-grained PAT scoped **only** to that repository, Contents read/write and the automatically required Metadata permission. Use an appropriate expiration and obtain any required organization approval. Verify scope in settings; never test access by writing to the public game repository.
3. Keep independent, latest exports from each relevant device. Do not upload these exports, PINs or the token to this public repo, a PR, issue, chat or screenshots. Earlier backup totals are not assumed current.
4. Explicitly accept the deployment risk: four-digit PIN wrapping is publicly recoverable, particularly because the existing public PIN verifiers enable cheap guessing. Treat the wrapped credential as compromised in the threat model. A private repo is not per-profile authentication and the token can mutate every file/history it permits. If this risk is unacceptable, keep sync disabled or choose a separately approved device-local-token/high-entropy-passphrase approach.

## Offline provisioning

Run locally with Node 22+ in a real terminal:

```
node scripts/provision_family_sync.cjs
```

The utility performs no network requests and accepts no token/PIN command-line arguments. It reads the token and existing PINs with hidden input, checks each PIN against the current account registry, and uses fresh salts/IVs with PBKDF2-SHA256 (600,000 iterations) and AES-256-GCM. Canonical authenticated data is the JSON array `[1, credentialVersion, game, opaqueProfileId, owner, repo, branch]`, encoded as UTF-8. Leading-zero PINs remain strings.

Choose normal adventure-version reset semantics or **explicit** preserve-valid-scene-ID recovery. Multiple exports for one person require explicit union consent: reset order cannot be inferred. Review the dry-run current adventure IDs, versions, completed scene IDs, totals and dropped IDs. Explicitly approve an empty profile when appropriate. No puzzle inputs or names enter the cloud records.

Output must be a new private directory **outside the repository**. Press Enter at that prompt to use `~/tinygamepals-progress-private`. Files are created with restrictive permissions where supported:

- `cloud-progress-config.json` and `.js`: ciphertext configuration, still `enabled:false`.
- Three `<opaque-id>.json` credit-only initial records (setup only).

Initialize them locally with `node scripts/initialize_family_sync.cjs /absolute/path/to/the/private-output-directory`. Re-enter the three PINs at masked prompts; this decrypts the already wrapped token in memory, so no token argument or second plaintext token file is needed. Review the star totals and type `INITIALIZE`. The utility verifies the repository is private and correctly named, preflights all three paths, creates only missing files, and verifies exact contents and star counts by GET. It refuses to overwrite any different existing record. A partial initialization is safe to rerun: matching records are read back, not rewritten. It never writes to the public game repository. The local outputs `verification.json` and `cloud-progress-config.verified.disabled.js` prepare the production configuration with sync still disabled. Do not publish the ciphertext configuration until the remaining rollout gate is complete. Initial cloud state is authoritative; additional pre-cloud credit needs a reviewed import, not an automatic snapshot union.

## Rollout decision and remaining verification

The owner has completed the owner-only setup and explicitly approved production activation in PR #125. The disposable-repository and physical-device checks below were waived for this rollout; they remain useful follow-up checks, not activation prerequisites:

- Real HTTPS CORS/preflight and GET/PUT using a disposable private repo/token on Safari/iOS and Chromium, with any alternate destination confined to a temporary local-only transport build.
- PIN unlock performance, session expiry, reload, new tabs, switching and logout on the family's physical iPhone/iPad.

Production destination validation, token restrictions, PIN/session handling and GitHub scanning/push protection remain unchanged. Never suppress security controls or loosen allowed destinations. If GitHub rejects or revokes the credential, disable sync and retain local play. Keep independent exports and the local provisioning verification report.

The offline provisioner performs no network requests; the initializer is an explicit owner-operated step. Do not repeat provisioning or initialization for this activation. The assistant must not request or receive the real PAT or PINs in chat. Future rotations retain the existing masked local workflow and require a configuration cache-version bump.

## Runtime contract

- Only completion credit is uploaded: schema/game/opaque identity, monotonic catalog compatibility integer, informational revision, profile/adventure generation epochs, adventure versions and scene IDs. No seed, puzzle answers, Undo state, profile names or navigation are sent.
- Every PUT includes the last file blob SHA. Conflicts re-read and merge completion operations. Ambiguous commits are read back. Routine 404s never create records. Requests pin HTTPS host/repository/path/branch, disable redirects, omit ambient credentials and do not use private raw URLs or proxies.
- Completions are journaled before their local save and become upload-eligible only after it. Each operation has its own profile-scoped localStorage key, avoiding shared-array lost updates across tabs. A crash between writes is replayed locally. Successful writes acknowledge only the captured operations; newer work remains queued.
- Cached generation tags allow ordinary offline completion. Credit earned without known cloud epochs stays local and marked for parent review, never silently uploaded. First cloud projection retains one exact local pre-cloud backup under `tinygamepals-sync-v1:<game>:admin:<id>:precloud`.
- Normal remote credit updates stars without replacing the active board or scrolling. New remote records begin at their first unfinished chapter. Reset generations clear incompatible local work and route to the first unfinished chapter.
- Shared reset, replacement import and manual credit removal require a successful online transaction. Confirmation captures relevant remote state; intervening changes require a fresh confirmation. Manual additions use the ordinary journal. Local logout is not a reset.
- Metadata, journals and lease keys use the permanent `admin:<id>` identity, not a temporary profile slot. Guests never upload. Web Locks serialize per-profile transactions when available; the fallback is a renewable ownership lease with repeated ownership checks. Remote SHA comparison remains the cross-device protection. **localStorage is not an atomic multi-record transaction system.** Recoverable journals/backups remain after failures.
- Decrypted credentials stay in memory and a bounded per-tab session handoff. They never enter localStorage or exports. Switch/logout/version/expiry checks clear credentials; ordinary page reload preserves the per-tab handoff. Leaving cancels requests and late responses cannot mutate another profile.
- No completion hooks run when projecting cloud credit. Ordinary puzzle saves never enqueue credit or create GitHub commits. Completion pushes debounce and requests are serial. Permanent failures stop automatic retries; transient failures use bounded backoff and respect rate headers.

## Catalog maintenance

Bump `catalogRevision` only for catalog membership/adventure-version changes or incompatible sync semantics. The first updated client migrates by SHA-guarded write: retire removed IDs, filter still-valid IDs for compatible adventures, and start new epochs only for changed adventure versions. Older clients are fenced read-only by newer catalog/schema/adventure versions. Never infer order from hashes, timestamps or star totals. Scene-state versions remain local and do not require cloud resets.

## Recovery, rotation and kill switch

- Export regularly and retain copies outside GitHub; history is not a substitute for an independent backup.
- Failed projections do not acknowledge operations. Failed local writes retain recoverable journal entries. A stale tab cannot write a new profile's journal; cross-tab metadata changes invalidate its runtime.
- The first-projection backup can be recovered by the owner locally through the existing export/import review path. Copy it off-device before clearing browser storage. Do not paste its contents into a public issue or chat.
- For ordinary rotation, run the offline provisioner in rotation mode with the previous ciphertext JSON. It preserves opaque profile paths, increments `credentialVersion`, emits no replacement progress files and keeps cloud disabled in output. Review/deploy replacement envelopes, revoke the old PAT and verify reconnect; pending credit retains its epoch tags.
- For suspected compromise, revoke first, publish disabled config, recover from trusted backups and reinitialize generations before considering another enablement. Local-only changes made during a disabled-cloud period require owner reconciliation before re-enabling; they must not be silently unioned with an old cloud snapshot.
- If credentials, policy or scope block rollout, keep the disabled/local release. Do not promise strong confidentiality, adversarial integrity, authentication or availability from PIN wrapping.

### Reviewing unbound local credit

When Help says parent review is needed, export the current profile, review its completed chapters, and—while online—use the existing confirmed import to replace shared credit with that reviewed export if desired. This intentionally creates a new profile generation and fences stale devices. Do not automatically bind unknown-era local credit to today's generation.

A proposed destructive generation is saved locally before its PUT. After an ambiguous timeout or reload, read-back can recognize that generation without issuing another destructive write. Local writes also check shared cached generations, so an older tab cannot attach its old board's answer to another tab's reset generation.

Rotation releases must also bump the configuration asset's cache version in `index.html`. Refresh clients before testing the new PIN unlock; an already-open page cannot read an unpublished replacement envelope.

On first contact, existing local credit absent from the seeded cloud record is retained as **unbound local review credit**, with the original local bytes backed up. It is not uploaded or presented as synced. Previously synced devices instead follow their recorded epochs, so this first-contact safeguard cannot automatically revive credit invalidated by a known reset.

## Implementation verification

Synthetic WebKit/Chromium tests observed a seeded star loading after PIN login, a new star reaching a second device, offline credit surviving reload, stale queued credit disappearing after a remote reset, and a conflicting reset requiring confirmation again. A fresh tab required the same PIN; offline import did not replace shared progress. Phone, iPad portrait/landscape and desktop screenshots were inspected with synthetic profiles. These checks do not verify production credentials, real private-repository preflight/permissions or physical Safari devices; the owner explicitly waived the disposable-repository and physical-device checks for this production rollout.
