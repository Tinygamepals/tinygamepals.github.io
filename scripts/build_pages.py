"""Stage the public site and fingerprint local asset references, never source files."""
import argparse
import hashlib
import json
import re
import shutil
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit, unquote

from update_game_index import generate

ROOT = Path(__file__).resolve().parents[1]
# Existing Vite output already owns its module graph and immutable filenames.
VITE = Path("games/doodle-chicken/assets")
# Public site identifier, not an API credential. Only full document loads are
# measured; do not instrument in-game routes or player-specific activity.
ANALYTICS_URL = "https://static.cloudflareinsights.com/beacon.min.js"
ANALYTICS_SNIPPET = (
    "\n<!-- Cloudflare Web Analytics -->\n"
    f"<script type='module' src='{ANALYTICS_URL}' "
    """data-cf-beacon='{"token": "f3b52a834c6b47d2afa15e1658454465", "spa": false}'></script>\n"""
    "<!-- End Cloudflare Web Analytics -->\n"
)
STATIC_LINKS = {"stylesheet", "icon", "apple-touch-icon", "preload", "modulepreload", "manifest"}
ATTR = re.compile(r"""(?P<key>[\w:-]+)(?P<eq>\s*=\s*)(?P<q>["'])(?P<value>.*?)(?P=q)""", re.S)
CSS = re.compile(r"""(?P<comment>/\*[\s\S]*?\*/)|(?P<url>url\(\s*(?P<q>['"]?)(?P<value>[^'")\s]+)(?P=q)\s*\))|(?P<imp>@import\s+(?P<iq>['"])(?P<iv>[^'"]+)(?P=iq))""", re.I)
# Current unbundled games use literal relative dynamic imports; computed paths require
# an explicit cache policy. Vite bundles are intentionally not rewritten.
IMPORT = re.compile(r"""(\bimport\s*\(\s*)(['"])(\.\.?/[^'"]+)\2(\s*\))""")


def digest(data):
    return hashlib.sha256(data).hexdigest()[:16]


class HTMLAssets(HTMLParser):
    """Fingerprint real asset tags and add one analytics beacon to staged pages."""
    def __init__(self, source, version):
        super().__init__(convert_charrefs=False)
        self.source = source
        self.version = version
        self.lines = [0]
        self.lines.extend(m.end() for m in re.finditer("\n", source))
        self.edits = []
        self.body_end = None
        self.has_analytics = False

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        if tag == "script" and (values.get("src") or "").split("?", 1)[0] == ANALYTICS_URL:
            self.has_analytics = True
        # Let the background paint behind rounded screen edges; individual
        # layouts already reserve safe-area space for their controls.
        if tag == "meta" and (values.get("name") or "").lower() == "viewport":
            content = values.get("content") or ""
            if content and not re.search(r"(?:^|,)\s*viewport-fit\s*=", content, re.I):
                raw = self.get_starttag_text()
                new = ATTR.sub(lambda m: m[0][:-1] + ", viewport-fit=cover" + m["q"]
                               if m["key"].lower() == "content" else m[0], raw)
                row, col = self.getpos()
                start = self.lines[row - 1] + col
                self.edits.append((start, start + len(raw), new))
            return
        keys = set()
        if tag in {"script", "img", "audio", "video", "source", "track", "input"}:
            keys.add("src")
        if tag == "video":
            keys.add("poster")
        if tag == "link" and set((values.get("rel") or "").lower().split()) & STATIC_LINKS:
            keys.add("href")
        if not keys:
            return
        raw = self.get_starttag_text()
        def attr(m):
            if m["key"].lower() not in keys:
                return m[0]
            value = self.version(m["value"])
            return m["key"] + m["eq"] + m["q"] + value + m["q"]
        new = ATTR.sub(attr, raw)
        if raw != new:
            row, col = self.getpos()
            start = self.lines[row - 1] + col
            self.edits.append((start, start + len(raw), new))

    def handle_endtag(self, tag):
        if tag == "body":
            row, col = self.getpos()
            self.body_end = self.lines[row - 1] + col

    def result(self):
        self.feed(self.source)
        self.close()
        # The Pages build covers the homepage, all games and future pages
        # without putting analytics into source HTML or local gameplay tests.
        if not self.has_analytics:
            offset = self.body_end if self.body_end is not None else len(self.source)
            self.edits.append((offset, offset, ANALYTICS_SNIPPET))
        out = self.source
        for start, end, new in sorted(self.edits, reverse=True):
            out = out[:start] + new + out[end:]
        return out


class Fingerprints:
    def __init__(self, root):
        self.root = root.resolve()
        self.done = {}
        self.active = set()

    def version(self, parent, url):
        parts = urlsplit(url)
        if not parts.path or parts.scheme or parts.netloc or url.startswith("//"):
            return url
        target = (self.root / unquote(parts.path.lstrip("/")) if parts.path.startswith("/")
                  else parent.parent / unquote(parts.path)).resolve()
        if not target.is_relative_to(self.root) or not target.is_file():
            raise ValueError(f"Invalid local asset in {parent.relative_to(self.root)}: {url}")
        relative = target.relative_to(self.root)
        if relative.is_relative_to(VITE):
            return url  # immutable build-managed filename
        # Hash final emitted bytes, so a changed CSS import also invalidates its parent.
        h = self.process(target)
        query = [q for q in parts.query.split("&") if q and q.split("=", 1)[0] != "v"]
        query.append("v=" + h)
        return urlunsplit(("", "", parts.path, "&".join(query), parts.fragment))

    def process(self, path):
        if path in self.done:
            return self.done[path]
        if path in self.active:
            raise ValueError(f"Cyclic asset references: {path}")
        self.active.add(path)
        data = path.read_bytes()
        suffix = path.suffix.lower()
        if not path.relative_to(self.root).is_relative_to(VITE):
            version = lambda url: self.version(path, url)
            if suffix == ".html":
                data = HTMLAssets(data.decode("utf-8"), version).result().encode("utf-8")
            elif suffix == ".css":
                def css(m):
                    if m["comment"]:
                        return m[0]
                    group = "value" if m["url"] else "iv"
                    start, end = m.span(group)
                    return m[0][:start-m.start()] + version(m[group]) + m[0][end-m.start():]
                data = CSS.sub(css, data.decode("utf-8")).encode("utf-8")
            elif suffix == ".js":
                data = IMPORT.sub(lambda m: m[1] + m[2] + version(m[3]) + m[2] + m[4],
                                  data.decode("utf-8")).encode("utf-8")
        path.write_bytes(data)
        self.done[path] = digest(data)
        self.active.remove(path)
        return self.done[path]


def game_build(game):
    """Use the same per-game fingerprint for shelf links and Adventurers refresh."""
    manifest = [(p.relative_to(game).as_posix(), hashlib.sha256(p.read_bytes()).hexdigest())
                for p in sorted(game.rglob("*")) if p.is_file() and p.name != "version.json"]
    return digest(json.dumps(manifest, separators=(",", ":")).encode("utf-8"))


def publish_game_build(game, assets):
    entry = game / "index.html"
    html = entry.read_text(encoding="utf-8")
    if game.name == "legendary-adventurers":
        # Adventurers has its own chooser and cloud-save safety checks.
        marker = '<meta name="adventure-build" content="">'
        if html.count(marker) != 1:
            raise ValueError("Missing or duplicate adventure build marker")
        version = game_build(game)
        html = html.replace(marker, f'<meta name="adventure-build" content="{version}">')
    else:
        # Include the shared check in the fingerprint before filling its own version.
        script = Path(__file__).with_name("game_refresh.js").read_text(encoding="utf-8")
        tag = f'<script data-build="">{script}</script>'
        if "</head>" in html:
            html = html.replace("</head>", tag + "</head>", 1)
        else:
            html += tag
        entry.write_text(html, encoding="utf-8")
        version = game_build(game)
        html = html.replace('<script data-build="">', f'<script data-build="{version}">', 1)
    entry.write_text(html, encoding="utf-8")
    assets.done[entry] = digest(entry.read_bytes())
    (game / "version.json").write_text(json.dumps({"version": version}) + "\n", encoding="utf-8")

    return version

def add_touch_policy(html, prefix):
    """All published pages share the same gesture policy, including secondary screens."""
    head = re.search(r"<head(?:\s[^>]*)?>", html, re.I)
    if not head:
        return html
    tags = []
    # Apply the temporary CSS opt-out before styles are parsed, so the test
    # never registers the global touch-action rule even during first paint.
    if 'data-zoom-css-probe' not in html:
        tags.append('<script data-zoom-css-probe>if(new URLSearchParams(location.search).get("zoom-css")==="off")document.documentElement.setAttribute("data-zoom-css","off");</script>')
    if not re.search(r'<link\b[^>]*href=["\'][^"\']*game-touch\.css(?:\?[^"\']*)?["\']', html, re.I):
        tags.append(f'<link rel="stylesheet" href="{prefix}game-touch.css">')
    if not re.search(r'<script\b[^>]*src=["\'][^"\']*game-touch\.js(?:\?[^"\']*)?["\']', html, re.I):
        tags.append(f'<script defer src="{prefix}game-touch.js"></script>')
    return html[:head.end()] + "\n" + "\n".join(tags) + "\n" + html[head.end():] if tags else html


def build(source, out):
    source, out = source.resolve(), out.resolve()
    if out == source or out.is_relative_to(source) or source.is_relative_to(out):
        raise ValueError("Pages output must be outside the source tree")
    if out.exists() and any(out.iterdir()):
        raise ValueError("Pages output must be empty")
    out.mkdir(parents=True, exist_ok=True)
    # Public root assets and playable game directories only; never publish tests,
    # handoff files, repository internals or the Doodle Chicken source workspace.
    for path in source.iterdir():
        if path.is_file() and path.suffix.lower() not in {".md", ".txt"} and not path.name.startswith("."):
            shutil.copy2(path, out / path.name)
    # Only the shared browser client belongs in Pages, never the deployment files.
    if (source / "firebase/client.js").is_file():
        (out / "firebase").mkdir()
        shutil.copy2(source / "firebase/client.js", out / "firebase/client.js")
    def ignore(directory, names):
        return {name for name in names if name.startswith(".") or name in {"source", "reference", "node_modules"}
                or (name.endswith(".md") and
                    (Path(directory) / name).relative_to(source).as_posix() != "games/legendary-adventurers/OUR_STORY.md")}
    shutil.copytree(source / "games", out / "games", ignore=ignore)
    catalog = json.loads(generate(source))
    # Add the shared iOS gesture guard before fingerprinting so its updates invalidate game builds.
    # Minimal fixture sites without these shared assets do not opt into the policy.
    if (out / "game-touch.css").is_file() and (out / "game-touch.js").is_file():
        for path in out.rglob("*.html"):
            if path.relative_to(out).is_relative_to(VITE):
                continue
            prefix = "../" * len(path.parent.relative_to(out).parts) or "./"
            html = path.read_text(encoding="utf-8")
            path.write_text(add_touch_policy(html, prefix), encoding="utf-8")
    assets = Fingerprints(out)
    for path in sorted(out.rglob("*")):
        if path.is_file() and path.suffix.lower() in {".html", ".css", ".js"}:
            assets.process(path)
    for game in catalog:
        folder = out / "games" / game["slug"]
        game["build"] = publish_game_build(folder, assets)
        cover = folder / game["coverImage"]
        game["coverVersion"] = assets.process(cover)
    (out / "games.json").write_text(json.dumps(catalog, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    (out / ".nojekyll").touch()
    return assets.done


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    print(f"Fingerprinted {len(build(ROOT, args.output))} public assets in {args.output}")
