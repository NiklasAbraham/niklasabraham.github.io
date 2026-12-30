#!/usr/bin/env python3
"""Brings what the post needs over from the research notes (ConceptsPlots, private) into data/. Run again only when the notes change.
Rule for the public page: a living person is named only where a court, a prosecutor, a sanctions list, the police or a public office
has named them. NOT_NAMED lists who falls out by that rule (press or fan-site attribution only, acquitted, or merely suspected);
the list itself stays in the private repository: 070_research/research_notes/organised_crime_2026/not_named.txt."""
import csv, glob, json, os, re
from pathlib import Path
H = Path(__file__).resolve().parent; D = H / "data"
R = Path("~/code/ConceptsPlots/070_research").expanduser(); N = R / "research_notes/organised_crime_2026"
NOT = [l.strip() for l in open(N / "not_named.txt") if l.strip() and not l.startswith("#")]
bad = lambda t: any(n.lower() in t.lower() for n in NOT)

src = {}
for f in sorted(N.glob("0*_notes.md")):
    k = int(f.name[:2])
    for l in open(f):
        m = re.match(r"^(?:- )?\[S(\d+)\] (.*)$", l)
        if m:
            p = [x.strip() for x in m[2].split(" | ")]; i = next(i for i, x in enumerate(p) if x.startswith("http"))
            pub = p[1] if i > 1 else ""; snip = "SNIPPET" in m[2].split("http")[0]
            src[f"{k}:{m[1]}"] = dict(title=re.sub(r",?\s*SNIPPET( only)?", "", p[0]), pub=re.sub(r",?\s*SNIPPET( only)?", "", pub), date=re.sub(r",?\s*SNIPPET( only)?", "", p[2]) if i > 2 else "", url=p[i].split()[0], status="snippet" if snip else "opened")
used = set()
for f in [*(H / "prose").glob("*.md"), H / "figs.py"]:
    for k, ns in re.findall(r"\{(\d):([\d,]+)\}", f.read_text()): used |= {f"{k}:{n}" for n in ns.split(",")}
json.dump({k: src[k] for k in sorted(used, key=lambda s: tuple(map(int, s.split(":"))))}, open(D / "sources.json", "w"), ensure_ascii=False, indent=0)
print("sources", len(used), "| named only in a title:", [k for k in used if bad(src[k]["title"] + src[k]["url"])])

ser = {}
for f, want in {"02_mexico_data.csv": ["homicide_registrations"], "05_italy_us_data.csv": ["Mafia homicide • Parliament reported", "Mafia homicide • Parliament completed", "Mafia homicide • Istat yearbook 2017", "Mafia homicide • Interior Ministry 2025"], "07_asia_data.csv": ["meth_seizures", "yakuza_total", "yakuza_members"]}.items():
    for r in csv.DictReader(open(N / f)):
        if r["series"] in want:
            try: ser.setdefault(r["series"], {}).setdefault(r["label"], {})[int(r["year"])] = float(r["value"])
            except ValueError: pass
json.dump(ser, open(D / "series.json", "w"), ensure_ascii=False, indent=0)
json.dump({g["name"]: g["mexican_states"]["dea_2025"] for g in json.load(open(N / "02_mexico_groups.json")) if (g.get("mexican_states") or {}).get("dea_2025")}, open(D / "mexico_states.json", "w"), ensure_ascii=False, indent=0)

t = (R / "html_reports/450_drug_cartels_and_mafias/data.js").read_text(); A = json.loads(t[len("window.OC="):].rstrip().rstrip(";").replace("<\\/", "</")); out = 0
for o in A["orgs"]:
    n = len(o["lead"]); o["lead"] = [l for l in o["lead"] if not bad(l["n"])]; out += n - len(o["lead"])
    o["src"] = [u for u in o["src"] if not bad(u)]
    for k in ("now", "str", "drug", "size"):
        if bad(o[k]): print("check text:", o["name"], k, o[k]); o[k] = ""
left = [n for n in NOT if n.lower() in json.dumps(A, ensure_ascii=False).lower()]
json.dump(A, open(H.parents[1] / "assets/mafia-article/atlas.json", "w"), ensure_ascii=False, separators=(",", ":"))
print(len(A["orgs"]), "organisations,", sum(len(o["lead"]) for o in A["orgs"]), "named entries,", out, "left out, still present:", left)
