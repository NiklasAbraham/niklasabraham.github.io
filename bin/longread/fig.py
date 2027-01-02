#!/usr/bin/env python3
"""Renders one figure module with the real style: fig.py <x> <module[:export]> [--steps 0,3,6] [--w 1280,390] [--webkit] [--wait 1.2] [--js "code run after mount, el = stage"]
Prints page errors, small text and overflow, and the path of one contact sheet. At most 2 at a time over all sessions (lock)."""
import argparse, fcntl, functools, http.server, io, json, os, subprocess, sys, threading, time
from pathlib import Path
R = Path(__file__).resolve().parents[2]; PY = Path.home() / "code/MasterThesis/050_system/pyenv/py"
if "LR_PY" not in os.environ: os.environ["LR_PY"] = "1"; os.execv(str(PY), [str(PY), *sys.argv])
from PIL import Image
from playwright.sync_api import sync_playwright
a = argparse.ArgumentParser(); a.add_argument("x"); a.add_argument("mod"); a.add_argument("--steps", default=""); a.add_argument("--w", default="1280,390"); a.add_argument("--webkit", action="store_true"); a.add_argument("--raw", action="store_true", help="also keep every picture at its own size"); a.add_argument("--full", action="store_true", help="as wide as the screen"); a.add_argument("--wait", type=float, default=1.2); a.add_argument("--js", default=""); a = a.parse_args()
t0 = time.time(); lock = None
while not lock:
    for i in range(2):
        f = open(f"/tmp/lr_fig_{i}.lock", "w")
        try: fcntl.flock(f, fcntl.LOCK_EX | fcntl.LOCK_NB); lock = f; break
        except OSError: f.close()
    else: time.sleep(0.5)
PAGE = f"""<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><link rel=stylesheet href="/assets/vendor/fonts/inter/inter.css"><link rel=stylesheet href="/bin/longread/dev/main.css"><style>body{{margin:0;padding:12px;background:#fff}}article{{max-width:820px;margin:0 auto!important;padding:0!important}}</style>
<body><article class="da en stl lr lr-{a.x}" data-lr-post="{a.x}"><figure class="lr-fig{" lr-full" if a.full else ""}" id="f" data-lr="{a.mod}"><header><span class="lr-title">{a.mod}</span></header><div class="lr-stage" style="min-height:300px"></div><figcaption>caption</figcaption></figure></article><script type=module src="/assets/js/lr/lr.js?v={time.time()}"></script>"""
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s, *k, **q): super().__init__(*k, directory=str(R), **q)
    def log_message(s, *k): pass
    def end_headers(s): s.send_header("Cache-Control", "no-store"); super().end_headers()
    def do_GET(s):
        if s.path.startswith("/fig"): b = PAGE.encode(); s.send_response(200); s.send_header("Content-Type", "text/html"); s.send_header("Content-Length", str(len(b))); s.end_headers(); s.wfile.write(b)
        else: super().do_GET()
H.extensions_map = {**H.extensions_map, ".mjs": "text/javascript", ".js": "text/javascript"}
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), H); threading.Thread(target=srv.serve_forever, daemon=True).start()
CHECK = """() => { const f = document.querySelector('#f'), r = f.getBoundingClientRect(), o = [], small = new Set(); for (const t of f.querySelectorAll('svg text')) { if (!t.textContent.trim()) continue; const b = t.getBoundingClientRect(); if (!b.width) continue; const m = t.getScreenCTM(), z = parseFloat(getComputedStyle(t).fontSize) * Math.hypot(m.a, m.b); if (z < 11.4) small.add(t.textContent.slice(0, 24) + ' ' + z.toFixed(1) + 'px'); if (b.right > r.right + 1 || b.left < r.left - 1) o.push(t.textContent.slice(0, 30)); } return {ready: f.dataset.ready, h: Math.round(r.height), out: o.slice(0, 6), small: [...small].slice(0, 6), wide: document.documentElement.scrollWidth > innerWidth} }"""
shots = []; seen = set()
with sync_playwright() as p:
    b = (p.webkit if a.webkit else p.chromium).launch()
    for w in map(int, a.w.split(",")):
        pg = b.new_page(viewport={"width": w, "height": 1000}, device_scale_factor=1 if w > 600 else 1.5)
        say = lambda m: (seen.add(m), print(m))[1] if m not in seen else None
        pg.on("pageerror", lambda e: say(f"ERROR {e.message[:300]}")); pg.on("console", lambda m: m.type == "error" and say(f"console {m.text[:300]}"))
        pg.goto(f"http://127.0.0.1:{srv.server_port}/fig")
        try: pg.wait_for_function("document.querySelector('#f').dataset.ready", timeout=20000)
        except Exception: say("ERROR not ready after 20 s")
        if a.js: pg.evaluate("(c) => new Function('el', c)(document.querySelector('.lr-stage'))", a.js)
        pg.wait_for_timeout(int(a.wait * 1000)); print(w, json.dumps(pg.evaluate(CHECK), ensure_ascii=False))
        for st in (a.steps.split(",") if a.steps else [""]):
            if st: pg.evaluate("(k) => document.querySelector('.lr-stepper').lrGo(k)", int(st)); pg.wait_for_timeout(900)
            shots.append(Image.open(io.BytesIO(pg.locator("#f").screenshot())).convert("RGB"))
    b.close()
if a.raw:
    for i, im in enumerate(shots): q = Path.home() / f"code/NiklasOS/040_desk/shots/longread/{a.x}_{a.mod.replace(':', '_')}_{i}.png"; im.save(q); print(q, im.size)
H0 = 900; row, x, y, W = [], 0, 0, 2000; pos = []; rh = 0; ims = []
for im in shots:
    im = im if im.height <= 1500 else im.resize((round(im.width * 1500 / im.height), 1500)); z = min(1, 820 / im.width); im = im.resize((round(im.width * z), round(im.height * z)))
    if x + im.width > W and x: x = 0; y += rh + 12; rh = 0
    pos.append((x, y)); ims.append(im); x += im.width + 12; rh = max(rh, im.height)
sh = Image.new("RGB", (max(p[0] + i.width for p, i in zip(pos, ims)), y + rh), "#999")
for p_, i in zip(pos, ims): sh.paste(i, p_)
o = Path.home() / f"code/NiklasOS/040_desk/shots/longread/{a.x}_{a.mod.replace(':', '_')}{'_wk' if a.webkit else ''}.png"; o.parent.mkdir(exist_ok=True, parents=True); sh.save(o); print(o, sh.size, f"{time.time() - t0:.0f} s")
