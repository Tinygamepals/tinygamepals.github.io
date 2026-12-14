"""Build the public game shelf from mandatory game-local metadata."""
import argparse
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SLUG = re.compile(r"[a-z0-9][a-z0-9-]*")
FIELDS = ("title", "description", "emoji", "tags", "version", "status", "coverImage")


def generate(root=ROOT):
    games = []
    for folder in sorted((root / "games").iterdir()):
        if not folder.is_dir() or not (folder / "index.html").is_file():
            continue
        try:
            if not SLUG.fullmatch(folder.name):
                raise ValueError("invalid directory slug")
            meta = json.loads((folder / "game.json").read_text(encoding="utf-8"))
            if not isinstance(meta, dict):
                raise ValueError("game.json must be an object")
            for key in ("title", "description", "emoji", "version", "status", "coverImage"):
                if not isinstance(meta.get(key), str) or not meta[key].strip():
                    raise ValueError(f"{key} must be a nonempty string")
            tags = meta.get("tags")
            if not isinstance(tags, list) or not tags or any(
                not isinstance(t, str) or not SLUG.fullmatch(t) or t == "all" for t in tags
            ) or len(set(tags)) != len(tags):
                raise ValueError("tags must be unique nonempty filter slugs (all is reserved)")
            if meta["status"] not in ("released", "beta"):
                raise ValueError("status must be released or beta")
            # Match a literal extension separator; reject directory paths and traversal.
            if not re.fullmatch(r"[a-zA-Z0-9][a-zA-Z0-9._-]*\.(?:webp|png|jpg|jpeg|avif)", meta["coverImage"]):
                raise ValueError("coverImage must be a local image filename")
            cover = folder / meta["coverImage"]
            if not cover.is_file() or cover.resolve().parent != folder.resolve():
                raise ValueError("coverImage must exist inside the game directory")
            games.append({"slug": folder.name, **{key: meta[key] for key in FIELDS},
                          "url": f"games/{folder.name}/"})
        except (OSError, ValueError) as exc:
            raise ValueError(f"{folder.name}/game.json: {exc}") from exc
    return json.dumps(games, indent=2, ensure_ascii=False) + "\n"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="fail if catalog is stale; do not write")
    args = parser.parse_args()
    try:
        output = generate()
        path = ROOT / "games.json"
        if args.check:
            if path.read_text(encoding="utf-8") != output:
                raise ValueError("games.json is stale; run python3 scripts/update_game_index.py")
        else:
            path.write_text(output, encoding="utf-8")
    except (OSError, ValueError) as exc:
        parser.exit(1, f"{exc}\n")


if __name__ == "__main__":
    main()
