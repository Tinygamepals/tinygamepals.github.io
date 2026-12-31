# Dot Battle — agent instructions

Before any work, read [root AGENTS.md](../../AGENTS.md) and its repository-wide guidance. Those rules apply to this game, including engineering, UI, product, testing, release and handoff.

Preserve the existing competitive rules, timing, player interactions and scoring. Inspect current implementation and tests before changing behavior.

Keep [power-up effects and odds](POWER_UPS.md) current when changing power-ups or their rewards.

See [Weekly Champions](WEEKLY.md) for leaderboard storage, privacy, emulator checks and release prerequisites.

Group shares the solo engine in battle.js. Keep Group account-free and local. Never load Firebase or Weekly Champions on group.html. Store only the last five completed games per mode.
