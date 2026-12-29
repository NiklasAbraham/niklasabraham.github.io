"""Drawn machines in Safari's engine: ~/code/MasterThesis/050_system/pyenv/py dev/wk.py <width> [base url] -> shots/skipost/wk_<width>_*.png (preview on 4015).
Loads each one, presses its last button or moves its first slider, and checks that the readout reacts."""
import os, sys
from playwright.sync_api import sync_playwright
W = int(sys.argv[1]); U = sys.argv[2] if len(sys.argv) > 2 else 'http://127.0.0.1:4015'; out = os.path.expanduser('~/code/NiklasOS/040_desk/shots/skipost/')
with sync_playwright() as pw:
    b = pw.webkit.launch(); p = b.new_page(viewport={'width': W, 'height': 900}); err = []
    p.on('pageerror', lambda e: err.append(str(e))); p.on('console', lambda m: err.append(m.text) if m.type == 'error' else None)
    p.goto(U + '/blog/2026/skiing/', wait_until='load')
    for i in p.eval_on_selector_all('[data-iso]', 'a => a.map(x => x.id)'):
        p.evaluate("i => document.getElementById(i).scrollIntoView({block:'center'})", i)
        try: p.wait_for_function("i => { const s = document.querySelector('#' + i + ' .si-slot'); return !s || s.querySelector('svg') || s.shadowRoot || [...s.children].some(c => c.shadowRoot); }", arg=i, timeout=20000); ok = 'loaded'
        except Exception: ok = 'NOT LOADED'
        p.wait_for_timeout(900); T = "i => document.querySelector('#' + i).innerText + [...document.querySelectorAll('#' + i + ' *')].map(e => e.shadowRoot ? e.shadowRoot.textContent : '').join('')"
        a = p.evaluate(T, i); r = p.locator(f'#{i} input[type=range]').first
        if p.locator(f'#{i} input[type=range]').count(): r.evaluate("e => { e.value = +e.min + .25 * (e.max - e.min); e.dispatchEvent(new Event('input', {bubbles: true})); e.dispatchEvent(new Event('change', {bubbles: true})); }"); how = 'slider'
        else: p.locator(f'#{i} .si-slot button').last.click(); how = 'button'
        p.wait_for_timeout(1500); print(W, i, ok, how, 'reacts' if p.evaluate(T, i) != a else 'NO CHANGE', flush=True); p.locator('#' + i).screenshot(path=f'{out}wk_{W}_{i}.png')
    print(W, 'errors', err[:5]); b.close()
