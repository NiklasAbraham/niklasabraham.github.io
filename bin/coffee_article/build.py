#!/usr/bin/env python3
"""Build the data of the coffee long read.

    python3 bin/coffee_article/build.py          # system python3 (pandas, numpy)

Inputs (nothing new is downloaded except the two price series):
- FAOSTAT QCL production zip and the trade-matrix extract of the food article
  (bin/food_article/cache/, see bin/food_article/README.md; item 656 "Coffee, green").
- IMF primary commodity prices via FRED: PCOFFOTMUSDM (arabica, "other mild", US cents/lb) and PCOFFROBUSDM
  (robusta, US cents/lb), monthly; cached in cache/*.csv (tracked: the numbers behind the prose).
Output: assets/coffee-article/coffee.json. Country shapes are the food article's assets/food-article/world.json.

Choices (repeated in the post): headline year 2023; 'China' is FAO's China, mainland; a flow's tonnes are what the
importer reports, else the exporter's (mirror rule, as in the food article).
"""
import json, pathlib, subprocess, sys, zipfile
import numpy as np
import pandas as pd

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
FOOD = ROOT / "bin/food_article"
sys.path.insert(0, str(FOOD))
OUT = ROOT / "assets/coffee-article"
OUT.mkdir(parents=True, exist_ok=True)
CACHE = HERE / "cache"
CACHE.mkdir(exist_ok=True)
YEAR = 2023
ITEM = 656
SHORT = {
    "United States of America": "United States", "United Kingdom of Great Britain and Northern Ireland": "United Kingdom",
    "Viet Nam": "Vietnam", "Republic of Korea": "South Korea", "Bolivia (Plurinational State of)": "Bolivia",
    "Venezuela (Bolivarian Republic of)": "Venezuela", "Netherlands (Kingdom of the)": "Netherlands",
    "China, mainland": "China", "China, Taiwan Province of": "Taiwan", "United Republic of Tanzania": "Tanzania",
    "Lao People's Democratic Republic": "Laos", "Democratic Republic of the Congo": "DR Congo", "Türkiye": "Turkey",
    "Russian Federation": "Russia", "Côte d'Ivoire": "Côte d'Ivoire", "Syrian Arab Republic": "Syria",
    "Iran (Islamic Republic of)": "Iran", "Ethiopia PDR": "Ethiopia (to 1992)",
}


def m49(s):
    return str(s).strip("'").lstrip("0") or "0"


# ------------------------------------------------------------------ production
zq = zipfile.ZipFile(FOOD / "cache/Production_Crops_Livestock_E_All_Data_(Normalized).zip")
q = pd.read_csv(zq.open("Production_Crops_Livestock_E_All_Data_(Normalized).csv"), encoding="utf-8", low_memory=False,
                usecols=["Area Code", "Area Code (M49)", "Area", "Item Code", "Element", "Year", "Unit", "Value"])
q = q[q["Item Code"] == ITEM]
names = {}
for r in q[["Area Code (M49)", "Area", "Area Code"]].drop_duplicates().itertuples():
    names[m49(r[1])] = (SHORT.get(r[2], r[2]), r[3])
prod_t = q[(q.Element == "Production") & (q.Unit == "t")]
area = q[(q.Element == "Area harvested") & (q.Unit == "ha")]
world = prod_t[prod_t["Area Code"] == 5000].set_index("Year").Value
world_a = area[area["Area Code"] == 5000].set_index("Year").Value
years = sorted(int(y) for y in world.index)
cp = prod_t[prod_t["Area Code"] < 5000].copy()
cp["m"] = cp["Area Code (M49)"].map(m49)
ca = area[area["Area Code"] < 5000].copy()
ca["m"] = ca["Area Code (M49)"].map(m49)
piv = cp.pivot_table(index="m", columns="Year", values="Value", aggfunc="sum")
pa = ca.pivot_table(index="m", columns="Year", values="Value", aggfunc="sum")
top = piv[YEAR].dropna().sort_values(ascending=False)
countries = {}
for m in piv.index:
    countries[m] = dict(n=names[m][0], p={int(y): round(float(v)) for y, v in piv.loc[m].dropna().items()},
                        a={int(y): round(float(v)) for y, v in pa.loc[m].dropna().items()} if m in pa.index else {})
snap = [dict(m=m, n=names[m][0], t=round(float(v)), a=round(float(pa.loc[m, YEAR])) if m in pa.index and not np.isnan(pa.loc[m, YEAR]) else None)
        for m, v in top.items() if v > 0]

# ------------------------------------------------------------------ trade (green coffee)
tm = pd.read_pickle(FOOD / "cache/tm.pkl")
tm = tm[tm.comm == "coffee"].rename(columns={"Year": "y"})
tm["rep"] = tm.rep.map(m49)
tm["par"] = tm.par.map(m49)
imp = tm[tm.imp_t.notna() | tm.imp_v.notna()].rename(columns={"rep": "imp", "par": "exp"})[["exp", "imp", "y", "imp_t", "imp_v"]]
exp = tm[tm.exp_t.notna() | tm.exp_v.notna()].rename(columns={"rep": "exp", "par": "imp"})[["exp", "imp", "y", "exp_t", "exp_v"]]
fl = imp.merge(exp, on=["exp", "imp", "y"], how="outer")
fl["t"] = fl.imp_t.fillna(fl.exp_t)
fl["v"] = fl.imp_v.fillna(fl.exp_v)
fl = fl[(fl.exp != fl.imp) & (fl.t > 0)]
f = fl[fl.y == YEAR].sort_values("t", ascending=False)
tot = float(f.t.sum())
ex = f.groupby("exp").agg(t=("t", "sum"), v=("v", "sum")).sort_values("t", ascending=False)
im = f.groupby("imp").agg(t=("t", "sum"), v=("v", "sum")).sort_values("t", ascending=False)
wn = {m: c["n"] for m, c in json.load(open(ROOT / "assets/food-article/world.json"))["c"].items()}
for d in (ex, im):
    for m in d.index:
        if m not in names:
            names[m] = (SHORT.get(wn.get(m, m), wn.get(m, m)), None)
for m in set(fl.exp) | set(fl.imp):
    if m not in names:
        names[m] = (SHORT.get(wn.get(m, m), wn.get(m, m)), None)
wtr = fl.groupby("y").t.sum()
trade = dict(
    total=round(tot), value=round(float(f.v.sum())),
    flows=[[r.exp, r.imp, round(float(r.t)), None if np.isnan(r.v) else round(float(r.v))] for r in f.head(160).itertuples()],
    exp=[[m, round(float(r.t)), round(float(r.v))] for m, r in ex.head(30).iterrows()],
    imp=[[m, round(float(r.t)), round(float(r.v))] for m, r in im.head(30).iterrows()],
    world=[[int(y), round(float(v))] for y, v in wtr.items() if 1986 <= y <= YEAR],
)

# ------------------------------------------------------------------ prices (IMF via FRED)
def fred(sid):
    p = CACHE / f"{sid}.csv"
    if not p.exists() or "--force" in sys.argv:
        subprocess.run(["curl", "-sSfL", "-o", str(p), f"https://fred.stlouisfed.org/graph/fredgraph.csv?id={sid}"], check=True)
    d = pd.read_csv(p)
    d.columns = ["date", "v"]
    d = d[pd.to_numeric(d.v, errors="coerce").notna()]
    return [[r.date[:7], round(float(r.v), 1)] for r in d.itertuples()]


prices = dict(arabica=fred("PCOFFOTMUSDM"), robusta=fred("PCOFFROBUSDM"))
# US CPI for real prices (all items, monthly, 1982-84 = 100)
cpi = {r[0]: r[1] for r in fred("CPIAUCSL")}

names_out = {m: n for m, (n, _) in names.items()}
json.dump(dict(year=YEAR, years=years,
               world=dict(p=[round(float(world.get(y, np.nan))) for y in years], a=[round(float(world_a.get(y, np.nan))) for y in years]),
               snap=snap, countries={m: countries[m] for m in top.index[:40]}, names=names_out,
               trade=trade, prices=prices, cpi=[[k, v] for k, v in cpi.items()]),
          open(OUT / "coffee.json", "w"), separators=(",", ":"))

# ------------------------------------------------------------------ facts for the prose
print(f"world production {YEAR}: {world[YEAR]/1e6:.2f} Mt; area {world_a[YEAR]/1e6:.2f} Mha; 1961: {world[1961]/1e6:.2f} Mt")
cum = 0
for i, (m, v) in enumerate(top.head(15).items()):
    cum += v
    print(f"  {i+1:2d} {names[m][0]:<16} {v/1e3:8.0f} kt  {v/world[YEAR]*100:5.1f} %  cum {cum/world[YEAR]*100:5.1f} %   area {pa.loc[m, YEAR]/1e3 if m in pa.index else float('nan'):6.0f} kha  yield {v/pa.loc[m, YEAR] if m in pa.index else float('nan'):.2f} t/ha")
print(f"trade {YEAR}: {tot/1e6:.2f} Mt, value {f.v.sum()/1e6:.1f} bn USD, share of output {tot/world[YEAR]*100:.0f} %")
for lab, d in (("exporters", ex), ("importers", im)):
    print(" ", lab)
    for m, r in d.head(12).iterrows():
        print(f"    {names[m][0]:<16} {r.t/1e3:7.0f} kt  {r.v/1e6:5.2f} bn USD  {r.v/r.t:.2f} USD/kg")
print("  top flows")
for r in f.head(15).itertuples():
    print(f"    {names[r.exp][0]:>12} -> {names[r.imp][0]:<14} {r.t/1e3:6.0f} kt")
for k in ("arabica", "robusta"):
    s = prices[k]
    mx = max(s, key=lambda x: x[1])
    print(f"{k}: last {s[-1]}, max {mx}, 2020-01 {dict(s).get('2020-01')}, 2024-01 {dict(s).get('2024-01')}")

# ------------------------------------------------------------------ places and lines in the food article's map frame
sys.path.insert(0, str(pathlib.Path.home() / "code/ConceptsPlots/100_code/020_maps"))
from proj import equal_earth  # noqa: E402
PJ = equal_earth(0)
_xm, _ = PJ(np.array([180.0]), np.array([0.0]))
_, _yt = PJ(np.array([0.0]), np.array([84.0]))
_S = 1000.0 / (2 * float(_xm[0]))


def xy(lon, lat):
    x, y = PJ(np.array([float(lon)]), np.array([float(lat)]))
    return [round((float(x[0]) + float(_xm[0])) * _S, 1), round((float(_yt[0]) - float(y[0])) * _S, 1)]


# The spread of coffee (dates as given in the research notes, 070_research/research_notes/coffee_2026/010_*.md)
SPREAD = [
    ("Kaffa / SW Ethiopia", 36.2, 7.3, "wild arabica", "origin"),
    ("Mocha, Yemen", 43.25, 13.32, "c. 1450: Sufi coffee drinking; Mocha the export port", "1450"),
    ("Mecca", 39.83, 21.42, "1511: first ban (soon lifted)", "1511"),
    ("Cairo", 31.24, 30.04, "early 1500s", "1500s"),
    ("Istanbul", 28.98, 41.01, "1554: first coffeehouses", "1554"),
    ("Venice", 12.33, 45.44, "1645: first European coffeehouse", "1645"),
    ("Oxford / London", -0.13, 51.51, "1650–52", "1650"),
    ("Vienna", 16.37, 48.21, "1683 (legend) / 1685", "1685"),
    ("Chikmagalur, India", 75.77, 13.32, "c. 1670: Baba Budan's seven seeds", "1670"),
    ("Java (Batavia)", 106.85, -6.2, "1696/1699: Dutch plantations", "1696"),
    ("Amsterdam", 4.9, 52.37, "1706: a tree in the Hortus", "1706"),
    ("Paris", 2.35, 48.86, "1714: a tree for Louis XIV", "1714"),
    ("Martinique", -61.02, 14.64, "c. 1720–23: de Clieu's seedling", "1720"),
    ("Suriname / Fr. Guiana", -53.0, 4.5, "1718–1722", "1718"),
    ("Belém, Pará", -48.5, -1.46, "1727: Palheta brings seeds", "1727"),
    ("Saint-Domingue", -72.3, 19.0, "1788: about half of world coffee", "1788"),
    ("Ceylon", 80.7, 7.3, "1869–1880s: leaf rust ends coffee", "1869"),
    ("São Paulo / Santos", -46.33, -23.96, "19th c.: Brazil becomes no. 1", "1840"),
    ("Central Highlands, Vietnam", 108.0, 12.7, "after 1986: robusta boom", "1986"),
]
PORTS = [("Santos", -46.33, -23.96), ("Ho Chi Minh City", 106.7, 10.77), ("Cartagena", -75.5, 10.4), ("Buenaventura", -77.0, 3.88),
         ("Mombasa", 39.67, -4.04), ("Djibouti", 43.15, 11.6), ("Hamburg", 9.99, 53.55), ("Antwerp", 4.4, 51.22), ("Trieste", 13.77, 45.65),
         ("New Orleans", -90.07, 29.95), ("New York", -74.0, 40.7), ("Houston", -95.36, 29.76), ("Yokohama", 139.64, 35.44), ("Barcelona", 2.17, 41.38)]
geo = dict(spread=[dict(n=n, d=d, y=y, p=xy(lo, la)) for n, lo, la, d, y in SPREAD],
           ports=[dict(n=n, p=xy(lo, la)) for n, lo, la in PORTS],
           lat={str(l): xy(0, l)[1] for l in (-30, -23.44, 0, 23.44, 30, 25, -25)})
J = json.load(open(OUT / "coffee.json"))
J["geo"] = geo
json.dump(J, open(OUT / "coffee.json", "w"), separators=(",", ":"))
print("geo lat lines", geo["lat"])
