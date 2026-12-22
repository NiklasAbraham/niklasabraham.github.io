#!/usr/bin/env python3
"""Join prose/*.md into the post: numbers the sections, builds the contents list, checks figures and reference keys.
Edit the prose files, never the post. Usage: python3 bin/tbm_article/assemble.py"""
import re, sys
from pathlib import Path
R = Path(__file__).resolve().parents[2]; P = R / 'bin/tbm_article/prose'
POST = R / ('_posts/2026-12-22-tunnel-boring-machine.md' if '--publish' in sys.argv else 'bin/tbm_article/dev/post.md')  # a draft until it is ready: the live site is built from the working tree
rd = lambda n: (P / n).read_text() if (P / n).exists() else ''
head, tech, biz, limits, bl = rd('head.md'), rd('tech.md'), rd('business.md'), rd('limits.md'), rd('business_limits.md').strip()
# the section on the reel stands first, whichever file it is written in
reel = rd('reel.md')
body = '\n\n'.join(x.strip() for x in (reel, tech, biz, limits.replace('@@BIZLIMITS@@', bl)) if x.strip())
n = 0; toc = []; parts = []
def num(m):
    global n; n += 1; toc.append((m[1], m[2])); return f'<h2 id="{m[1]}"><span class="num">{n:02d}</span>{m[2]}</h2>'
body = re.sub(r'<h2 id="([^"]+)"><span class="num">\d+</span>(.*?)</h2>', num, body)
nav = '<nav class="da-toc" markdown="0">\n<span class="lbl">Contents</span>\n<ol>\n' + '\n'.join(f'<li><a href="#{i}">{re.sub("<[^>]+>", "", t)}</a></li>' for i, t in toc) + '\n</ol>\n</nav>'
figs = re.findall(r'include tbm\.html kind="([^"]+)"', body); d3 = [f for f in figs if f.startswith('d3:')]
words = len(re.sub(r'\{%.*?%\}|<[^>]+>', ' ', body).split()); read = round((words / 230 + 1.5 * len(figs)) / 5) * 5
out = head.replace('@@READ@@', str(read)).replace('@@FIGS@@', str(len(figs))).replace('@@D3@@', str(len(d3))).replace('@@PARTS@@', rd('parts.md').strip()).replace('@@TOC@@', nav) + body + '\n'
err = []
keys = set(); 
for f in ('refs_tech.yml', 'refs_biz.yml'):
    p = R / '_data/tbm_article' / f
    ks = re.findall(r'^- \{?\s*key: "?([\w.-]+)', p.read_text(), re.M) if p.exists() else []
    for k in ks:
        if k in keys: err.append(f'duplicate key {k}')
        keys.add(k)
used = set(re.findall(r'tbm-ref\.html k="([^"]+)"', out))
err += [f'missing ref {k}' for k in sorted(used - keys)]
if len(set(figs)) != len(figs): err.append('a figure is used twice')
ids = [i for i, _ in toc]
if len(set(ids)) != len(ids): err.append('duplicate section id')
for a in re.findall(r'\]\(#([\w-]+)\)', out):
    if a not in ids and a.replace(':', '-') not in [f.replace(':', '-') for f in figs]: err.append(f'dead anchor #{a}')
if '@@' in out: err.append('placeholder left')
if '—' in out: err.append('em dash in the prose')
POST.write_text(out)
print(f'{n} sections, {len(figs)} figures ({len(d3)} 3D), {words} words, {read} min; unused refs: {sorted(keys - used)}')
print('\n'.join(err) or 'ok'); sys.exit(bool(err))
