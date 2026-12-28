"""Puts the article with the new moving figures beside the old one in the preview: /blog/2026/steel-anatomy/. Touches nothing the live site is built from.
Usage: stage.py   (after dev/preview.sh; page: http://127.0.0.1:4013/blog/2026/steel-anatomy/)"""
import re, shutil, sys
from pathlib import Path
A = Path(__file__).resolve().parent; R = A.parents[2]; SITE = Path.home() / '.cache/steel-preview/site'; O = SITE / 'blog/2026/steel-anatomy'
shutil.rmtree(O, ignore_errors=True); (O / 'js').mkdir(parents=True)
(O / 'steel-article').mkdir()
for q in (R / 'assets/steel-article').iterdir(): (O / 'steel-article' / q.name).symlink_to(q)
(O / 'steel-article/iso').mkdir()
# name of the machine -> its fragment, the figure it replaces, the older figure it takes over (None: nothing)
ISO = {'table': ('walk/f_table', 'works-run', None), 'caster': ('walk/g_caster', 'works-9', None), 'furnace': ('anatomy/single/out/furnace', 'works-4', 'st-furnace'), 'coke': ('anatomy/single/out/coke', 'works-2', None),
       'converter': ('anatomy/single/out/converter', 'works-7', 'st-blow'), 'arc': ('anatomy/single/out/arc', 'works-12', None), 'ladle': ('anatomy/single/out/ladle', 'works-8', None), 'mill': ('anatomy/single/out/mill', 'works-10', 'st-strip'), 'hydrogen': ('anatomy/single/out/hydrogen', 'works-13', None)}
have = {}
for k, (d, new, old) in ISO.items():
    f = A.parent / d / 'fragment.html'
    if f.exists(): shutil.copy(f, O / f'steel-article/iso/{k}.html'); have[k] = (new, old)
(O / 'food-article').symlink_to(R / 'assets/food-article')
for f in ('tbm-ui.js', 'steel-phys-core.js', 'steel-works.js'): shutil.copy(R / 'assets/js' / f, O / 'js' / f)
shutil.copy(A / 'house.mjs', O / 'js/steel-house.js'); shutil.copy(A / 'charts/steel-charts.js', O / 'js/steel-charts.js')
s = (R / 'assets/js/steel-figs.js').read_text()
s = s.replace("import * as P from './steel-phys-core.js?v=1';", "import * as P from './steel-phys-core.js?v=1';\nimport { CHART } from './steel-charts.js?v=1';", 1)
s = s.replace("const figs = [...document", "Object.assign(FIG, CHART);\n" + (A / 'page/loader.js').read_text() + "const figs = [...document", 1); assert s.count('CHART') == 2
(O / 'js/steel-figs.js').write_text(s)
h = (SITE / 'blog/2026/steel/index.html').read_text()
h, n = re.subn(r'/assets/js/steel-figs\.js\?v=\d+', 'js/steel-figs.js', h); assert n == 1, n
for k, (new, old) in have.items():
    m = re.search(rf'<figure class="concept bx st-works[^>]*id="{new}".*?</figure>', h, re.S); assert m, new
    t = re.search(r'<span class="concept-title">(.*?)</span>', m[0], re.S)[1]; c = re.search(r'<figcaption>(.*?)</figcaption>', m[0], re.S)[1]
    h = h.replace(m[0], f'<figure class="concept bx st-iso" id="{new}" data-iso="{k}"><header><span class="concept-kind">model</span><span class="concept-title">{t}</span></header><div class="si-slot"></div><figcaption>{c}</figcaption></figure>', 1)
    if old: h, n = re.subn(rf'<figure[^>]*id="{old}"[^>]*></figure>', '', h); assert n == 1, old
print('machines:', ', '.join(f'{k} {(O / f"steel-article/iso/{k}.html").stat().st_size // 1000} KB' for k in have))
h = h.replace('</head>', '<style>' + (A / 'steel-anatomy.css').read_text() + '</style></head>', 1)
(O / 'index.html').write_text(h); print(O)
