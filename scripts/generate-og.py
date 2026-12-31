#!/usr/bin/env python3
"""Generate the 1200x630 Open Graph share card at public/og-image.png."""
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "og-image.png"

HTML = """<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box}body{margin:0;width:1200px;height:630px;font-family:'Segoe UI',system-ui,-apple-system,sans-serif;
background:radial-gradient(circle at 82% 18%, rgba(73,194,223,.55), transparent 42%),
radial-gradient(circle at 14% 88%, rgba(46,199,116,.42), transparent 46%),
linear-gradient(135deg,#2d2e5f 0%,#4b3a94 45%,#355a7a 100%);color:#fff;overflow:hidden}
.wrap{position:relative;width:100%;height:100%;padding:56px 64px;display:flex;flex-direction:column;justify-content:space-between}
.dots span{position:absolute;border-radius:50%;opacity:.45}
.d1{width:90px;height:90px;background:#efc940;right:120px;top:60px}
.d2{width:46px;height:46px;background:#f36f8f;right:260px;top:170px}
.d3{width:64px;height:64px;background:#49c2df;left:70px;top:360px}
.d4{width:30px;height:30px;background:#2ec774;left:220px;top:140px}
.brand{font-family:Georgia,'Times New Roman',serif;font-style:italic;font-weight:700;font-size:44px;line-height:1;color:#fff;position:relative;z-index:2}
.brand span{color:#efc940}
.kicker{margin-top:12px;font-size:16px;letter-spacing:.18em;text-transform:uppercase;font-weight:700;color:#dbe9ff;opacity:.9;position:relative;z-index:2}
h1{font-size:62px;line-height:1.06;letter-spacing:-.02em;margin:0;max-width:840px;font-weight:800;position:relative;z-index:2;text-shadow:0 8px 30px rgba(0,0,0,.25)}
h1 em{font-style:normal;color:#efc940}
.sub{margin-top:18px;font-size:23px;line-height:1.45;max-width:760px;color:#e8f1ff;position:relative;z-index:2}
.row{display:flex;align-items:center;gap:14px;position:relative;z-index:2}
.pill{padding:12px 22px;border-radius:999px;background:#fff;color:#2d2e5f;font-weight:800;font-size:19px}
.url{font-size:19px;font-weight:700;color:#e8f1ff}
.tech{display:flex;gap:10px;margin-top:18px;position:relative;z-index:2}
.tech span{padding:8px 14px;border-radius:999px;font-size:15px;font-weight:700;border:1px solid rgba(255,255,255,.28);background:rgba(255,255,255,.1);color:#fff}
</style></head><body><div class="wrap">
<div class="dots"><span class="d1"></span><span class="d2"></span><span class="d3"></span><span class="d4"></span></div>
<div><div class="brand">Tung<span>ND</span></div><div class="kicker">Senior Web Developer &amp; Solution Architect</div></div>
<div><h1>I build scalable platforms &amp; <em>AI-augmented</em> products.</h1>
<div class="sub">7+ years in PHP, Laravel, Vue &amp; AWS — fintech payment gateways, enterprise platforms and lean serverless delivery.</div>
<div class="tech"><span>PHP · Laravel</span><span>Vue 3</span><span>AWS Serverless</span><span>AI Workflow</span></div></div>
<div class="row"><span class="pill">Book a call → tungnd.tech</span><span class="url">Open to senior roles &amp; freelance</span></div>
</div></body></html>"""

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1200, "height": 630})
    page.set_content(HTML)
    page.wait_for_timeout(300)
    page.screenshot(path=str(OUT))
    browser.close()
print(f"Wrote {OUT}")
