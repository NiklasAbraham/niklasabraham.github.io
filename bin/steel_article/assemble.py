#!/usr/bin/env python3
"""Joins prose/*.md into the post and writes _data/steel_article/refs.yml with the sources that are used.
Edit the prose, never the post.  python3 bin/steel_article/assemble.py            -> dev/post.md (draft)
                                 python3 bin/steel_article/assemble.py --publish  -> _posts/2026-12-26-steel.md
In the prose a source is `{% ref p:key %}`: s, o, m, w, e, c, f = the Refs list of notes/10, 20, 30, 40, 50, 60, 70; x = extra_refs.yml.
Two keys with the same address become one entry; labels.yml overrides the short label of an entry."""
import glob, re, sys, yaml
from pathlib import Path
R = Path(__file__).resolve().parents[2]; H = R / "bin/steel_article"
POST = R / ("_posts/2026-12-26-steel.md" if "--publish" in sys.argv else "bin/steel_article/dev/post.md")
files = sorted((H / "prose").glob("[1-9]*.md")); head = (H / "prose/00_head.md").read_text(); body = "\n\n".join(f.read_text().strip() for f in files)
SRC = {}; err = []
for pre, f in dict(s="notes/10_science_history.md", o="notes/20_ore_coal_ironmaking.md", m="notes/30_steelmaking_rolling.md", w="notes/40_world_market.md", e="notes/50_germany_europe.md", c="notes/60_co2_hydrogen_cost.md", f="notes/70_failures.md", x="extra_refs.yml").items():
    if not (H / f).exists(): continue
    t = (H / f).read_text(); t = re.split(r"\n#+ Refs\s*\n", t)[-1] if f.endswith("md") else t
    for ln in t.splitlines():
        if ln.strip().startswith("- {"):
            try: q = yaml.safe_load(ln)[0]; SRC[f"{pre}:{q['key']}"] = q
            except Exception as ex: err.append(f"bad ref line in {f}: {ln[:70]}")
lab = yaml.safe_load((H / "labels.yml").read_text()) or {}; byurl, used = {}, {}
def ref(m):
    out = []
    for k in m[1].split():
        if k not in SRC: err.append(f"missing ref {k}"); continue
        q = SRC[k]; u = q["url"].split("#")[0].rstrip("/"); key = byurl.setdefault(u, k.replace(":", "-"))
        if key not in used: used[key] = dict(key=key, short=lab.get(k, q["short"]), pub=q["pub"], title=q["title"], date=str(q["date"]).rstrip("*"), url=q["url"], status=q["status"])
        elif k in lab: used[key]["short"] = lab[k]
        out.append("{% include st-ref.html k=\"" + key + "\" %}")
    return "".join(out)
n = 0; toc = []; ROM = "I II III IV V VI VII VIII IX".split(); part = 0
def walk(m):
    global n, part
    if m["part"]:
        name = "Part " + ROM[part]; part += 1; toc.append((None, f"{name} · {m['part']}")); return f'<p class="da-part">{name}<strong>{m["part"]}</strong></p>'
    n += 1; toc.append((m["id"], m["title"])); return f'<h2 id="{m["id"]}"{m["attr"]}><span class="num">{n:02d}</span>{m["title"]}</h2>'
body = re.sub(r'<p class="da-part">[^<]*<strong>(?P<part>[^<]*)</strong></p>|<h2 id="(?P<id>[^"]+)"(?P<attr>[^>]*)>(?P<title>.*?)</h2>', walk, body)
nav = '<nav class="da-toc tb-toc" markdown="0">\n<span class="lbl">Contents</span>\n'; op = False; k = 0
for i, t in toc:
    if i is None: nav += ("</ol>\n" if op else "") + f'<span class="grp">{t}</span>\n<ol>\n'; op = True
    else: k += 1; nav += f'<li value="{k}"><a href="#{i}">{t}</a></li>\n'
nav += "</ol>\n</nav>"
raw = re.sub(r"\{%.*?%\}|<[^>]+>", " ", body); words = len(raw.split()); figs = len(re.findall(r"include (?:st|st-fig|st-map)\.html", body)); inter = len(re.findall(r"include st\.html", body))
read = round((words / 200 + inter) / 5) * 5
out = (head.replace("@@TOC@@", nav) + body + "\n\n</article>\n" + (H / "prose/zz_scripts.html").read_text())
out = re.sub(r"\{% ref ([^%]+?) %\}", ref, out); out = re.sub(r" (\{% include st-ref)", r"\1", out)
for a, b in {"@@READ@@": read, "@@FIGS@@": figs, "@@INTER@@": inter, "@@SRC@@": len(used)}.items(): out = out.replace(a, str(b))
ids = {i for i, _ in toc if i} | {"st-" + x for x in re.findall(r'st\.html kind="(\w+)"', out)}
err += [f"dead anchor #{a}" for a in re.findall(r"\]\(#([\w-]+)\)", out) if a not in ids]
if "—" in out: err.append("em dash: " + re.search(r".{30}—.{20}", out)[0])
for s in re.findall(r'src="([^"]+)"', out):
    if "{{" not in s and not (R / "assets" / s).exists(): err.append("missing image " + s)
err += ["source tag inside a figure: " + x[:80] for x in re.findall(r"\{% include st(?:-fig|-map)?\.html (?:(?!%\}).)*\{%", out)]
if "@@" in out: err.append("placeholder left")
POST.write_text(out); D = R / "_data/steel_article"; D.mkdir(exist_ok=True, parents=True)
(D / "refs.yml").write_text("# written by bin/steel_article/assemble.py; status: primary (original opened) / opened / snippet (search excerpt only)\n" + yaml.safe_dump(list(used.values()), allow_unicode=True, sort_keys=False, width=1000))
print(f"{n} sections, {figs} figures ({inter} interactive), {words} words, {read} min, {len(used)} sources"); print("\n".join(dict.fromkeys(err)) or "ok"); sys.exit(bool(err))
