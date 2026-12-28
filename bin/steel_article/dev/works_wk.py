"""Drawn works in Safari's engine: ~/code/MasterThesis/050_system/pyenv/py dev/works_wk.py -> shots/steel/wk_*.png (preview on 4013)"""
import os
from playwright.sync_api import sync_playwright
out = os.path.expanduser('~/code/NiklasOS/040_desk/shots/steel/')
with sync_playwright() as pw:
    b = pw.webkit.launch()
    for W in (1280, 390):
        p = b.new_page(viewport={'width': W, 'height': 900}); err = []
        p.on('pageerror', lambda e: err.append(str(e))); p.on('console', lambda m: err.append(m.text) if m.type == 'error' else None)
        p.goto('http://127.0.0.1:4013/blog/2026/steel/', wait_until='load')
        for i in p.eval_on_selector_all('[data-works]', 'a => a.map(x => x.id)'):
            p.evaluate("i => document.getElementById(i).scrollIntoView({block:'center'})", i)
            try: p.wait_for_function("i => document.querySelector('#' + i + ' .w-stage').classList.contains('ready')", arg=i, timeout=30000); ok = 'ready'
            except Exception: ok = 'NOT READY'
            p.wait_for_timeout(1800); p.locator('#' + i).screenshot(path=f'{out}wk_{W}_{i}.png')
            fps = p.evaluate("() => new Promise(r => { let n = 0, t = performance.now(); const f = () => { n++; performance.now() - t > 1500 ? r(Math.round(n / 1.5)) : requestAnimationFrame(f); }; f(); })")
            print(W, i, ok, fps, 'frames/s', flush=True)
        c = p.evaluate("() => [...document.querySelectorAll('video[data-clip], .st-clip video')].map(v => [v.currentSrc || v.src, v.readyState, v.error && v.error.code])")
        print(W, 'clips', c, 'errors', err[:5]); p.close()
    b.close()
