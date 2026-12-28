# clicks through every control of the six charts in WebKit (Safari's engine): errors, NaN in the drawing, texts leaving the picture; contact pictures in shots/wk_*.png
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
W = int(sys.argv[1]) if len(sys.argv) > 1 else 1280; KS = (sys.argv[2] if len(sys.argv) > 2 else 'phase,quench,flow,copper,race,cost').split(','); out = Path(__file__).parent / 'shots'; err = []; n = 0
BAD = """(id) => { const f = document.getElementById(id), s = f.querySelector('.bx-stage svg'), b = s.getBoundingClientRect(), r = []; if (/NaN|undefined|Infinity/.test(s.outerHTML + f.querySelector('.tb-read').textContent)) r.push('NaN'); s.querySelectorAll('text').forEach((t) => { const q = t.getBoundingClientRect(); if (q.width && (q.left < b.left - 1 || q.right > b.right + 1 || q.top < b.top - 1 || q.bottom > b.bottom + 1)) r.push('out: ' + t.textContent); }); return r; }"""
with sync_playwright() as p:
    b = p.webkit.launch(); g = b.new_page(viewport={'width': W, 'height': 1000}); g.on('pageerror', lambda e: err.append(str(e))); g.on('console', lambda m: err.append(m.text) if m.type == 'error' else None)
    g.goto('http://127.0.0.1:4014/blog/2026/steel/', wait_until='load')
    for k in KS:
        i = 'st-' + k; g.evaluate("(i) => document.getElementById(i).scrollIntoView({block:'center'})", i); g.wait_for_timeout(700)
        def look(what):
            global n; n += 1
            for r in g.evaluate(BAD, i): print(k, what, r)
        look('start')
        for j in range(g.locator(f'#{i} .bx-ctrl button').count()):
            q = g.locator(f'#{i} .bx-ctrl button').nth(j); t = q.text_content(); q.click(); g.wait_for_timeout(120); look(t)
            if k == 'flow': g.locator(f'#{i}').screenshot(path=str(out / f'wk_flow_{j}_{W}.png'))
        if k == 'race': g.wait_for_timeout(300); g.locator(f'#{i} .bx-play').click() if g.locator(f'#{i} .bx-play').text_content() == 'Play' else None; g.wait_for_timeout(2600); look('playing'); print('race while playing:', g.locator(f'#{i} .tb-read').text_content()[:60]); g.locator(f'#{i}').screenshot(path=str(out / f'wk_race_{W}.png')); g.wait_for_timeout(19000); print('race at the end:', g.locator(f'#{i} .tb-read').text_content()[:60], g.locator(f'#{i} .bx-play').text_content())
        for j in range(g.locator(f'#{i} input[type=range]').count()):
            for v in ('min', 'max'):
                g.evaluate("([i,j,v]) => { const r = document.querySelectorAll('#' + i + ' input[type=range]')[j]; r.value = r[v]; r.dispatchEvent(new Event('input', {bubbles: true})); }", [i, j, v]); g.wait_for_timeout(750 if k == 'race' else 60); look(f'slider {j} {v}')
        if k == 'flow':
            for u in range(g.locator(f'#{i} g[role=button]').count()): g.locator(f'#{i} g[role=button]').nth(u).focus(); g.keyboard.press('Enter'); g.wait_for_timeout(100); look(f'unit {u}'); g.keyboard.press('Escape')
            g.locator(f'#{i}').screenshot(path=str(out / f'wk_flow_unit_{W}.png'))
    print('states', n, 'errors', len(err), err[:4], 'page wider by', g.evaluate('document.documentElement.scrollWidth - innerWidth')); b.close()
