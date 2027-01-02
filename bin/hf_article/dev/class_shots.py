"""Both views of the class-of-2026 figures, with the geometry test of check.py. From bin/hf_article, harness on 4035:  python dev/class_shots.py [--webkit]"""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
sys.path.insert(0, str(Path(__file__).parent)); from check import geometry, shots
URL = "http://127.0.0.1:4035/bin/hf_article/dev/harness.html?f=class2026,race90,fade30"; wk = "--webkit" in sys.argv
with sync_playwright() as pw:
    b = (pw.webkit if wk else pw.chromium).launch()
    for w in (1280, 390):
        p = b.new_page(viewport={"width": w, "height": 900}); bad = []
        p.on("pageerror", lambda e: bad.append(str(e))); p.on("console", lambda m: m.type == "error" and bad.append(m.text)); p.goto(URL)
        p.wait_for_function("document.querySelectorAll('.viz .ctl').length>1 && document.querySelector('#fig-fade30 svg')")
        for v in "ab":
            for k in ("class2026", "race90", "fade30"):
                f = p.locator(f"#fig-{k}")
                if v == "b" and k == "fade30": continue
                if v == "b": f.locator(".seg button").nth(1).click(); p.mouse.move(2, 2); p.wait_for_timeout(80)
                f.screenshot(path=shots / f"{k}-{v}-{w}{'-wk' if wk else ''}.png"); e = f.evaluate(geometry)
                if e: bad.append((k, v, e))
        print(w, bad or "ok")
    b.close()
