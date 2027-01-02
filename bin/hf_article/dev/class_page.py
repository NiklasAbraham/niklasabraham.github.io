"""The three class-of-2026 figures in the real page: scroll to each, wait, count marks, screenshot. python class_page.py [url] [--webkit]"""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
U = next((a for a in sys.argv[1:] if a.startswith("http")), "http://127.0.0.1:4034/blog/2026/hugging-face-downloads/"); wk = "--webkit" in sys.argv
with sync_playwright() as pw:
    b = (pw.webkit if wk else pw.chromium).launch(); ok = True
    for w in (1280, 390):
        p = b.new_page(viewport={"width": w, "height": 900}); bad = []; p.on("pageerror", lambda e: bad.append(str(e))); p.on("console", lambda m: m.type == "error" and bad.append(m.text)); p.goto(U)
        for k in ("class2026", "race90", "fade30"):
            f = p.locator(f"#fig-{k}"); f.scroll_into_view_if_needed()
            try: p.wait_for_function("k=>document.querySelector('#fig-'+k+' .viz').querySelectorAll('circle,path,.rw,.cl-row').length>2", arg=k, timeout=8000)
            except Exception: bad.append("empty " + k)
            p.wait_for_timeout(300); f.screenshot(path=Path(__file__).parent / f"shots/page-{k}-{w}{'-wk' if wk else ''}.png")
        over = p.evaluate("document.documentElement.scrollWidth-innerWidth"); print("webkit" if wk else "chromium", w, bad or "ok", "overflow", over); ok &= not bad
    b.close(); sys.exit(not ok)
