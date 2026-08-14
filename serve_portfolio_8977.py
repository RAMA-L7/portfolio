# -*- coding: utf-8 -*-
"""No-cache static file server for local portfolio review on port 8977."""
import http.server
import socketserver
import os

PORT = 8977
ROOT = r"D:/free_claude/a1/portfolio-main"

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=ROOT, **kw)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()

    def log_message(self, fmt, *args):
        pass

os.chdir(ROOT)
with socketserver.TCPServer(("0.0.0.0", PORT), Handler) as httpd:
    httpd.serve_forever()
