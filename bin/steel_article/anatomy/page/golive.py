"""Puts the new moving figures (one anatomy style) into a copy of the site, or into the site itself.
  golive.py preview          mirror of the repository in ~/.cache/steel-anat/repo with all changes, draft assembled there; the real files stay untouched
  golive.py apply            the same changes in this repository (then assemble.py --publish and a site build put them live). Only on Niklas's word.
What changes: _includes/st-iso.html, _sass/_steel_article.scss, assets/js/steel-{figs,charts,house}.js, assets/steel-article/iso/, prose/*.md, assemble.py, and two repairs in assets/js/figure-tools.js (page/figure_tools_patch.py)"""
import re, shutil, subprocess, sys
from pathlib import Path
A = Path(__file__).resolve().parents[1]; REAL = A.parents[2]; mode = sys.argv[1] if len(sys.argv) > 1 else 'preview'; assert mode in ('preview', 'apply')
ISO = {'table': 'walk/f_table', 'caster': 'walk/g_caster'}; SINGLE = ('furnace', 'coke', 'converter', 'arc', 'ladle', 'mill', 'hydrogen')
if (A / 'single/out/caster/fragment.html').exists(): ISO['caster'] = 'anatomy/single/out/caster'
ISO.update({k: f'anatomy/single/out/{k}' for k in SINGLE})
have = {k: A.parent / d / 'fragment.html' for k, d in ISO.items() if (A.parent / d / 'fragment.html').exists()}
R = REAL
if mode == 'preview':
    R = Path.home() / '.cache/steel-anat/repo'; R.mkdir(parents=True, exist_ok=True); rs = lambda *a: subprocess.run(['rsync', '-a', '--delete', *a], check=True)
    for d in ('_data', '_includes', '_layouts', '_sass', '_plugins'): rs(f'{REAL}/{d}/', f'{R}/{d}/')
    for f in ('_config.yml', 'Gemfile'): shutil.copy(REAL / f, R / f)
    (R / 'bin/steel_article').mkdir(parents=True, exist_ok=True)
    rs('--exclude', 'anatomy', '--exclude', 'walk', '--exclude', 'cache', '--exclude', 'photos/cache', '--exclude', 'works', f'{REAL}/bin/steel_article/', f'{R}/bin/steel_article/')
    (R / 'assets').mkdir(exist_ok=True)
    for q in (REAL / 'assets').iterdir():
        t = R / 'assets' / q.name
        if q.name in ('js', 'css', 'json'): rs(f'{q}/', f'{t}/')
        elif q.name == 'steel-article':
            t.mkdir(exist_ok=True)
            for s in q.iterdir():
                if not (t / s.name).exists(): (t / s.name).symlink_to(s)
        elif not t.exists(): t.symlink_to(q)
B = R / 'bin/steel_article'
# files
shutil.copy(A / 'page/st-iso.html', R / '_includes/st-iso.html')
shutil.copy(A / 'page/steel-figs.js', R / 'assets/js/steel-figs.js'); shutil.copy(A / 'charts/steel-charts.js', R / 'assets/js/steel-charts.js'); shutil.copy(A / 'house.mjs', R / 'assets/js/steel-house.js')
(R / 'assets/steel-article/iso').mkdir(exist_ok=True)
for k, f in have.items(): shutil.copy(f, R / f'assets/steel-article/iso/{k}.html')
for p in (A / 'page/posters').glob('*.webp'): shutil.copy(p, R / 'assets/steel-article/iso' / p.name)
S = R / '_sass/_steel_article.scss'; s = S.read_text(); mark = '// --- one style for all moving figures (bin/steel_article/anatomy/steel-anatomy.css) ---\n'
css = re.sub(r'/\*(.*?)\*/', lambda m: '//' + m[1].rstrip(), (A / 'steel-anatomy.css').read_text()); S.write_text(s.split(mark)[0].rstrip('\n') + '\n' + mark + css)
# the download button of all long reads
exec((A / 'page/figure_tools_patch.py').read_text()); T = R / 'assets/js/figure-tools.js'; T.write_text(patch(T.read_text()))
# prose
exec((A / 'page/texts.py').read_text())   # FIG: id -> (name, title, caption); TEXT: (file, old, new); DROP: kinds of charts that moved into a machine
P = {f.name: f.read_text() for f in (B / 'prose').glob('*.md')}
def sub(name, old, new):
    if new and new in P[name] and old not in P[name]: return
    assert P[name].count(old) == 1, (name, P[name].count(old), old[:80]); P[name] = P[name].replace(old, new)
for i, (k, title, cap) in FIG.items():
    if k not in have: print('not built yet, the old figure stays:', k); continue
    assert '"' not in title + cap, i; n = 0
    for f in P:
        P[f], m = re.subn(r'\{% include (?:st-walk|st-iso)\.html id="' + i + r'"[^%]*(?:%(?!\})[^%]*)*%\}', lambda _: f'{{% include st-iso.html id="{i}" name="{k}" title="{title}" caption="{cap}" %}}', P[f]); n += m
    assert n == 1, (i, n)
    if k in DROP:
        for f in P: P[f] = re.sub(r'\{% include st\.html kind="' + DROP[k] + r'"[^%]*(?:%(?!\})[^%]*)*%\}\n\n', '', P[f])
    for name, old, new in TEXT.get(k, []): sub(name, old, new)
for name, old, new in TEXT['all']: sub(name, old, new)
for f, t in P.items(): (B / 'prose' / f).write_text(t)
M = B / 'assemble.py'; m = M.read_text()
if 'st-iso' not in m:
    m = m.replace('st-clip|st-walk)', 'st-clip|st-walk|st-iso)').replace('re.findall(r"include st\\.html", body)', 're.findall(r"include (?:st|st-iso)\\.html", body)').replace("re.findall(r'st\\.html kind=\"(\\w+)\"', out)}", "re.findall(r'st\\.html kind=\"(\\w+)\"', out)} | set(re.findall(r'st-iso\\.html id=\"([\\w-]+)\"', out))").replace('-photo|-walk)', '-photo|-walk|-iso)')
    assert m.count('st-iso') == 3 and '-walk|-iso)' in m, m.count('st-iso'); M.write_text(m)
print('machines:', ', '.join(f'{k} {f.stat().st_size // 1000} KB' for k, f in have.items()))
r = subprocess.run([sys.executable, str(M)], capture_output=True, text=True); print(r.stdout, r.stderr[-800:]); sys.exit(r.returncode)
