"""One optional process-scoped server/browser; every test still gets its own context."""
from contextlib import contextmanager
import functools
import http.server
import os
from pathlib import Path
import threading
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
_shared = None

class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        # Default browser regressions must never load production credential envelopes.
        # Sync integration tests explicitly intercept this request with synthetic fixtures.
        if urlsplit(self.path).path.endswith('/cloud-progress-config.js'):
            body = b"window.CloudProgressConfig={enabled:false,game:'legendary-adventurers',owner:'Tinygamepals',repo:'game-progress',branch:'main',catalogRevision:1,credentialVersion:1,sessionMinutes:30,profiles:{}};"
            self.send_response(200)
            self.send_header('Content-Type', 'application/javascript')
            self.send_header('Content-Length', str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        super().do_GET()

    def log_message(self, *args):
        pass

class BrowserRuntime:
    def __init__(self):
        self.server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(QuietHandler, directory=ROOT))
        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)
        self.thread.start()
        self.base = f'http://127.0.0.1:{self.server.server_port}/games/legendary-adventurers/'
        self.pw = None
        self.browser = None
        try:
            self.pw = sync_playwright().start()
            self.browser = getattr(self.pw, os.environ.get('GAME_BROWSER', 'chromium')).launch(headless=True)
        except BaseException:
            self.close()
            raise

    def close(self):
        try:
            if self.browser:
                self.browser.close()
        finally:
            try:
                if self.pw:
                    self.pw.stop()
            finally:
                self.server.shutdown()
                self.server.server_close()
                self.thread.join()

    @classmethod
    def acquire(cls):
        return (_shared, False) if _shared is not None else (cls(), True)

@contextmanager
def shared_browser():
    global _shared
    if _shared is not None:
        raise RuntimeError('Browser runtime already active')
    runtime = BrowserRuntime()
    _shared = runtime
    try:
        yield runtime
    finally:
        _shared = None
        runtime.close()
