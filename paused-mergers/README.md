# Paused adventure work

Production publishes Beta only. The other five selected mergers and the listening adventure are paused.

`all-mergers.patch` preserves the unfinished six-merger source, the complete original `PAUSED_MERGERS_HANDOFF.md`, and `paused-merger-authoring.py`. It is a recovery archive, not reviewed production content. The listening adventure was not modified in this assignment.

To resume, branch from Beta release commit 4c093c41cf0dc5f4b8195a4b6b511edc5b2f7b1c (or reconcile later changes), then run `git apply --check paused-mergers/all-mergers.patch` and `git apply paused-mergers/all-mergers.patch`. Read the handoff and rerun the unfinished content/migration gates before enabling another merger. Do not deploy the patch directly.
