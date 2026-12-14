import importlib.util
import json
from pathlib import Path
import tempfile
import unittest

spec = importlib.util.spec_from_file_location("catalog", Path(__file__).resolve().parents[2] / "scripts/update_game_index.py")
catalog = importlib.util.module_from_spec(spec)
spec.loader.exec_module(catalog)

class MetadataTests(unittest.TestCase):
    def test_validation(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            folder = root / "games" / "new-game"
            folder.mkdir(parents=True)
            (folder / "index.html").touch()
            with self.assertRaisesRegex(ValueError, "game.json"):
                catalog.generate(root)
            meta = dict(title="New game", description="Play together.", emoji="🎮", tags=["future-filter"], version="2026.12", status="beta", coverImage="cover.webp")
            path = folder / "game.json"
            path.write_text(json.dumps(meta))
            with self.assertRaisesRegex(ValueError, "coverImage"):
                catalog.generate(root)
            (folder / "cover.webp").touch()
            self.assertEqual(json.loads(catalog.generate(root))[0]["tags"], ["future-filter"])
            for key, value in [("tags", []), ("tags", ["all"]), ("tags", ["solo", "solo"]), ("status", "unknown"), ("version", ""), ("coverImage", "../cover.webp"), ("coverImage", "coverXwebp"), ("coverImage", "https://example.com/cover.webp"), ("title", "")]:
                path.write_text(json.dumps(dict(meta, **{key: value})))
                with self.assertRaises(ValueError, msg=key):
                    catalog.generate(root)
