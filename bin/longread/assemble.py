#!/usr/bin/env python3
"""Joins bin/<x>_article/prose/*.md into the post (x = plants, radio, transport). Edit the prose, never the post.
  assemble.py <x>              draft: bin/<x>_article/cache/post.md      assemble.py <x> --publish   -> _posts/ and _data/<x>_article/refs.yml
  assemble.py <x> --only 20    checks these parts alone"""
import html, re, sys, yaml
from urllib.parse import quote
from pathlib import Path
R = Path(__file__).resolve().parents[2]; x = sys.argv[1]; H = R / f"bin/{x}_article"; C = yaml.safe_load((R / "bin/longread/posts.yml").read_text())[x]
pub = "--publish" in sys.argv; only = sys.argv[sys.argv.index("--only") + 1].split(",") if "--only" in sys.argv else None
err, warn = [], []
files = [f for f in sorted((H / "prose").glob("[0-9]*.md")) if f.name[:2] != "00" and f.name[:2] != "90" and (not only or f.name[:2] in only)]
body = "\n\n".join(f.read_text().strip() for f in files)
if not only: body += "\n\n" + ((H / "prose/90_end.md").read_text().strip() if (H / "prose/90_end.md").exists() else "")
intro = (H / "prose/00_intro.md").read_text().strip() if (H / "prose/00_intro.md").exists() else "LEDE: " + C["description"] + "\n\n"
lede, intro = intro.split("\n", 1) if "\n" in intro else (intro, ""); lede = lede.removeprefix("LEDE:").strip()
SRC = {}
for f in sorted((H / "refs").glob("*.yml")):
    try:
        for q in yaml.safe_load(f.read_text()) or []: SRC[q["key"]] = q
    except Exception as e: err.append(f"{f.name}: {str(e)[:200]}")
if "<h2 id=\"sources\"" not in body and not only:
    body += f"""\n\n{C.get('partsrc', '')}<h2 id="sources" data-rail="Sources">Sources</h2>\n\nA small tag after a statement names its source, and a click leads to the entry here. Status: primary (the original was opened), opened (a report about it was opened), snippet (only the excerpt in a search result), data (computed from this data set), own (my own calculation, explained beside the statement). Statements without a tag are common knowledge or simple arithmetic. Outlines of countries and states: Natural Earth, public domain.\n\n@@REFS@@\n"""
# figures
attrs = lambda t: dict(re.findall(r'(\w+)="([^"]*)"', t)); ids = set(); figs = inter = 0
def fig(m):
    global figs, inter
    a = attrs(m[2]); figs += 1
    if m[1] == "IMG":
        f = R / "assets" / a.get("src", "?"); dim = ""
        if not f.exists(): err.append("missing image " + a.get("src", "?"))
        else:
            from PIL import Image
            with Image.open(f) as im: dim = f' width="{im.width}" height="{im.height}"'
        st = f'<img class="lr-img" src="{{{{ \'/assets/{a.get("src")}\' | relative_url }}}}" alt="{html.escape(a.get("alt", a.get("title", "")))}" loading="lazy"{dim}>'; i = a.get("id", ""); lr = ""
    else:
        inter += 1; i = a.get("id", ""); js = a.get("js", ""); lr = f' data-lr="{js}"'
        if not (R / f"assets/js/lr/{x}/{js.split(':')[0]}.js").exists(): err.append(f"figure {i}: no file assets/js/lr/{x}/{js.split(':')[0]}.js"); return "" if pub else f"<!-- {i} missing -->"
        st = ""
    if i in ids and i: err.append("double id " + i)
    ids.add(i); stage = f'<div class="lr-stage"' + (f' style="min-height:{a.get("h", "420")}px"' if lr else "") + f">{st}</div>"
    return f'<figure class="lr-fig{" lr-full" if a.get("full") else ""}" id="{i}"{lr} markdown="0"><header><span class="lr-title">{a.get("title", "")}</span><span class="lr-kind">{a.get("kind", "")}</span></header>{stage}<figcaption>{a.get("caption", "")}</figcaption></figure>'
for ln in re.findall(r"^@@(?:FIG|IMG).*$", body, re.M):
    if not ln.rstrip().endswith("@@"): err.append("figure line without closing @@ or broken over lines: " + ln[:70])
body = re.sub(r"^@@(FIG|IMG) (.*?)@@\s*$", fig, body, flags=re.M)
body = re.sub(r"(?<=\d) %(?!})", "\u00a0%", body)
# headings
n = part = 0; toc = []; ROM = "I II III IV V VI VII VIII IX X XI XII".split()
def head(m):
    global n, part
    if m["part"]: name = "Part " + ROM[part]; part += 1; toc.append((None, f"{name} · {m['part']}")); return f'<p class="da-part">{name}<strong>{m["part"]}</strong></p>'
    n += 1; toc.append((m["id"], m["title"])); (err.append("double id " + m["id"]) if m["id"] in ids else None); ids.add(m["id"]); return f'<h2 id="{m["id"]}"{m["attr"]}><span class="num">{n:02d}</span>{m["title"]}</h2>'
body = re.sub(r'<p class="da-part">[^<]*<strong>(?P<part>.*?)</strong></p>|<h2 id="(?P<id>[^"]+)"(?P<attr>[^>]*)>(?P<title>.*?)</h2>', head, body)
ids |= set(re.findall(r'\bid="([\w-]+)"', body)) | set(re.findall(r"\{:[^}]*#([\w-]+)", body)) | {re.sub(r"[^\w -]", "", t.lower()).strip().replace(" ", "-") for t in re.findall(r"^### (.+?)(?: *\{.*)?$", body, re.M)}
nav = '<nav class="da-toc tb-toc" markdown="0">\n<span class="lbl">Contents</span>\n'; op = False; k = 0
for i, t in toc:
    if i is None: nav += ("</ol>\n" if op else "") + f'<span class="grp">{t}</span>\n<ol>\n'; op = True
    else:
        if not op: nav += "<ol>\n"; op = True
        k += 1; nav += f'<li value="{k}"><a href="#{i}">{t}</a></li>\n'
nav += "</ol>\n</nav>"
# sources
used, byurl = {}, {}
def ref(m):
    o = []
    for k in m[1].split():
        if k not in SRC: err.append("missing ref " + k); continue
        q = SRC[k]; u = str(q["url"]).split("#")[0].rstrip("/") + str(q.get("title"))[:0]; i = byurl.setdefault(u, k); used.setdefault(i, {**SRC[i]}); q = used[i]
        o.append(f'<sup class="oil-ref tb-ref"><a href="#r-{i}" title="{html.escape(str(q["title"]))}">[{html.escape(str(q["short"]))}]</a></sup>')
    return "".join(o)
uri = lambda u: quote(str(u), safe="%/:=&?~#+!$,;'@()*[]")  # Jekyll's link plug-in stops at anything but ASCII
txt = lambda q, k: html.escape(str(q.get(k, "")).replace("|", "·"))
def finish(t): return re.sub(r" ?\{% ref ([^%]+?) %\}", ref, t)
body = re.sub(r"(\]\()(https?://[^)\s]+)(\))", lambda m: m[1] + uri(m[2]) + m[3], body)
lede, intro, body = finish(lede), finish(intro), finish(body)
body = body.replace("@@REFS@@", '<ol class="oil-refs tb-refs">\n' + "\n".join(f'<li id="r-{i}"><span class="k">[{txt(q, "short")}]</span> {txt(q, "pub")}, <a href="{html.escape(uri(q["url"]))}" rel="noopener">{txt(q, "title")}</a>, {txt(q, "date")}.<span class="st {txt(q, "status")}">{txt(q, "status")}</span></li>' for i, q in sorted(used.items(), key=lambda z: str(z[1]["short"]).lower())) + "\n</ol>")
words = len(re.sub(r"<[^>]+>|\{%.*?%\}", " ", body.split('<h2 id="sources"')[0]).split()); read = round((words / 200 + inter) / 5) * 5
for a in re.findall(r"\]\(#([\w-]+)\)", body + intro):
    if a not in ids and not only: err.append("dead anchor #" + a)
if "—" in body + intro + lede: err.append("em dash: " + re.search(r".{0,30}—.{0,20}", body + intro + lede)[0])
for m in re.findall(r"@@.{0,60}", body): err.append("placeholder left: " + m)
b, s2 = len(re.findall(r"da-bridge", body)), n
if b < n - 3: warn.append(f"{n} sections, {b} bridges")
for m in re.findall(r"\$\$.+?\$\$", body, re.S): ("|" in m) and err.append("| inside a formula: " + m[:50])
if re.search(r"(?<!\$)\$(?!\$)[^$\n]{1,40}(?<!\$)\$(?!\$)", re.sub(r"\$\$.+?\$\$", "", body, flags=re.S)): warn.append("single $ … $ is not rendered as maths")
D = lambda d: f"{d.day} {d:%B %Y}"; day = D(C['date']) + (f", extended {D(C['updated'])}" if 'updated' in C else "")
q = lambda s: '"' + s.replace('"', "'") + '"'
out = f"""---
layout: default
title: {q(C['title'])}
description: {q(C['description'])}
date: {C['date']}
tags: [{', '.join(C['tags'])}]
image: /assets/blog-thumbs/{C['slug']}.webp
categories: [long-read]
read_time: {read}
body_class: lr-page lr-page-{x}
---
<article class="da en stl lr lr-{x}" markdown="1" data-stations="off" data-rail="parts" data-lr-post="{x}" data-brand="{C['brand']}" data-brand-sub="{C['sub']}" data-contact="https://www.linkedin.com/in/niklas-abraham-05983b247">

<p class="da-eyebrow">Blog · Long read · {C['eyebrow']}</p>
<h1 class="da-title">{C['h1']}</h1>
<p class="da-lede" markdown="1">{lede}</p>
<p class="da-meta">Written by an AI, published by Niklas Abraham · {day} · about {read} minutes · {figs} figures, {inter} of them to play with · {len(used)} sources</p>

<div class="da-note ai-note" markdown="1">
**This article was written by an AI.** Claude, an AI model from Anthropic, did the research, the writing and the code, and Niklas Abraham published it. Statements carry a tag that leads to their source. The drawings and simulators are simplified models, and the text says so where it matters. There may be mistakes, so check what you rely on at the source. If you find one, [message Niklas on LinkedIn](https://www.linkedin.com/in/niklas-abraham-05983b247).
</div>

{intro.strip()}

{nav}

{body}

</article>
<script defer src="{{{{ '/assets/js/da-guide.js' | relative_url }}}}?v={{{{ site.time | date: '%s' }}}}"></script>
<script type="module" src="{{{{ '/assets/js/lr/lr.js' | relative_url }}}}?v={{{{ site.time | date: '%s' }}}}"></script>
"""
if not only: (R / f"_posts/{C['date']}-{C['slug']}.md" if pub else H / "cache/post.md").write_text(out)
if pub: (R / f"_data/{x}_article").mkdir(exist_ok=True); (R / f"_data/{x}_article/refs.yml").write_text("# written by bin/longread/assemble.py\n" + yaml.safe_dump(list(used.values()), allow_unicode=True, sort_keys=False, width=1000))
print(f"{x}: {part} parts, {n} sections, {figs} figures ({inter} interactive), {words} words, {read} min, {len(used)} sources"); print("\n".join("ERR  " + e for e in dict.fromkeys(err))); print("\n".join("warn " + e for e in warn)); sys.exit(bool(err))
