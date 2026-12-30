#!/usr/bin/env python3
"""Joins prose/*.md and the figures into the post, writes _data/mafia_article/refs.yml and _includes/mafia-article/*.html.
Edit the prose, never the post.  python3 bin/mafia_article/assemble.py            -> dev/post.html (draft)
                                 python3 bin/mafia_article/assemble.py --publish  -> _posts/2026-12-30-cartels-and-mafias.html
In the prose: `%% Part I | Name` opens a part, `## id | short | title` a section, `> …` the bridge to the next one, `{{fig:name}}` a figure of
figs.py, `!!! label … !!!` a note, `{2:7,16}` the sources 2:7 and 2:16 of data/sources.json. Two sources with one address become one entry."""
import html, json, os, re, sys
from pathlib import Path
import markdown, yaml
H = Path(__file__).resolve().parent; R = H.parents[1]; os.chdir(H); sys.path.insert(0, str(H))
import figs
POST = R / "_posts/2026-12-30-cartels-and-mafias.html" if "--publish" in sys.argv else H / "dev/post.html"
SRC = json.load(open(H / "data/sources.json")); E = html.escape; err = []
# ---- short labels: publisher and year, with a letter when one publisher has several in a year
FIX = [
       (r"^American Forces Press.*", "US Forces Press"), (r"^(Colombian Navy / )?CMCON$", "Colombian Navy"), (r"^DHS Inspector.*", "DHS OIG"), (r"^Dutch Public Prosecution Service, HARC$", "Dutch OM, HARC"), (r"^EUDA, European Drug Report$", "EUDA"), (r"^French government, budget.*", "French budget"),
       (r"^Global Initiative Against.*", "GI-TOC"), (r"^Lead Inspector General.*", "US Lead IG"), (r"^Port of Rotterdam Authority$", "Port of Rotterdam"), (r"^Radio Nacional de Colombia$", "Radio Nacional"), (r"^RAND Europe.*", "RAND Europe"), (r"^Spanish Interior Ministry.*", "Spain, Interior"), (r"^Spanish Tax Agency.*", "Spain, customs"),
       (r"^Tribunal Superior de Xustiza.*", "Galician court"), (r"^United Nations in the Caribbean$", "UN Caribbean"), (r"^UN special procedures.*", "UN experts"), (r"^US Congress / GovInfo$", "US law"), (r"^US Court of Appeals.*", "US appeals court"), (r"^US Government Accountability.*", "US GAO"), (r"^US House.*", "US House"),
       (r"^(Washington Office on Latin America.*|WOLA compilation.*)", "WOLA"), (r"^US DHS and CBP$", "US CBP"),
       (r"^US Justice Department.*|^US DOJ.*|^DOJ.*|^US Department of Justice.*|^SD Florida DOJ|^EDNY$", "US DOJ"), (r"^(US State Department|US Department of State|State Department).*", "US State Dept"), (r"^(US Drug Enforcement Administration|US DEA.*|DEA.*)$", "DEA"),
       (r"^Congressional Research Service.*", "CRS"), (r"^(Netherlands|Dutch) P(olice|ublic Prosecution Service)$", r"Dutch p\2"), (r"^Prieto-Curiel.*", "Prieto-Curiel et al."), (r"^(Australian Criminal Intelligence Commission|ACIC)$", "ACIC"), (r"^(UK Foreign.*|UK FCDO)$", "UK FCDO"),
       (r"^Italian Direzione Investigativa Antimafia$|^DIA$", "DIA"), (r"^Italian (Central Directorate|DCSA).*", "DCSA"), (r"^Italian parliamentary.*", "Italian parliament"), (r"^National Crime Agency$", "UK NCA"), (r"^Associated Press$", "AP"), (r"^Global Financial Integrity$", "GFI"), (r"^Belgian Federal Police$", "Belgian police"),
       (r"^US Senate.*", "US Senate"), (r"^UN Panel of Experts on Haiti$", "UN experts, Haiti"), (r"^UN Committee on Enforced.*", "UN CED"), (r"^UNODC.*", "UNODC"), (r"^Osaka Prefectural Police$", "Osaka police"), (r"^NPA$", "Japan NPA"), (r"^Interior Ministry, Servizio.*", "Italian Interior Ministry"),
       (r"^Quarterly Journal.*|^QJE.*", "QJE"), (r"^(Balletta and Lavezzi|Chouvy and Afsahi|Blakey)\b.*", r"\1"), (r"^UK sanctions notice.*", "UK sanctions"), (r"^US District Court.*", "US court, EDNY"), (r"^Instituto de Segurança.*", "ISP Rio"), (r"^São Paulo Legislative Assembly$", "ALESP"), (r"^Senado.*", "Mexican Senate"),
       (r"^GeoNames.*", "GeoNames"), (r"^LegalClarity.*", "LegalClarity"), (r"^Five Families.*", "Five Families NYC"), (r"^The Guardian.*", "Guardian"), (r"^Europol.*", "Europol"), (r"^FBI Law.*", "FBI Bulletin"), (r"^Omni.*", "Omni"), (r"^The New York Times Magazine.*", "NYT Magazine"), (r"^Brazilian government.*", "Brazil, Secom"),
       (r"^Brazilian Justice.*", "Brazil, Justice"), (r"^Secretaría de la Defensa.*", "SEDENA"), (r"^Centre for Information.*", "Afghan Witness"), (r"^Peruvian Army.*", "Peruvian Army"), (r"^Chinese Ministry.*", "China, Justice"), (r"^Cambodian state.*", "AKP"), (r"^Syrian Arab News.*", "SANA"), (r"^Ministerio Público Fiscal.*", "Argentine MPF"),
       (r"^Honduran Public.*", "Honduran MP"), (r"^Ecuadorian National.*", "Ecuador police"), (r"^Ecuadorian government.*", "Ecuador govt"), (r"^Colombian Justice.*|^Government of Colombia.*", "Colombia / UNODC"), (r"^Colombian peace.*", "Colombia, peace office"), (r"^Band, .*", "Band"), (r"^NDR, .*", "NDR"), (r"^Estado de Minas.*", "Estado de Minas"),
       (r"^Terra Negra.*", "Terra Negra"), (r"^US Federal.*", "Federal Register"), (r"^Crime and Justice.*", "Crime and Justice"), (r"^International Crisis.*", "Crisis Group"), (r"^Human Rights Watch$", "HRW"), (r"^Australian Federal.*", "AFP Australia"), (r"^UN Commission on.*", "UN CND"), (r"^International Business Times$", "IBTimes")]
def label(s):
    p = s["pub"]
    for a, b in FIX:
        if re.match(a, p): p = re.sub(a, b, p); break
    p = re.split(r" via |, (?:citing|copy|author copy|reporting|hosted|report on|R\d|IF\d)", p)[0].strip().replace("Dutch public Prosecution Service", "Dutch OM")
    p = {"Dutch polic": "Dutch police", "Dutch police": "Dutch police"}.get(p, p)
    y = re.findall(r"\b(?:19|20)\d\d\b", re.sub(r"accessed.*|downloaded.*", "", s["date"]))
    return f"{p} {y[-1]}" if y else p
byurl, used = {}, {}
def tag(m):
    out = []
    for n in m[2].split(","):
        s = SRC.get(f"{m[1]}:{n}")
        if not s: err.append(f"missing source {m[1]}:{n}"); continue
        key = byurl.setdefault(s["url"].rstrip("/"), f"m{m[1]}-{n}")
        if key not in used: used[key] = dict(key=key, short=label(s), pub=s["pub"], title=s["title"], date=s["date"] or "undated", url=s["url"], status=s["status"])
        if key not in out: out.append(key)
    return "".join(f'{{% include mf-ref.html k="{k}" %}}' for k in out)
def cite(t):
    t = re.sub(r"\}\s*\{(?=\d:)", "}{", t); t = re.sub(r"\s*\{(\d):([\d,]+)\}", tag, t); return t
md = lambda s: markdown.markdown(s, extensions=["tables", "sane_lists"])
F = figs.all_figs(); seen = set(); parts, toc, n = [], [], 0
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
        head, _, rest = b.partition("\n"); k = head[6:-2]; seen.add(k); parts.append(f"{{% include mafia-article/{k}.html %}}"); b = rest.strip()
    elif b.startswith("> "):
        head, _, rest = b.partition("\n\n"); parts.append(f'<p class="da-bridge">{md(head[2:])[3:-4]}</p>'); b = rest.strip()
    if b: parts.append(md(b))
if seen != set(F): err.append(f"figures not placed or unknown: {seen ^ set(F)}")
body = "\n".join(parts).replace("<table>", '<div class="mf-table"><table>').replace("</table>", "</table></div>")
raw_words = len(re.sub(r"\{%.*?%\}|\{\d:[\d,]+\}|<[^>]+>", " ", body).split()); body = cite(body)
I = R / "_includes/mafia-article"; I.mkdir(exist_ok=True)
for k in F: (I / f"{k}.html").write_text(cite(F[k]) + "\n")
n += 1; toc.append(("sources", "Sources", n)); nav, op = '<nav class="da-toc tb-toc">\n<span class="lbl">Contents</span>\n', False
for t in toc:
    if t[0] is None: nav += ("</ol>\n" if op else "") + f'<span class="grp">{t[1]}</span>\n<ol>\n'; op = True
    else: nav += f'<li value="{t[2]}"><a href="#{t[0]}">{t[1]}</a></li>\n'
nav += "</ol>\n</nav>"
# ---- letters for equal labels, in order of appearance
from collections import Counter
c = Counter(u["short"] for u in used.values()); k = Counter()
for u in used.values():
    if c[u["short"]] > 1:
        i = k[u["short"]]; k[u["short"]] += 1; u["short"] += ("" if re.search(r"\d$", u["short"]) else " ") + (chr(97 + i) if i < 26 else chr(96 + i // 26) + chr(97 + i % 26))
maps_ = len([1 for f in F.values() if '">map</span>' in f])
out = (H / "prose/00_head.html").read_text().replace("@@TOC@@", nav) + body + (H / "prose/zz_end.html").read_text()
for a, b in {"@@READ@@": round(raw_words / 200 / 5) * 5, "@@FIGS@@": len(F), "@@SRC@@": len(used), "@@N@@": f"{n:02d}", "@@ORGS@@": len(json.load(open(R / "assets/mafia-article/atlas.json"))["orgs"])}.items(): out = out.replace(a, str(b))
ids = {t[0] for t in toc if t[0]} | {"r-" + u for u in used}
err += [f"dead anchor #{a}" for a in re.findall(r'href="#([\w-]+)"', out) if a not in ids]
for w in ("—", "@@"):
    if w in out: err.append(f"found {w!r}: " + re.search(rf".{{30}}{w}.{{20}}", out)[0])
if re.search(r"\{\d:\d", out + "".join(F[k] for k in ())): err.append("unresolved source tag")
POST.write_text(out); D = R / "_data/mafia_article"; D.mkdir(exist_ok=True)
(D / "refs.yml").write_text("# written by bin/mafia_article/assemble.py; status: opened (the page was read) / snippet (search excerpt only)\n" + yaml.safe_dump(list(used.values()), allow_unicode=True, sort_keys=False, width=1000))
print(f"{n} sections, {len(F)} figures, {raw_words} words, {len(used)} sources ->", POST.relative_to(R)); print("\n".join(dict.fromkeys(err)) or "ok")
if "--labels" in sys.argv: print(" ; ".join(sorted(u["short"] for u in used.values())))
sys.exit(bool(err))
