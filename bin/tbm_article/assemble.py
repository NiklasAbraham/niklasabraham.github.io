#!/usr/bin/env python3
"""Join prose/*.md into the post: numbers the sections, builds the contents list, checks figures and reference keys.
Edit the prose files, never the post. Usage: python3 bin/tbm_article/assemble.py"""
import re, sys
from pathlib import Path
R = Path(__file__).resolve().parents[2]; P = R / 'bin/tbm_article/prose'
POST = R / ('_posts/2026-12-22-tunnel-boring-machine.md' if '--publish' in sys.argv else 'bin/tbm_article/dev/post.md')  # a draft until it is ready: the live site is built from the working tree
rd = lambda n: (P / n).read_text() if (P / n).exists() else ''
head, tech, biz, limits, bl = rd('head.md'), rd('tech.md'), rd('business.md'), rd('limits.md'), rd('business_limits.md').strip()
body = '\n\n'.join(x.strip() for x in (tech, biz, limits.replace('@@BIZLIMITS@@', bl)) if x.strip())
# short names for the contents rail (da-guide.js, data-rail="parts"); a section without one keeps its full title
SHORT = {'hole': 'Why a hole closes', 'machine': 'Taken apart', 'types': 'Four machine types', 'ground': 'Which for which ground',
         'head': 'The cutterhead', 'disc': 'Breaking rock', 'drive': 'Drive and bearing', 'face': 'Holding the face', 'screw': 'You drive',
         'thrust': 'Thrust', 'ring': 'Building a ring', 'settle': 'Settlement above', 'cycle': 'A day underground',
         'people': 'People at the face', 'launch': 'Start and arrival', 'wrong': 'When it goes wrong', 'makers': 'The makers',
         'history': 'Who went broke', 'china': 'How China overtook', 'order': 'How an order pays', 'price': 'Price of a machine',
         'bill': "Share of the bill", 'blast': 'Machine or dynamite', 'perkm': 'Cost per kilometre', 'risk': 'Who pays surprises',
         'trade': 'Trade war', 'india': 'India', 'boringco': 'The Boring Company', 'earn': 'Who earns', 'limits': 'What is unknown',
         'sources': 'Sources'}
ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI']
n = 0; p = 0; toc = []; groups = []
def walk(m):
    global n, p
    if m['part'] is not None:  # parts are numbered here, whatever the prose file says
        label = m['label']
        if label.startswith('Part '): label = 'Part ' + ROMAN[p]; p += 1
        groups.append((m['part'], []))
        return f'<p class="da-part">{label}<strong>{m["part"]}</strong></p>'
    n += 1; toc.append((m['id'], m['title']))
    if not groups: groups.append(('', []))
    groups[-1][1].append((n, m['id'], m['title']))
    rail = SHORT.get(m['id'])
    attr = f' data-rail="{rail}"' if rail else ''
    return f'<h2 id="{m["id"]}"{attr}><span class="num">{n:02d}</span>{m["title"]}</h2>'
body = re.sub(r'<p class="da-part">(?P<label>[^<]*)<strong>(?P<part>[^<]*)</strong></p>|<h2 id="(?P<id>[^"]+)"><span class="num">\d+</span>(?P<title>.*?)</h2>', walk, body)
# one contents box for narrow screens, grouped by part (from 1200 px the rail replaces it)
def box(name, items):
    lis = ''.join(f'<li value="{k}"><a href="#{i}">{re.sub("<[^>]+>", "", t)}</a></li>\n' for k, i, t in items)
    return f'<span class="grp">{name}</span>\n<ol>\n{lis}</ol>\n'
nav = '<nav class="da-toc tb-toc" markdown="0">\n<span class="lbl">Contents</span>\n' + ''.join(box(*g) for g in groups if g[1]) + '</nav>'
figs = re.findall(r'include tbm\.html kind="([^"]+)"', body); d3 = [f for f in figs if f.startswith('d3:')]
words = len(re.sub(r'\{%.*?%\}|<[^>]+>', ' ', body).split()); read = round((words / 230 + 1.5 * len(figs)) / 5) * 5
out = head.replace('@@READ@@', str(read)).replace('@@FIGS@@', str(len(figs))).replace('@@D3@@', str(len(d3))).replace('@@TOC@@', nav) + body + '\n'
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
