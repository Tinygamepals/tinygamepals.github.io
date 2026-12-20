# Family progress sync

## Owner setup

Run `node scripts/provision_family_sync.cjs` in the current checkout, using Node 22+ in an interactive terminal. Enter a fine-grained token restricted to the private `Tinygamepals/game-progress` repository (Contents read/write), and each existing admin code once. Prompts are masked. Never paste credentials into chat, command arguments or environment variables.

The command verifies the private repository, retains existing opaque profile mappings, creates only missing records, reads back all records, reports star totals, and prepares `cloud-progress-config.js` plus its cache version in `index.html`. Publish those changes through the normal GitHub PR/Pages deployment. It never overwrites existing cloud progress. An interrupted initialization can be rerun safely. Existing installations need no provisioning or record initialization.

The older `initialize_family_sync.cjs` entry point remains available for private bundles already produced by earlier releases. It now also preserves valid existing records rather than requiring them to equal an older export. New setup uses the single provisioning command.

The production rollout was explicitly authorized by the owner; do not repeat provisioning as part of routine releases.

## Family workflow

Enter an admin code once for each family identity on a browser. Authentication is remembered independently across browser restarts; switching profiles retains it. Explicit logout removes only the current identity's authentication. Codes are never persisted. Remembered repository credentials are stored in browser localStorage independently of progress exports; use logout on a shared device. This client-side convenience lock is bypassable. Four-digit envelope wrapping is publicly recoverable, so the repository/token must remain private, restricted and expendable. No security controls or scanning exemptions are bypassed.

Guests remain local-only and show no sync status.

| Operation | Trigger |
| --- | --- |
| Load and merge | Open, authenticate or switch to an authenticated profile |
| Merge and save | Complete a challenge or manually add earned credit |
| Replace | Explicit adventure/profile reset, removal of stars |
| No cloud request | Puzzle moves, hints, unfinished puzzle reset |

There is one active sync operation per client. Additional journaled completions are processed afterward. A failed operation retains local progress and its journal; the next relevant operation or **Retry** attempts it again. There is no polling, periodic sync, visibility/focus refresh, scheduled retry or background sync timer. Network request deadlines and cross-tab ownership are transport protections, not retry schedules.

## Merge and reset protection

Compatible completed scene IDs combine across devices. Existing compatible local progress merges automatically without parent review. Profile and adventure epochs fence destructive replacements, so an outdated device cannot resurrect removed credit. Destructive changes require a successful confirmed cloud transaction before changing local progress. If confirmation is interrupted, the next successful verified sync reconciles against the actual cloud state and clears the pending reset marker, including when the attempted reset never committed. An unsuccessful reset is never automatically replayed; a new explicit reset is required. Adventure versions retain the existing reset policy.

Legacy local credit without an observed generation merges only when original-generation compatibility is provable: an initial revision with initial adventure epochs, or the original profile epoch recorded by owner provisioning. Unknown-generation credit remains recoverable locally, is never silently uploaded, and shows a failed sync status. Establishing a later observation alone does not turn unknown legacy credit into compatible credit.

Local journals, precloud backups, SHA compare-and-swap conflict handling and generation fencing remain in place. No localStorage operation is described as a multi-record atomic transaction.

## Status

- **Synced**: latest operation succeeded, no pending credit.
- **Syncing…**: an operation is active or locally saved credit awaits synchronization.
- **No internet**: offline; yellow status and retry icon, no copy action.
- **Sync conflict**: confirmed concurrency or generation conflict.
- **Server error**: HTTP 5xx failure.
- **Sync failed**: all other failures.

The three failure states use red status text and refresh icon, and a separate neutral error-document icon for copying logs. The whole status/refresh pair retries; neither action appears in normal states. The profile strip is the only sync status and retry surface; Help does not show sync status or last successful time. Presentation does not change the internal state machine or retry schedule.

## Maintenance and recovery

Keep catalog revisions aligned with published adventure versions. Never add names, codes, tokens or puzzle-local state to cloud credit records. The game no longer offers progress file import or export. Removing a journal or clearing browser data can remove unsynchronized credit; preserve existing local records and backups until recovery is verified.

Revoke a compromised token in GitHub and rerun owner provisioning to rotate credentials without changing profile IDs or cloud records. A credential-version change invalidates remembered credentials. Disable production sync with `enabled:false` and publish through the normal process if needed. Never print configuration envelopes or inspect real family records during automated testing; use intercepted synthetic records.

## Unfinished challenges
Cloud credit never contains unfinished puzzle state. Active-chapter memory lifetimes, refresh/rotation retention and UI presentation follow [ARCHITECTURE.md](../games/legendary-adventurers/ARCHITECTURE.md).

## Copying sync diagnostics
When a non-offline failure is available, a neutral error-document button beside the status copies a redacted diagnostic snapshot through the native clipboard (`navigator.clipboard.writeText`). A small right-aligned `Copied!` confirmation appears on a second line for two seconds without a popup or layout shift. The status sits beside the profile switch when space permits and wraps on narrow screens. Starting a new sync hides stale diagnostic controls; success discards the in-memory failure.

- **Source-level exclusion:** `github-progress-api.js` and `progress-sync.js` exclude arbitrary provider HTTP response messages, raw JSON/parser payload excerpts (`SyntaxError` messages and message header lines), non-string failure reasons, credentials, PINs, headers and private progress records **at the source** rather than relying solely on pattern-based redaction. No credential copies are retained in the in-memory failure record.
- **Preserved diagnostic metadata:** Useful error codes, safe messages, original stack frames, error causes, HTTP method and status where known, local and cloud catalog revisions, pending-star count, last successful sync timestamp, failure timestamp and loaded app build version remain available in memory only for explicit copy.
- **Scope limits:** Nothing is written persistently or sent to external monitoring, and no new sync triggers, timers or merge rules are added.

## Startup and pending-credit reconciliation

Family startup initializes sync before routing into an adventure and immediately displays its status, including initialization failures. A verified cached cloud snapshot can restore compatible credit offline; additional local credit is retained until the next verified merge. Authentication remains independent of progress. If a local record cannot be parsed, its exact bytes must be preserved in the profile-scoped `:unreadable` backup before any replacement; a different existing backup blocks replacement.

Pending legacy credit already present in the same-version cloud adventure is acknowledged without another upload. Quarantined credit can bind when original-generation compatibility or a historical explicit epoch binding is independently established. Changed versions follow the normal reset policy, and observed resets fence stale credit. A later observation or matching catalog revision alone is not generation proof: genuinely ambiguous credit stays local with Copy error diagnostics. No manual recovery UI or speculative reset bypass is introduced.

## Adventure Creator idea submissions (legacy localhost regression path only)
Production uses Firebase and Formspree; see [Firebase migration](../games/legendary-adventurers/firebase_migration_design.md). The retained local regression path for the admin-only Adventure Creator reuses the unlocked per-admin `CloudCredential` token from `CloudProgressConfig` (`enabled`, `owner: Tinygamepals`, `repo: game-progress`); never introduce a separate login, config screen or client-supplied token field. `github-issues-api.js` pins the private `Tinygamepals/game-progress` Issues endpoint with `credentials: 'omit'` and `redirect: 'error'`, verifies the repository is private with `has_issues: true` before sending and never searches existing issues prior to an ordinary submission. Missing repository setup (`has_issues: false` or token lacking `Issues: Read and write`), `401`/`403`/`404` setup errors and `422` missing-label rejections route cleanly without creating a separate credential entry flow or erasing the local draft. Confirmed `201` issue creation succeeds even when `adventure-idea` is absent and instructs a grown-up to add the label without resending; ambiguous `POST` outcomes persist `pendingSubmission` and block blind resends until an explicit recovery check confirms or clears delivery. Owner manages GitHub repository Issues enablement, the `adventure-idea` label, fine-grained token `Issues: Read and write` permission and repository notifications separately; per-admin drafts and non-personal `idea-...` submission references never enter cloud sync records, exports or error diagnostics.
