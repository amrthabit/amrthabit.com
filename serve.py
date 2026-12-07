#!/usr/bin/env python3
"""Look at the site locally: ./serve.py, then http://localhost:8000 (/ar works as it does live)."""
import http.server
import os
import sys

SITE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "site")


class Handler(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, path):
        found = super().translate_path(path)
        return found + ".html" if not os.path.exists(found) else found

    def end_headers(self):
        # never cached, or a browser keeps showing yesterday's CSS and script
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


port = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
handler = lambda *a, **k: Handler(*a, directory=SITE, **k)
http.server.ThreadingHTTPServer(("", port), handler).serve_forever()
