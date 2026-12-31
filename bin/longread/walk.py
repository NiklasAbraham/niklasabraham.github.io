#!/usr/bin/env python3
"""Walks a whole post and mounts every figure: walk.py <url> [--w 1280] [--webkit] [--sheet name] [--ids a,b]. Prints errors, unmounted figures, small or cut text, overflow; writes contact sheets of the figures."""
import argparse, io, os, sys, json
from pathlib import Path
PY = Path.home() / "code/MasterThesis/050_system/pyenv/py"
if "LR_PY" not in os.environ: os.environ["LR_PY"] = "1"; os.execv(str(PY), [str(PY), *sys.argv])
from PIL import Image
from playwright.sync_api import sync_playwright
a = argparse.ArgumentParser(); a.add_argument("url"); a.add_argument("--w", type=int, default=1280); a.add_argument("--webkit", action="store_true"); a.add_argument("--sheet"); a.add_argument("--ids", default=""); a = a.parse_args(); seen = set(); shots = []
def say(m):
    if m not in seen: seen.add(m); print(m)
with sync_playwright() as p:
    b = (p.webkit if a.webkit else p.chromium).launch(); pg = b.new_page(viewport={"width": a.w, "height": 1000}, device_scale_factor=1)
    pg.on("pageerror", lambda e: say("ERROR " + e.message[:250])); pg.on("console", lambda m: m.type == "error" and say("console " + m.text[:250])); pg.on("response", lambda r: r.status >= 400 and say(f"{r.status} {r.url[:160]}"))
    pg.goto(a.url, wait_until="load"); pg.add_style_tag(content="header.sticky-top,.fixed-top,#da-railbtn{visibility:hidden!important}")
    ids = [i for i in pg.evaluate("[...document.querySelectorAll('figure.lr-fig')].map(f => f.id)") if not a.ids or i in a.ids.split(",")]
    for i in ids:
        l = pg.locator(f"[id='{i}']"); l.scroll_into_view_if_needed()
        try: pg.wait_for_function("(i) => { const f = document.getElementById(i); return !f.dataset.lr || f.dataset.ready }", arg=i, timeout=15000)
        except Exception: say(f"NOT MOUNTED {i}"); continue
        pg.wait_for_timeout(350)
        r = pg.evaluate("""(i) => { const f = document.getElementById(i), r = f.getBoundingClientRect(), o = new Set(), s = new Set(); for (const t of f.querySelectorAll('svg text')) { const b = t.getBoundingClientRect(); if (!b.width || !t.textContent.trim()) continue; const m = t.getScreenCTM(), z = parseFloat(getComputedStyle(t).fontSize) * Math.hypot(m.a, m.b); if (z < 10.4) s.add(t.textContent.slice(0, 18) + ' ' + z.toFixed(1)); if (b.right > r.right + 1 || b.left < r.left - 1) o.add(t.textContent.slice(0, 24)); } const st = f.querySelector('.lr-stage'); return [Math.round(r.height), f.dataset.ready || '', [...s].slice(0, 3), [...o].slice(0, 3), st && st.scrollWidth > st.clientWidth + 2 ? 'stage wider' : ''] }""", i)
        if r[1] == "error" or r[2] or r[3] or r[4] or r[0] < 120 or r[0] > 1500: say(f"{i}: {json.dumps(r, ensure_ascii=False)}")
        if a.sheet:
            try: shots.append((i, Image.open(io.BytesIO(l.screenshot(timeout=8000))).convert("RGB")))
            except Exception as e: say(f"no picture of {i}")
    if pg.evaluate("document.documentElement.scrollWidth > innerWidth"): say("PAGE OVERFLOWS " + str(pg.evaluate("[...document.querySelectorAll('article *')].filter(e => e.getBoundingClientRect().right > innerWidth + 1).slice(0,4).map(e => e.tagName + '.' + e.className + ' ' + (e.id || e.textContent.slice(0, 30)))")))
    b.close()
print(len(ids), "figures")
if a.sheet:
    n = 0; cw = 640 if a.w > 600 else 390; cols = 3 if a.w > 600 else 5
    for k in range(0, len(shots), 9 if a.w > 600 else 10):
        part = [im.resize((cw, max(1, round(im.height * cw / im.width)))) for _, im in shots[k:k + (9 if a.w > 600 else 10)]]; hs = [0] * cols; pos = []
        for im in part: c = hs.index(min(hs)); pos.append((c * (cw + 10), hs[c])); hs[c] += im.height + 10
        sh = Image.new("RGB", (cols * (cw + 10), max(hs)), "#888"); [sh.paste(im, q) for im, q in zip(part, pos)]
        o = Path.home() / f"code/NiklasOS/040_desk/shots/longread/walk_{a.sheet}_{a.w}_{n}.png"; o.parent.mkdir(exist_ok=True, parents=True); sh.save(o); print(o, sh.size, " ".join(i for i, _ in shots[k:k + 9])); n += 1
