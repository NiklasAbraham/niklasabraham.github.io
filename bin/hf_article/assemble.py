#!/usr/bin/env python3
"""Joins prose/*.md and the figure cards into the post and writes _data/hf_article/refs.yml. Edit the prose, never the post.
  python3 bin/hf_article/assemble.py            -> dev/post.html (draft)
  python3 bin/hf_article/assemble.py --publish  -> _posts/2026-12-30-hugging-face-downloads.html
Prose: `%% Part I | Name` a part, `## id | short | title` a section, `> …` the bridge to the next one, `{{fig:name}}` a figure of figures.yml,
`!!! label … !!!` a note, `{r:hub docs}` the sources hub and docs of data/refs.yml."""
import html, json, re, sys
from pathlib import Path
import markdown, yaml
H = Path(__file__).resolve().parent; R = H.parents[1]; E = html.escape; err = []
SLUG = "2026-12-30-hugging-face-downloads.html"; POST = R / "_posts" / SLUG if "--publish" in sys.argv else H / "dev/post.html"
SRC = {r["key"]: r for r in yaml.safe_load(open(H / "data/refs.yml"))}; F = yaml.safe_load(open(H / "figures.yml")); used, seen, parts, toc, n = [], [], [], [], 0
def tag(m):
    o = ""
    for k in m[1].split():
        if k not in SRC: err.append(f"missing source {k}"); continue
        if k not in used: used.append(k)
        o += f'{{% include hf-ref.html k="{k}" %}}'
    return o
cite = lambda t: re.sub(r"\s*\{r:([^}]+)\}", tag, t)
md = lambda s: markdown.markdown(s, extensions=["tables", "sane_lists"])
def card(k):
    f = F[k]; body = f.get("html") or f'<div class="viz" data-fig="{k}"></div>'
    return (f'<figure class="concept mf-card{" media-wide mf-wide" if f.get("wide") else ""}" id="fig-{k}"><header><span class="concept-kind">{f.get("kind", "interactive")}</span><span class="concept-title">{f["title"]}</span></header>'
            f'<div class="mf-stage">{body}</div>{'<p class="hf-credit">' + f["credit"] + "</p>" if f.get("credit") else ""}<figcaption>{md(f["cap"])[3:-4]}</figcaption></figure>')
raw = "\n".join(f.read_text() for f in sorted((H / "prose").glob("[1-9]*.md")))
raw = re.sub(r"^!!! (.+?)\n(.*?)\n!!!$", lambda m: f'<div class="da-note mf-note"><span class="lbl">{m[1]}</span>{md(m[2])}</div>', raw, flags=re.S | re.M)
for block in re.split(r"\n(?=%% |## |\{\{fig:|> )", "\n" + raw):
    b = block.strip()
    if not b: continue
    if b.startswith("%% "):
        a, c = b[3:].split(" | "); parts.append(f'<p class="da-part">{a}<strong>{c}</strong></p>'); toc.append((None, c if a == "Overview" else f"{a} · {c}")); continue
    if b.startswith("## "):
        head, _, rest = b[3:].partition("\n"); i, short, title = head.split(" | "); n += 1
        parts.append(f'<h2 id="{i}" data-rail="{E(short)}"><span class="num">{n:02d}</span>{title}</h2>'); toc.append((i, short, n)); b = rest.strip()
    elif b.startswith("{{fig:"):
        head, _, rest = b.partition("\n"); k = head[6:-2]; seen.append(k); parts.append(card(k) if k in F else ""); b = rest.strip()
    elif b.startswith("> "):
        head, _, rest = b.partition("\n\n"); parts.append(f'<p class="da-bridge">{md(head[2:])[3:-4]}</p>'); b = rest.strip()
    if b: parts.append(md(b))
if set(seen) != set(F) or len(seen) != len(set(seen)): err.append(f"figures not placed, unknown or twice: {set(seen) ^ set(F) or [k for k in seen if seen.count(k) > 1]}")
body = "\n".join(parts).replace("<table>", '<div class="mf-table"><table>').replace("</table>", "</table></div>")
words = len(re.sub(r"\{%.*?%\}|\{r:[^}]+\}|<[^>]+>", " ", body).split()); body = cite(body); n += 1; toc.append(("sources", "Sources", n))
nav, op = '<nav class="da-toc tb-toc">\n<span class="lbl">Contents</span>\n', False
for t in toc:
    if t[0] is None: nav += ("</ol>\n" if op else "") + f'<span class="grp">{t[1]}</span>\n<ol>\n'; op = True
    else: nav += f'<li value="{t[2]}"><a href="#{t[0]}">{t[1]}</a></li>\n'
out = (H / "prose/00_head.html").read_text().replace("@@TOC@@", nav + "</ol>\n</nav>") + body + (H / "prose/zz_end.html").read_text()
for a, b in {"@@READ@@": round(words / 200 / 5) * 5, "@@FIGS@@": len(F), "@@SRC@@": len(used), "@@N@@": f"{n:02d}"}.items(): out = out.replace(a, str(b))
ids = {t[0] for t in toc if t[0]} | {"r-" + u for u in used} | {"fig-" + k for k in F}
err += [f"dead anchor #{a}" for a in re.findall(r'href="#([\w-]+)"', out) if a not in ids]
for w in ("—", "@@", "{r:", "{{fig"):
    if w in out: err.append(f"found {w!r}: " + re.search(rf".{{0,30}}{re.escape(w)}.{{0,20}}", out)[0])
from collections import Counter
dup = [k for k, v in Counter(SRC[u]["short"] for u in used).items() if v > 1]
if dup: err.append(f"same label twice: {dup}")
POST.write_text(out); D = R / "_data/hf_article"; D.mkdir(exist_ok=True)
(D / "refs.yml").write_text("# written by bin/hf_article/assemble.py from data/refs.yml\n" + yaml.safe_dump([SRC[u] for u in used], allow_unicode=True, sort_keys=False, width=1000))
print(f"{n} sections, {len(F)} figures, {words} words, {len(used)} sources ->", POST.relative_to(R)); print("\n".join(dict.fromkeys(err)) or "ok"); sys.exit(bool(err))
