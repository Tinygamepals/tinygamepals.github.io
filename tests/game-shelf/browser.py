"""Responsive shelf smoke test using a local static server."""
import functools
import http.server
from pathlib import Path
import threading
from playwright.sync_api import sync_playwright, expect

root = Path(__file__).resolve().parents[2]
server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(root)))
threading.Thread(target=server.serve_forever, daemon=True).start()
try:
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        page = browser.new_page()
        requests = []
        page.on("request", lambda request: requests.append(request.url) if request.url.endswith("/games.json") else None)
        for width in (320, 390, 820, 1180):
            page.set_viewport_size({"width": width, "height": 844})
            page.goto(f"http://127.0.0.1:{server.server_port}/")
            expect(page.locator(".game-card")).to_have_count(7)
            # Verify the badge on each beta game as the shelf changes.
            beta_games = ("block-detectives", "dot-battle", "doodle-chicken")
            expect(page.locator(".beta-badge:visible")).to_have_count(len(beta_games))
            for slug in beta_games:
                expect(page.locator(f'[data-game="{slug}"] .beta-badge')).to_be_visible()
            page.wait_for_function("Array.from(document.querySelectorAll('.card-art img')).every(i=>i.complete && i.naturalWidth>0)")
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), width
            assert page.locator(".game-grid").evaluate("e=>getComputedStyle(e).gridTemplateColumns.split(' ').length") == (2 if width < 700 else 3)
            assert "2026.12" not in page.locator("body").inner_text()
            for tag, count in [("social",3),("solo",5),("learning",2),("all",7)]:
                page.locator(f'[data-category="{tag}"]').click()
                expect(page.locator(".game-card:visible")).to_have_count(count)
                if tag in ("solo", "social"):
                    expect(page.locator('[data-game="dot-battle"]')).to_be_visible()
            assert page.locator(".game-card a").evaluate_all("es=>es.every(e=>e.getAttribute('aria-labelledby') && e.getAttribute('href')==='./games/'+e.closest('article').dataset.game+'/')")
        # A return via All games should reuse the tab's catalog and category.
        page.locator('[data-category="solo"]').click()
        page.locator('[data-game="dot-battle"] a').click()
        page.locator("#allGames").click()
        expect(page.locator('[data-category="solo"]')).to_have_attribute("aria-pressed", "true")
        assert len(requests) == 1, requests
        browser.close()
finally:
    server.shutdown()
