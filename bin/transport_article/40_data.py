"""Part 40 (goods): cache/40 (Destatis tables, OSRM routes) -> assets/transport-article/goods.json"""
import json, re, math
from pathlib import Path
H = Path(__file__).parent; C = H / "cache/40"
num = lambda s: float(s.replace(" ", "").replace("\u00a0", "").strip("()")) if re.search(r"\d", s) else 0
t = (C / "dlr.txt").read_text(); tk = t[t.index("Beförderungsleistung in Mill"):]; modal = []
for l in tk.splitlines():
    p = [x.strip() for x in l.split(";")]
    if re.fullmatch(r"20\d\d", p[0]): modal.append([int(p[0]), num(p[3]) / 1e3, (num(p[2]) or 130000) / 1e3, num(p[4]) / 1e3, num(p[6]) / 1e3, num(p[7]) / 1e3])
modal.sort()
def tab(f, ship, road):
    o = {}
    for l in (C / f).read_text().replace("\u00ad", "").splitlines():
        p = [x.strip() for x in l.split(" ; ")] if " ; " in l else []
        if len(p) > road and re.search(r"\d|^-", p[1]): o[p[0].split(";")[0][:22]] = [num(p[road].strip(" ;")), num(p[1]), num(p[ship])]
    return o
A, B = tab("dga.txt", 2, 4), tab("dgb.txt", 2, 3)
N = {"Erze,": "Ores, stones, sand, gravel", "Nahrungs": "Food and drink", "Sonstige Mineral": "Cement, glass, bricks", "Sammelgut": "Groupage", "Sekund": "Waste, recycling", "Erzeugnisse der Land": "Farm and forest products", "Chemische": "Chemicals", "Metalle": "Metals", "Kokerei": "Fuel, oil products", "Fahrzeuge": "Vehicles and parts", "Holzwaren": "Wood, paper", "Post": "Post, parcels", "Maschinen": "Machines, appliances", "Kohle": "Coal, crude oil", "Gutart": "Unknown (mostly containers)"}
what = []
for k, n in N.items():
    a = next(v for q, v in A.items() if q.startswith(k)); b = next(v for q, v in B.items() if q.startswith(k)); what.append({"n": n, "t": [round(x / 1e3, 1) for x in a], "k": [round(x / 1e3, 1) for x in b]})
S = dict(riem=(11.69, 48.145), mucn=(11.53, 48.2), ing=(11.43, 48.75), treu=(10.91, 48.955), ans=(10.58, 49.30), wue=(9.935, 49.80), gem=(9.69, 50.05), ful=(9.68, 50.55), beb=(9.80, 50.97), goe=(9.93, 51.54), kre=(9.97, 51.85), elze=(9.74, 52.12), leh=(9.98, 52.37), cel=(10.06, 52.62), uel=(10.56, 52.97), lue=(10.42, 53.25), masch=(10.04, 53.40), bill=(10.09, 53.52), port=(9.93, 53.52), lau=(9.70, 49.57), hn=(9.21, 49.14), korn=(9.18, 48.86), burg=(12.83, 48.17), mue=(12.53, 48.24))
R = {"par": "riem ing treu ans wue gem ful beb goe kre elze leh cel uel lue masch bill", "w1": "burg mue mucn", "w2": "mucn ing treu ans wue gem ful beb goe kre elze leh cel uel lue masch", "w3": "masch port", "ctr": "port masch lue uel cel leh elze kre goe beb ful gem wue lau hn korn"}
def km(l): return sum(6371 * 2 * math.asin(math.sqrt(math.sin(math.radians(b[1] - a[1]) / 2) ** 2 + math.cos(math.radians(a[1])) * math.cos(math.radians(b[1])) * math.sin(math.radians(b[0] - a[0]) / 2) ** 2)) for a, b in zip(l, l[1:]))
rail = {k: {"l": [S[x] for x in v.split()], "km": round(1.13 * km([S[x] for x in v.split()]) / 5) * 5} for k, v in R.items()}
road = json.loads((C / "roads.json").read_text())
json.dump({"modal": modal, "what": what, "rail": rail, "road": road}, open(H.parents[1] / "assets/transport-article/goods.json", "w"), ensure_ascii=False, separators=(",", ":"))
print(modal[0], modal[-1], {k: v["km"] for k, v in rail.items()}); print(what[:3], what[-1])
