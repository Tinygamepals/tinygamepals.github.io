# Tiny Game Pals game shelf contract

Every playable directory `games/<slug>/` with an index.html must contain a valid `game.json`. This is the authoritative listing source; do not maintain a second metadata file or hardcode per-game descriptions or filter membership in the index.

Required fields:
- title: player-facing game name.
- description: concise evergreen description, without challenge counts, milestones or release-specific numbers.
- emoji: fallback for unavailable cover.
- tags: nonempty unique lower-case filter slugs. Currently social, solo, learning. These control filtering only, not card badges. All is reserved; the index generates filters from metadata, with existing friendly labels/order and humanized labels for future tags.
- version: existing meaningful release version or YYYY.MM when unavailable. Change only for major gameplay, content or feature releases, not bug fixes, UI polish, deployment or PRs. Never auto-increment or display it on the shelf.
- status: released or beta. Show Beta only for games actively under development/testing. Independent of version.
- coverImage: local image filename (normally cover.webp), existing within the game directory. Illustration-only: no embedded game title, wordmark, play button or Beta badge. Gameplay-related letters/numbers/characters are fine. Consistent square frame, full artwork contained.

Slug and URL derive from directory. Run `python3 scripts/update_game_index.py` and commit generated games.json with metadata changes; `--check` validates freshness without writing. Never edit generated catalog by hand. Main workflow regenerates it; PR validation is read-only.

## UI

Preserve original yellow four-square brand mark and apple-touch icon exactly. Warm cream/yellow cozy library, rounded friendly typography, mint filters, yellow selected filter and play affordance, gentle shadows. Three columns on tablets/desktop when space permits; two on phones down to 320 CSS px; no horizontal overflow. Entire card is one accessible link, title once below square artwork, description beneath (may be visually hidden on phone but accessible). No extra genre tags, version numbers or invented settings/help. Beta badge separate from artwork. Maintain existing featured order and append future games. Keep decorative accents restrained and noninteractive.
