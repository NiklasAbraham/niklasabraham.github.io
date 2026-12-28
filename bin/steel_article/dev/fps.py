"""Frame cost of the drawn works: py dev/fps.py -> per figure frames/s and script ms per frame, both engines (preview on 4013)"""
import sys
from playwright.sync_api import sync_playwright
J = """() => new Promise(r => { const R = window.requestAnimationFrame; let n = 0, js = 0; const t = performance.now(); const W = window.requestAnimationFrame = (f) => R.call(window, (q) => { const a = performance.now(); f(q); js += performance.now() - a; });
 const c = () => { n++; performance.now() - t > 2500 ? (window.requestAnimationFrame = R, r([Math.round(n / 2.5), +(js / n).toFixed(1)])) : R.call(window, c); }; R.call(window, c); })"""
with sync_playwright() as pw:
    for name in ('chromium', 'webkit'):
        b = getattr(pw, name).launch(); p = b.new_page(viewport={'width': 1280, 'height': 900}); p.goto('http://127.0.0.1:4013/blog/2026/steel/', wait_until='load')
        p.wait_for_timeout(800); print(name, 'top of page, no drawing', p.evaluate(J))
        for i in ('works-run', 'works-4', 'works-7', 'works-13'):
            p.evaluate("i => document.getElementById(i).scrollIntoView({block:'center'})", i); p.wait_for_function("i => document.querySelector('#' + i + ' .w-stage').classList.contains('ready')", arg=i, timeout=30000); p.wait_for_timeout(1200)
            print(name, i, p.evaluate(J), flush=True)
        b.close()
