# Architecture

## Runtime and dependency direction

The HTML entry point loads plain deferred scripts in dependency order. There is
no build-time bundling or external runtime framework. Preserve that order when
adding dependencies. Node modules expose the same pure engines used in-browser.

| Area | Responsibility |
| --- | --- |
| campaigns.js | Original campaign definitions (IDs 1–18). |
| bonus-pack.js, bonus-registry.js | Authored reasoning rooms and validated adapters. |
| adventure-catalog.js, adventure-expansion.js | Explicit room-to-adventure IDs, canonical display metadata, active/retired aliases and expanded scenes. |
| generator.js, solo-challenges.js, variety-puzzles.js, reasoning-puzzles.js | Deterministic runtime puzzle adaptations and generation. |
| engine.js | Main progress validation, ledger, navigation and expansion migrations. |
| consolidations.js | Frozen declarative registry, compatibility validation and pure checkpoint consolidation. |
| bonus-engine.js | Reasoning board validation, actions, solving, session Undo and restore. |
| tiling/arithmetic/layer/tower/word/escape-puzzles.js | Specialized pure puzzle logic used by adapters/renderers. |
| app.js | Regular campaign controller and navigation between engines. |
| bonus-app.js | Reasoning controller, board rendering and scoped board persistence. |
| variety-ui.js, escape-ui.js, isometric-cubes.js | Specialized interactive/rendering helpers. |
| adventure-ui.js, style.css | Shared presentation, canonical action labels and equivalent responsive layouts. |
| reflection-activities.js, activity-ui.js | Authored scene overrides, small assignment/grouped-choice validation and shared illustrated activity rendering; scene-local state preserves older earned credit. |
| hint-policy.js | Strategy hints for runtime puzzles; no player-facing solutions. |
| profiles.js, profile-ui.js | Profile-bound storage, metadata, deletion and stale-tab protection. |
| progress-tools.js, progress-ui.js | Validated file transfers and manual checkpoint editing in Help. |
| domain-recovery.js, recover.js, save-check.js | Standalone recovery/diagnostic pages. |

Pure puzzle engines do not depend on DOM rendering. Controllers use engines and
profile-bound storage; presentation helpers must not mutate game-state formats.
Read aloud derives from current displayed content and puzzle facts, not solutions.

## Current storage formats

- `legendary-adventurers-profiles-v1`: version-1 profile metadata, active ID and
  up to three `{id,name}` slots (`p1`, `p2`, `p3`).
- `legendary-adventurers-v1`: main version-1 record: active adventure, positions,
  weighted checkpoint ledger, completed adventures, seeds/runs, locals, hints,
  attempts and existing migration markers. Display stars count earned checkpoints.
- `legendary-adventurers-bonus-v1`: version-1 board envelope, catalogVersion 2,
  entries keyed by stable room ID; sessions retain board state, solved flag,
  hints and Undo history. Optional raw numeric answers (`totalEntry`,
  `leftTurnEntry`) preserve cleared/invalid input without changing board geometry
  or historical command states. View-only cube rotation is not board history.
- Player 1 uses the legacy keys above; p2/p3 append `:profile:p2`/`:profile:p3`.
- Progress files use `legendary-adventurers-progress` version 2 for selected
  profiles/names and main/board records; version-1 single-profile files still load.
- Existing profile revision and backup keys protect migrations/import/deletion.
  They are recovery records, not disposable caches.

## Identity and migration safeguards

Adventure IDs are explicit and independent of room array positions. Scene IDs
and room IDs are stable; existing main ledger keys also contain scene indices,
so reordering scenes requires explicit old-to-new progress mapping. Do not rename
or reuse identities. Catalog titles/subtitles can change without changing IDs.

Retired IDs 29 and 36 route to host 24. The underwater migration maps old 24:0,
29:0 and 36:0 to 24:0, 24:2 and 24:3. Expansion migrations preserve earned first
checkpoints without granting appended chapters. Preserve legacy weighted ledger
values even though each solved challenge displays one star.

Before persistent migration, back up exact source bytes per profile, validate the
result and verify writes. Roll back on failure, preserve recoverable backups and
invalidate stale tabs. Never overwrite invalid data with a fresh save. Import
validates selected profiles before replacing names and both records; unselected
profiles remain untouched. Manual edits change completion flags, not solutions.

### Adding a consolidation

Add a definition to `consolidations.js` with a unique stable ID, version (currently
only 1), marker, profile backup prefix, host and retired IDs. List each source's
historical scene order, weighted rewards and exact puzzle definitions. Map stable
source scene IDs to stable host scene IDs; validation resolves those IDs to the
existing indexed storage keys. The catalog derives legacy source metadata and
retired aliases from the same registry. No adventure-specific engine/persistence
branch is needed. Author the new host chapters separately; do not reuse donor IDs.

Each mapping must declare `same-definition` local-state compatibility. Reasoning
boards require explicit `preserve-room` source/destination room identities; other
supported states require an unchanged fixed puzzle and `boardPolicy: {policy:
'none'}`. Changed/generated definitions, overlapping mergers, duplicate keys,
missing scenes, changed rewards and unknown versions are rejected. Supporting a
new compatibility policy requires its own tested migration; never discard state.
The test-only `fixtures/consolidation-future.cjs` demonstrates multi-chapter,
reordered mappings and mixed rewards without adding content to the catalog.

`AdventureEngine.restore` uses the pure, non-mutating migration for local saves,
imports and recovery. Planning validates all definitions and the final main/board
records. `profiles.storage.planConsolidation` captures both exact source records
and the revision; `applyConsolidation` checks them again, verifies backups, writes
and verifies the result, and invalidates stale tabs. Failed writes restore records
and revision where storage permits; unresolved rollback blocks further main/board
writes and retains recoverable backups. A best-effort recovery revision also
protects stale/reloaded tabs; a validated, confirmed file import can recover a
locked profile without discarding its consolidation backup. This is best-effort guarded
persistence, **not** an atomic localStorage transaction.

The underwater definition retains `underwaterProgressVersion: 1` and exactly
`legendary-adventurers-underwater-backup-v1:profile:<id>` containing
`{version:1,main:<raw string>,boards:<raw string or null>}`. Already marked saves
are not migrated again; existing backups are never overwritten. Additional
registry prefixes use the same envelope and profile scoping. Profile deletion
includes registry backup keys; the read-only save checker discovers them as
additional adventure keys. Expansion and public v1/v2 export formats are unchanged.

## Validation and deployment

Node discovers `tests/legendary-adventurers/*.test.cjs` automatically. The static
build discovers JavaScript recursively, checks inline scripts and local assets
in HTML entry points, then copies unchanged files outside the source tree.
Actions retains separate Chromium/WebKit coverage. Pages serves the original
static paths; no generated routing or new persistence backend is required.

## Beta consolidation (2026-12-06)

Only `robot-delivery` is enabled after the underwater merger. Adventure 35
routes to 22. The canonical catalog captures the complete `sourceCampaigns`
snapshot before applying a consolidation; original campaign hosts can use the
same path. `merger-plans.js` is the mapping/alias authority and
`merger-content.js` contains scene-local display copy and new activities.

`preserve-source-generation` keeps each old checkpoint’s source adventure,
scene/index, classic or seeded run, and definition fingerprint in additive
`sourceContexts`. Generation and adapters run against that original context
before display copy is applied. Source expansion repair and supported historical
credit conversion happen before remapping. Reset clears only that host’s
contexts and mapped boards. Completion requires all checkpoint keys, including
zero-weight chapters, rather than the weighted total alone.

The public export format and underwater marker/backup envelope are unchanged.
The existing verified profile persistence path backs up exact source bytes under
`legendary-adventurers-robot-delivery-backup-v1:profile:<id>`.

Inspection activities keep discovered object IDs, answer fields and Undo in
scene-local state; read aloud includes revealed evidence. Story-sequence hosts
let returning players read solved chapters and Continue without another answer
or another star. All unrelated adventures retain their previous traversal.
