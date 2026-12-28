#!/usr/bin/env python3
"""Maps of the steel long read, drawn with the map kit (theme and helpers from bin/energy_article/maps.py). -> _includes/steel-article/*.svg
    python3 bin/steel_article/maps.py [world trade germany]"""
import importlib.util, math, pathlib, sys
H = pathlib.Path(__file__).resolve().parent
sp = importlib.util.spec_from_file_location("em", H.parent / "energy_article" / "maps.py"); e = importlib.util.module_from_spec(sp); sp.loader.exec_module(e)
e.OUT = H.parents[1] / "_includes" / "steel-article"; e.PREV = H / "cache" / "preview"
Map, laea, mix, out, legend_box, geodata = e.Map, e.laea, e.mix, e.out, e.legend_box, e.geodata
from proj import equirect
sys.path.insert(0, str(pathlib.Path.home() / "code/FigKit"))
from figkit import anatomy as an      # inks of the anatomy figures; heat is the only colour and means hot metal
PALE, INK, TEXT, SLATE, MID, HOT = "#7f8aa0", an.NAVY, an.TEXT, an.SLATE, an.MID, an.heat(1300)[0]
def theme(): t = an.map_theme(e.literal_theme); t["fonts"] = e.theme()["fonts"]; return t

# crude steel 2025 in Mt and electric share in % (worldsteel, World Steel in Figures 2026; notes/40, notes/30); None = share not in the notes
MT = [("China", 104, 35, 960.8, 10.6), ("India", 79, 22, 164.9, 57.7), ("United States", -88, 39, 81.9, 71.3), ("Japan", 138.5, 36.5, 80.7, None), ("Russia", 58, 56, 67.9, None), ("South Korea", 127.5, 36, 62.2, None),
      ("Türkiye", 34, 39, 38.1, 72.2), ("Germany", 10, 51, 34.1, 30.6), ("Brazil", -46, -19, 33.4, None), ("Iran", 53, 32, 32.0, None), ("Viet Nam", 107, 15, 24.7, None), ("Italy", 11.5, 43.5, 20.7, 90.1), ("Indonesia", 112, -3, 19.0, None), ("Taiwan", 121, 23.7, 17.2, None), ("Mexico", -101, 24, 13.5, None)]
def world():
    m = Map(equirect(0), bbox=(-140, -45, 165, 72), size=(1200, 520), theme=theme(), id="sw", rand=0.0); m.base(scale="110m", graticule=0, borders=True)
    for n, lon, lat, v, s in sorted(MT, key=lambda q: -q[3]):
        c = SLATE if n == "China" else INK if n == "Germany" else MID; r = 2.75 * math.sqrt(v); m.point(lon, lat, None, r=r, role=c)
        big = r > 30; x, y = m.xy(lon, lat)
        if big: w = "#FFFFFF" if c == SLATE else INK; m.text(x, y - 4, n, size=17, weight=700, role=w, halo=False); m.text(x, y + 17, f"{v:.0f}", size=17, role=w, halo=False)
        else:
            dx, dy, an = {"South Korea": (-6, -34, "middle"), "Japan": (30, 4, "start"), "Viet Nam": (18, 5, "start"), "Taiwan": (16, 5, "start"), "Italy": (-16, 12, "end"), "Germany": (-20, -4, "end")}.get(n, (0, r + 18, "middle")); m.label(lon, lat, f"{n} {v:.0f}", size=15, weight=600, dx=dx, dy=dy, anchor=an)
    out(m, "map_world")

# Mt in 2025, Resources and Energy Quarterly December 2026 (notes/20): exporters of ore and coking coal; arrows are schematic, not shipping lanes
BEND = {"Australia 923": .18, "Australia 147": -.18, "Brazil 417": -.12, "South Africa 77": -.1, "Mongolia 61": -.2, "Russia 32": -.2, "Canada 31": .15}
def trade():
    m = Map(equirect(0), bbox=(-140, -48, 165, 72), size=(1200, 530), theme=theme(), id="tr", rand=0.0); m.base(scale="110m", graticule=0, borders=False)
    ore = [((118.5, -21), (121, 30), 923, "Australia 923", (-14, 26, "end")), ((-44, -20), (119, 27), 417, "Brazil 417", (0, 30, "middle")), ((23, -28), (116, 22), 77, "South Africa 77", (0, 26, "middle")), ((-66, 53), (3, 52), 62, "Canada 62", (0, -16, "middle"))]
    coal = [((148, -23), (125, 31), 147, "Australia 147", (0, 28, "middle")), ((104, 45), (113, 39), 61, "Mongolia 61", (-12, 6, "end")), ((-80, 38), (5, 48), 45, "United States 45", (0, 26, "middle")), ((88, 55), (116, 41), 32, "Russia 32", (0, -14, "middle")), ((-120, 51), (-139.5, 45), 31, "Canada 31", (8, -14, "start"))]
    for S, c, k in ((ore, PALE, .55), (coal, INK, .85)):
        for a, b, v, t, (dx, dy, an) in S:
            m.arrow(a, b, role=c, width=max(2, k * math.sqrt(v)), bogen=BEND.get(t, .15), kopf=9 + 1.1 * math.sqrt(v) * k); m.point(*a, None, r=max(5, .5 * math.sqrt(v)), role=c); m.label(*a, t, size=16, weight=700, role=INK if c == INK else TEXT, dx=dx, dy=dy, anchor=an)
    legend_box(m, 24, 430, [("line", PALE, "iron ore"), ("line", INK, "coking coal")], size=16); out(m, "map_trade")
# operator, lon, lat, label offset; kind bf = blast furnace works, eaf = larger electric works (notes/50)
SITES = [("Duisburg", "thyssenkrupp, HKM", 6.74, 51.48, "bf", "l"), ("Salzgitter", "Salzgitter AG", 10.41, 52.15, "bf", "r"), ("Bremen", "ArcelorMittal", 8.69, 53.13, "bf", "l"), ("Eisenhüttenstadt", "ArcelorMittal", 14.63, 52.17, "bf", "u"), ("Dillingen", "SHS", 6.74, 49.35, "bf", "r"),
         ("Lingen", "", 7.32, 52.47, "eaf", "r"), ("Hamburg", "", 9.91, 53.52, "eaf", "r"), ("Georgsmarienhütte", "", 8.05, 52.21, "eaf", "l"), ("Peine", "", 10.23, 52.32, "eaf", "u"), ("Riesa", "", 13.29, 51.31, "eaf", "r"), ("Hennigsdorf", "", 13.21, 52.64, "eaf", "u"), ("Brandenburg", "", 12.52, 52.42, "eaf", "l"), ("Kehl", "", 7.82, 48.6, "eaf", "r"), ("Meitingen", "", 10.86, 48.55, "eaf", "r"), ("Siegen", "", 8.02, 50.9, "eaf", "r"), ("Unterwellenborn", "", 11.44, 50.65, "eaf", "r")]
def germany():
    m = Map(laea(10.4, 51.2), bbox=(4.6, 47.1, 16.2, 55.2), size=(900, 940), theme=theme(), id="sg", rand=0.0); m.base(scale="10m", graticule=0); m.countries({"DEU": an.T1}, stroke=PALE, width=1.2)
    for n, op, lon, lat, k, s in SITES:
        bf = k == "bf"; r = 13 if bf else 7; m.point(lon, lat, None, r=r, role=INK if bf else PALE); d = {"r": (r + 7, 5, "start"), "l": (-r - 7, 5, "end"), "u": (0, -r - 8 - (16 if op else 0), "middle")}[s]
        m.label(lon, lat, n, size=18 if bf else 15, weight=700 if bf else 500, dx=d[0], dy=d[1], anchor=d[2])
        if op: m.label(lon, lat, op, size=14, role=TEXT, dx=d[0], dy=d[1] + 17, anchor=d[2])
    legend_box(m, 24, 40, [("dot", INK, "blast furnaces"), ("dot", PALE, "electric arc furnaces")], size=17); out(m, "map_germany")
# places of the early history (notes/80): lon, lat, name, note, kind, label side
EARLY = [(39.7, 38.2, "Çayönü", "copper, 8200 BCE", "c", "r"), (21.5, 44.3, "Belovode", "smelted copper, 5000 BCE", "c", "u"), (35.0, 29.8, "Timna", "copper, 11th–10th c. BCE", "c", "d"), (-3.85, 53.3, "Great Orme", "copper, 1600 BCE", "c", "l"), (31.2, 29.4, "Gerzeh", "meteorite beads, 3200 BCE", "i", "l"),
         (33.8, 39.3, "Kaman-Kalehöyük", "iron, 20th–18th c. BCE", "i", "l"), (8, 9.5, "Nok", "iron, 7th c. BCE", "i", "r"), (-3.3, 13.2, "Douroula", "iron, 8th c. BCE", "i", "u"), (82, 25.5, "Uttar Pradesh", "iron, 1800–1000 BCE", "i", "r"), (77.2, 28.5, "Delhi", "pillar, about 400", "i", "u"), (62.2, 37.7, "Merv", "crucible steel, 9th c.", "s", "r"), (71.6, 41, "Akhsiket", "crucible steel, 9th–12th c.", "s", "u"),
         (80.8, 6.7, "Samanalawewa", "wind furnaces, 7th–11th c.", "s", "d"), (78.6, 11.6, "Tamil Nadu", "wootz", "s", "l"), (133, 35.3, "Shimane", "tatara steel", "s", "u"), (119, 32.3, "Luhe", "cast iron, 5th c. BCE", "l", "d"), (113.4, 34.8, "Guxingzhen", "Han furnaces", "l", "l"), (116.9, 38.3, "Cangzhou", "iron lion, 953", "l", "u"), (15.9, 60.1, "Lapphyttan", "blast furnace, 12th c.", "l", "r"), (.3, 51, "Weald", "cannon, 1543", "l", "d")]
def early():
    m = Map(equirect(0), bbox=(-30, -2, 146, 66), size=(1200, 620), theme=theme(), id="se", rand=0.0); m.base(scale="110m", graticule=0, borders=False); C = dict(c=MID, i=PALE, s=INK, l=HOT)
    for lon, lat, n, t, k, sd in EARLY:
        m.point(lon, lat, None, r=7.5, role=C[k]); dx, dy, an = {"r": (13, 0, "start"), "l": (-13, 0, "end"), "u": (0, -29, "middle"), "d": (0, 25, "middle")}[sd]
        m.label(lon, lat, n, size=17, weight=700, dx=dx, dy=dy, anchor=an); m.label(lon, lat, t, size=13.5, role=TEXT, dx=dx, dy=dy + 16, anchor=an)
    legend_box(m, 24, 470, [("dot", MID, "copper"), ("dot", PALE, "iron that was never melted"), ("dot", INK, "steel"), ("dot", HOT, "liquid iron")], size=16); out(m, "map_early")
if __name__ == "__main__":
    for w in sys.argv[1:] or ["world", "trade", "germany", "early"]: globals()[w]()
