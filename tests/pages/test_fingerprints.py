import hashlib
import json
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "scripts"))
from build_pages import ANALYTICS_SNIPPET, ANALYTICS_URL, build, Fingerprints, add_touch_policy


class FingerprintTests(unittest.TestCase):
    def test_nested_assets_and_dynamic_import(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            def write(name, content):
                p = root / name
                p.parent.mkdir(parents=True, exist_ok=True)
                p.write_text(content, encoding="utf-8")
                return p
            child = write("styles/child.css", "body { color: red; }")
            css = write("style.css", '@import url("styles/child.css?v=old");')
            module = write("module.js", "export const n=1;")
            script = write("app.js", "import('./module.js');")
            html = write("index.html", '<link rel="stylesheet" href="style.css?v=old&x=1#top"><script src="app.js"></script><script>const s="<img src=missing>";</script><a href="page.html?v=5">Link</a><script src="https://example.org/external.js?v=1"></script>')
            fp = Fingerprints(root)
            fp.process(html)
            h = lambda p: hashlib.sha256(p.read_bytes()).hexdigest()[:16]
            self.assertIn("child.css?v=" + h(child), css.read_text())
            self.assertIn("module.js?v=" + h(module), script.read_text())
            text = html.read_text()
            self.assertIn("style.css?x=1&v=" + h(css) + "#top", text)
            self.assertIn("app.js?v=" + h(script), text)
            self.assertIn('href="page.html?v=5"', text)
            self.assertIn("https://example.org/external.js?v=1", text)
            self.assertIn('const s="<img src=missing>";', text)
            self.assertNotIn("v=old", text)

    def test_build_reproducible_and_transitive_change(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp) / "repo"
            game = root / "games" / "sample"
            game.mkdir(parents=True)
            (game / "game.json").write_text(json.dumps(dict(title="Sample", description="Game", emoji="X", tags=["solo"], version="1", status="released", coverImage="cover.webp")))
            (game / "cover.webp").write_bytes(b"cover")
            (game / "index.html").write_text('<script src="app.js?v=old"></script><link rel="stylesheet" href="style.css">')
            (game / "app.js").write_text("let x=1;")
            (game / "style.css").write_text('@import "child.css";')
            (game / "child.css").write_text("body{}")
            (game / "source").mkdir()
            (game / "source" / "private.txt").write_text("not public")
            (root / "index.html").write_text("<html><body><h1>Games</h1></body></html>")
            (game / "play.html").write_text("<body>Play</body>")
            (game / "existing.html").write_text("<body>" + ANALYTICS_SNIPPET + "</body>")
            (game / "source" / "preview.html").write_text("<body>Private preview</body>")
            outputs = [Path(tmp) / f"out{i}" for i in range(3)]
            build(root, outputs[0])
            build(root, outputs[1])
            html = lambda n: (outputs[n] / "games/sample/index.html").read_text()
            self.assertEqual(html(0), html(1))
            for path in ("index.html", "games/sample/index.html", "games/sample/play.html", "games/sample/existing.html"):
                published = (outputs[0] / path).read_text()
                self.assertEqual(published.count(ANALYTICS_URL), 1)
                self.assertIn(ANALYTICS_SNIPPET, published)
            self.assertIn(ANALYTICS_SNIPPET + "</body>", (outputs[0] / "index.html").read_text())
            self.assertEqual((root / "index.html").read_text(), "<html><body><h1>Games</h1></body></html>")
            self.assertEqual((game / "play.html").read_text(), "<body>Play</body>")
            self.assertFalse((outputs[0] / "games/sample/source").exists())
            self.assertEqual((game / "index.html").read_text(), '<script src="app.js?v=old"></script><link rel="stylesheet" href="style.css">')
            def card(n):
                return json.loads((outputs[n] / "games.json").read_text())[0]
            self.assertIn("coverVersion", card(0))
            self.assertEqual(card(0)["build"], card(1)["build"])
            manifest = json.loads((outputs[0] / "games/sample/version.json").read_text())
            self.assertEqual(manifest["version"], card(0)["build"])
            self.assertIn(f'data-build="{manifest["version"]}"', html(0))
            (game / "child.css").write_text("body{color:red}")
            build(root, outputs[2])
            self.assertNotEqual(card(0)["build"], card(2)["build"])
            self.assertNotEqual(html(0), html(2))
            self.assertEqual(html(0).split("</script>")[0], html(2).split("</script>")[0])

    def test_adventurers_version_tracks_only_its_emitted_assets(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp) / "repo"
            game = root / "games" / "legendary-adventurers"
            game.mkdir(parents=True)
            (game / "game.json").write_text(json.dumps(dict(title="Adventurers", description="Game", emoji="X", tags=["solo"], version="1", status="released", coverImage="cover.webp")))
            (game / "cover.webp").write_bytes(b"cover")
            entry = '<meta name="adventure-build" content=""><script src="app.js"></script>'
            (game / "index.html").write_text(entry)
            (game / "app.js").write_text("let x=1;")
            (root / "index.html").write_text("Other game shelf")
            def emit(n):
                out = Path(tmp) / f"out{n}"
                build(root, out)
                deployed = out / "games" / "legendary-adventurers"
                version = json.loads((deployed / "version.json").read_text())["version"]
                self.assertEqual(json.loads((out / "games.json").read_text())[0]["build"], version)
                self.assertRegex(version, r"^[a-f0-9]{16}$")
                self.assertIn(f'<meta name="adventure-build" content="{version}">', (deployed / "index.html").read_text())
                self.assertEqual((game / "index.html").read_text(), entry)
                self.assertFalse((game / "version.json").exists())
                return version
            original = emit(0)
            self.assertEqual(original, emit(1))
            (root / "index.html").write_text("Unrelated update")
            self.assertEqual(original, emit(2))
            (game / "app.js").write_text("let x=2;")
            self.assertNotEqual(original, emit(3))

    def test_viewport_covers_safe_area_on_published_pages(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            for name, content in [
                ("index.html", "width=device-width, initial-scale=1"),
                ("group.html", "width=device-width,initial-scale=1,viewport-fit=cover"),
            ]:
                page = root / name
                page.write_text(f'<meta name="viewport" content="{content}">')
                Fingerprints(root).process(page)
                html = page.read_text()
                self.assertEqual(html.count("viewport-fit=cover"), 1)
                self.assertEqual(html.count('name="viewport"'), 1)
                self.assertIn(content, html)

    def test_touch_css_probe_precedes_styles(self):
        source = '<head><link rel="stylesheet" href="../../game-touch.css"></head>'
        html = add_touch_policy(source, "../../")
        self.assertLess(html.index("data-zoom-css-probe"), html.index("game-touch.css"))
        self.assertIn('get("zoom-css")==="off"', html)
        self.assertEqual(html, add_touch_policy(html, "../../"))

    def test_invalid_local_reference_fails(self):
        with tempfile.TemporaryDirectory() as tmp:
            p = Path(tmp) / "index.html"
            p.write_text('<script src="missing.js"></script>')
            with self.assertRaises(ValueError):
                Fingerprints(Path(tmp)).process(p)


if __name__ == "__main__":
    unittest.main()
