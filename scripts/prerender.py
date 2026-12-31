#!/usr/bin/env python3
"""Prerender every public route to static HTML + generate sitemap.xml.

Runs after `npm run build` (Vite SPA build in dist/). Uses Playwright Chromium to
render each route from the built bundle (with a small local SPA-fallback server)
and writes dist/<route>/index.html so crawlers/social scrapers get real HTML.
Works for EN and /vi/ localized routes.
"""
import functools
import http.server
import json
import socketserver
import threading
import time
from pathlib import Path
from urllib.parse import urlparse

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
BASE_URL = "https://tungnd.tech"

ROUTES = [
    "/",
    "/resume",
    "/services",
    "/hire/laravel-developer-vietnam",
    "/hire/php-solution-architect",
    "/hire/ai-augmented-developer",
    "/notes",
    "/notes/aws-full-stack-on-pennies",
    "/notes/ai-augmented-delivery",
]


class SpaHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        parsed = urlparse(self.path)
        path = parsed.path
        fs_path = DIST / path.lstrip("/")
        if path != "/" and not fs_path.exists() and "." not in Path(path).name:
            # SPA fallback for client-side routes during prerender
            self.path = "/index.html"
        return super().do_GET()

    def log_message(self, format, *args):
        pass


def serve():
    handler = functools.partial(SpaHandler, directory=str(DIST))
    httpd = socketserver.ThreadingTCPServer(("127.0.0.1", 0), handler)
    httpd.daemon_threads = True
    port = httpd.server_address[1]
    thread = threading.Thread(target=httpd.serve_forever, daemon=True)
    thread.start()
    return httpd, port


def full_urls(route, vi=False):
    if route == "/":
        return "/vi/" if vi else "/"
    return ("/vi" + route) if vi else route


def write_output(url_path, html):
    rel = url_path.strip("/")
    if not rel:
        target = DIST / "index.html"
    else:
        target = DIST / rel / "index.html"
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(html, encoding="utf-8")
    return target


def build_sitemap():
    today = time.strftime("%Y-%m-%d")
    lines = ['<?xml version="1.0" encoding="UTF-8"?>',
             '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">']
    for route in ROUTES:
        en_path = full_urls(route, vi=False)
        vi_path = full_urls(route, vi=True)
        en_url = BASE_URL + en_path
        vi_url = BASE_URL + vi_path
        for loc_path in (en_path, vi_path):
            loc_url = BASE_URL + loc_path
            lines.append("  <url>")
            lines.append(f"    <loc>{loc_url}</loc>")
            lines.append(f"    <lastmod>{today}</lastmod>")
            lines.append('    <changefreq>monthly</changefreq>')
            lines.append('    <priority>1.0</priority>' if loc_path in ("/", "/vi/") else '    <priority>0.8</priority>')
            lines.append(f'    <xhtml:link rel="alternate" hreflang="en" href="{en_url}"/>')
            lines.append(f'    <xhtml:link rel="alternate" hreflang="vi" href="{vi_url}"/>')
            lines.append(f'    <xhtml:link rel="alternate" hreflang="x-default" href="{en_url}"/>')
            lines.append("  </url>")
    lines.append("</urlset>")
    (DIST / "sitemap.xml").write_text("\n".join(lines) + "\n", encoding="utf-8")


def main():
    if not (DIST / "index.html").exists():
        raise SystemExit("dist/index.html not found — run npm run build first")
    httpd, port = serve()
    origin = f"http://127.0.0.1:{port}"
    outputs = {}
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        for locale in ("en", "vi"):
            for route in ROUTES:
                url_path = full_urls(route, vi=(locale == "vi"))
                context = browser.new_context(
                    viewport={"width": 1440, "height": 900},
                    reduced_motion="no-preference",
                )
                page = context.new_page()
                page.goto(origin + url_path, wait_until="networkidle", timeout=60000)
                try:
                    page.evaluate("document.fonts && document.fonts.ready")
                except Exception:
                    pass
                page.wait_for_timeout(450)
                page.evaluate(
                    """() => {
                      document.querySelectorAll('.craft-reveal').forEach(el => el.classList.add('is-visible'));
                      document.querySelectorAll('.study-media').forEach(el => el.classList.add('is-loaded'));
                    }"""
                )
                page.wait_for_timeout(120)
                html = "<!DOCTYPE html>\n" + page.evaluate("document.documentElement.outerHTML")
                outputs[url_path] = html
                print(f"  prerendered {url_path} ({len(html)} bytes)")
                context.close()
        browser.close()
    httpd.shutdown()
    for url_path, html in outputs.items():
        target = write_output(url_path, html)
        print(f"  wrote {target.relative_to(ROOT)}")
    build_sitemap()
    print(f"Wrote {DIST / 'sitemap.xml'} ({len(ROUTES) * 2} URLs)")


if __name__ == "__main__":
    main()
