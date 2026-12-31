#!/usr/bin/env python3
"""Joins prose/*.md into the post and writes _data/ski_article/refs.yml with the sources that are used.
Edit the prose, never the post.  python3 bin/ski_article/assemble.py            -> dev/post.md (draft)
                                 python3 bin/ski_article/assemble.py --publish  -> _posts/2026-12-29-skiing.md
In the prose a source is `{% ref p:key %}`: m, o, l, s, u, e, c, k, a, f, n, v, r, w, t, d, g, b, q, y, j = the Refs list of notes/10, 20, 30, 40, 45, 50, 60, 70, 81, 82, 83, 84, 91, 92, 93, 95, 96, 97, 98, 85, 86; x = extra_refs.yml.
Two keys with the same address become one entry; labels.yml overrides the short label of an entry."""
import glob, os, re, sys, yaml
from pathlib import Path
R = Path(__file__).resolve().parents[2]; H = R / "bin/ski_article"
POST = R / ("_posts/2026-12-29-skiing.md" if "--publish" in sys.argv else "bin/ski_article/dev/post.md")
ONLY = os.environ.get("SKI_PARTS", "").split()  # SKI_PARTS="65 90": a draft of these files alone, while others are being written
files = [f for f in sorted((H / "prose").glob("[1-9]*.md")) if not ONLY or f.name[:2] in ONLY]; head = (H / "prose/00_head.md").read_text(); body = "\n\n".join(f.read_text().strip() for f in files)
import html
def cap(m):  # the caption of a machine is written where the machine is built
    t = (H / f"anatomy/single/out/{m[1]}/index.html").read_text(); c = re.findall(r"<figcaption[^>]*>(.*?)</figcaption>", t, re.S)[-1]; return html.unescape(re.sub(r"\s+", " ", re.sub("<[^>]+>", "", c))).strip().replace('"', "”")
body = re.sub(r"@@CAP (\w+)@@", cap, body)
body = re.sub(r"(?<=\d) %(?!})", "\u00a0%", body)  # number and sign stay on one line
SRC = {}; err = []
for pre, f in dict(m="notes/10_mountains.md", o="o_refs.yml", l="notes/30_lifts.md", s="notes/40_snow.md", u="notes/45_snow_use.md", e="notes/50_economics.md", c="notes/60_climate.md", k="notes/70_ski.md", a="notes/81_who_alps.md", f="notes/82_who_south.md", n="notes/83_who_north_east.md", v="notes/84_who_europe.md", h="notes/55_long_series.md", r="notes/91_snow_regions_alps.md", w="notes/92_snow_regions_world.md", t="notes/93_ten_years.md", d="notes/95_measured.md", g="notes/96_speed.md", b="notes/97_body.md", q="notes/98_who_what.md", y="notes/85_crystal.md", j="notes/86_glacier.md", x="extra_refs.yml").items():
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
        if key not in used: used[key] = dict(key=key, short=lab.get(k, q["short"]), pub=q["pub"], title=q["title"].replace(" | ", " · "), date=str(q["date"]).rstrip("*"), url=q["url"], status=q["status"])
        elif k in lab: used[key]["short"] = lab[k]
        out.append("{% include sk-ref.html k=\"" + key + "\" %}")
    return "".join(out)
PH = yaml.safe_load((R / "_data/ski_article/photos.yml").read_text()) if (R / "_data/ski_article/photos.yml").exists() else {}
err += [f"photo {i} missing: add it to photos.py" for m in re.findall(r'sk-photo\.html ids?="([^"]+)"', body) for i in m.split() if i not in PH]
CL = yaml.safe_load((R / "_data/ski_article/clips.yml").read_text()) if (R / "_data/ski_article/clips.yml").exists() else {}
err += [f"clip {i} missing: add it to clips.py" for i in re.findall(r'sk-clip\.html id="([^"]+)"', body) if i not in CL]
def dim(m):  # width and height of every picture, so that the page does not jump while they load
    from PIL import Image
    f = R / "assets" / m[1]
    if not f.exists(): return m[0]
    with Image.open(f) as im: return f'sk-fig.html src="{m[1]}" w="{im.width}" h="{im.height}"'
body = re.sub(r'sk-fig\.html src="([^"{]+)"', dim, body)
n = 0; toc = []; ROM = "I II III IV V VI VII VIII IX X XI XII XIII XIV".split(); part = 0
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
raw = re.sub(r"\{%.*?%\}|<[^>]+>", " ", body); words = len(raw.split()); figs = len(re.findall(r"include (?:sk|sk-fig|sk-map|sk-photo|sk-iso)\.html", body)); inter = len(re.findall(r"include (?:sk|sk-iso)\.html", body))
read = round((words / 200 + inter) / 5) * 5
out = (head.replace("@@TOC@@", nav) + body + "\n\n</article>\n" + (H / "prose/zz_scripts.html").read_text())
out = re.sub(r"\{% ref ([^%]+?) %\}", ref, out); out = re.sub(r" (\{% include sk-ref)", r"\1", out)
NS = len(used)
for a, b in {"@@READ@@": read, "@@FIGS@@": figs, "@@INTER@@": inter, "@@SRC@@": len(used)}.items(): out = out.replace(a, str(b))
ids = {i for i, _ in toc if i} | {"sk-" + x for x in re.findall(r'sk\.html kind="([\w-]+)"', out)} | set(re.findall(r'sk-iso\.html id="([\w-]+)"', out))
err += [f"dead anchor #{a}" for a in re.findall(r"\]\(#([\w-]+)\)", out) if a not in ids]
if "—" in out: err.append("em dash: " + re.search(r".{30}—.{20}", out)[0])
for s in re.findall(r'src="([^"]+)"', out):
    if "{{" not in s and not (R / "assets" / s).exists(): err.append("missing image " + s)
err += ["source tag inside a figure: " + x[:80] for x in re.findall(r"\{% include sk(?:-fig|-map|-photo|-iso)?\.html (?:(?!%\}).)*\{%", out)]
if "@@" in out: err.append("placeholder left")
POST.write_text(out); D = R / "_data/ski_article"; D.mkdir(exist_ok=True, parents=True)
if "--publish" not in sys.argv and (D / "refs.yml").exists():  # a draft must not take away what the published post still cites: the site builds from the working tree
    for q in yaml.safe_load((D / "refs.yml").read_text()) or []: used.setdefault(q["key"], q)
(D / "refs.yml").write_text("# written by bin/ski_article/assemble.py; status: primary (original opened) / opened / snippet (search excerpt only)\n" + yaml.safe_dump(list(used.values()), allow_unicode=True, sort_keys=False, width=1000))
print(f"{n} sections, {figs} figures ({inter} interactive), {words} words, {read} min, {NS} sources"); print("\n".join(dict.fromkeys(err)) or "ok"); sys.exit(bool(err))
