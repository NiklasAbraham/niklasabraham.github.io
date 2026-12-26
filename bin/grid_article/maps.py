#!/usr/bin/env python3
"""Maps of the grid long read, drawn with the map kit (theme and helpers from bin/energy_article/maps.py). -> _includes/grid-article/*.svg
    python3 bin/grid_article/maps.py [world europe iberia split]"""
import importlib.util, pathlib, sys
H = pathlib.Path(__file__).resolve().parent
sp = importlib.util.spec_from_file_location("em", H.parent / "energy_article" / "maps.py"); e = importlib.util.module_from_spec(sp); sp.loader.exec_module(e)
e.OUT = H.parents[1] / "_includes" / "grid-article"; e.PREV = H / "cache" / "preview"
from shapely.geometry import box, Polygon
from shapely.ops import unary_union
Map, laea, theme, mix, out, legend_box, geodata = e.Map, e.laea, e.theme, e.mix, e.out, e.legend_box, e.geodata
from proj import equirect
INK, INK2, BLUE, WARM, TEAL, VIOLET, GOLD, GREY = e.INK, e.INK2, e.BLUE, e.WARM, e.TEAL, e.VIOLET, "#C99A1E", "#8A9099"
CT = {p.get("adm0_a3") or p.get("ADM0_A3"): g for p, g in geodata.natural_earth("admin_0_countries", "50m")}

HZ60 = "USA CAN MEX GTM BLZ HND SLV NIC CRI PAN CUB DOM HTI PRI BHS TTO COL VEN ECU PER GUY SUR BRA KOR PRK TWN PHL SAU".split()
def world():
    m = Map(equirect(0), bbox=(-170, -56, 180, 76), size=(1200, 560), theme=theme(), id="wf", rand=0.0)
    m.base(scale="110m", graticule=0, borders=False)
    col = {k: mix(BLUE, .30) for k in CT if k not in ("ATA", "JPN", "GRL")}; col["GRL"] = mix(BLUE, .30); col.update({k: mix(WARM, .55) for k in HZ60})
    m.countries(col, stroke="#FFFFFF", width=.7, scale="110m")
    j = CT["JPN"]; m.polygon(j.intersection(box(137.6, 34.5, 150, 46)), fill=mix(BLUE, .30), stroke="#FFFFFF", width=.4); m.polygon(j.difference(box(137.6, 34.5, 150, 46)), fill=mix(WARM, .55), stroke="#FFFFFF", width=.4)
    for lon, lat, t, w in [(-100, 41, "60 Hz", 700), (20, 5, "50 Hz", 700), (80, 52, "50 Hz", 700), (-55, -10, "60 Hz", 700), (134, -25, "50 Hz", 700)]: m.label(lon, lat, t, size=20, weight=w)
    m.label(146, 31, "Japan", size=14, anchor="start"); m.label(146, 26.5, "both", size=14, anchor="start"); m.label(43, 20.5, "Saudi Arabia", size=13, anchor="middle"); m.label(43, 16.6, "60 Hz", size=13)
    legend_box(m, 24, 440, [("sq", mix(BLUE, .30), "50 hertz, mostly 220 to 240 V"), ("sq", mix(WARM, .55), "60 hertz, often 100 to 127 V")], size=16)
    out(m, "map_world")

CE = "PRT ESP FRA BEL NLD LUX DEU CHE AUT ITA SVN HRV BIH SRB KOS MNE ALB MKD GRC BGR ROU HUN SVK CZE POL TUR UKR MDA EST LVA LTU MLT AND LIE MCO SMR".split()
AF = ["MAR", "DZA", "TUN"]
DK = lambda: {p["name"]: g for p, g in geodata.natural_earth("admin_1_states_provinces", "10m") if p.get("adm0_a3") == "DNK"}
def europe():
    m = Map(laea(14, 53), bbox=(-11, 34, 40, 69), size=(1100, 1040), theme=theme(), id="sy", rand=0.0); m.base(scale="50m", graticule=0)
    C = {"ce": BLUE, "no": TEAL, "gb": WARM, "ie": GOLD, "ru": GREY}
    col = {k: mix(C["ce"], .34) for k in CE}; col.update({k: mix(C["ce"], .15) for k in AF}); col.update({k: mix(C["no"], .45) for k in ("NOR", "SWE", "FIN")}); col.update({"GBR": mix(C["gb"], .5), "IRL": mix(C["ie"], .55), "RUS": mix(C["ru"], .35), "BLR": mix(C["ru"], .35)})
    m.countries(col, stroke="#FFFFFF", width=1)
    m.polygon(CT["GBR"].intersection(box(-8.4, 54, -5.4, 55.4)), fill=mix(C["ie"], .55), stroke="#FFFFFF", width=.8)
    d = DK(); east = unary_union([g for n, g in d.items() if n in ("Hovedstaden", "Sjælland")]); west = unary_union([g for n, g in d.items() if n not in ("Hovedstaden", "Sjælland")])
    m.polygon(west, fill=mix(C["ce"], .34), stroke="#FFFFFF", width=.6); m.polygon(east, fill=mix(C["no"], .45), stroke="#FFFFFF", width=.6)
    m.polygon(CT["RUS"].buffer(0).intersection(box(32.4, 44.2, 36.7, 46.3)), fill="#E9EDF5", stroke="#FFFFFF", width=1)
    m.countries({"DEU": "none"}, stroke=INK, width=2)
    L = [((9.36, 53.9), (6.9, 58.3)), ((8.6, 55.5), (-.2, 52.9)), ((4.0, 51.95), (.7, 51.4)), ((3.2, 51.3), (1.3, 51.3)), ((1.8, 50.9), (1.0, 51.1)), ((-1.6, 49.7), (-1.3, 50.8)), ((6.6, 59.5), (-1.5, 55.1)), ((21.2, 55.7), (16.4, 56.7)), ((24.6, 59.4), (24.9, 60.3)), ((17, 54.5), (14.8, 56.1)), ((10.9, 53.9), (13.1, 55.5)), ((12.1, 54.1), (12.0, 55.3)), ((9.6, 56.5), (8.0, 58.2)), ((10.4, 57.1), (12.0, 57.5)), ((-6.7, 53.5), (-3.1, 53.2)), ((-6.5, 52.2), (-5.0, 51.7)), ((6.83, 53.44), (6.7, 58.2))]
    for a, b in L: m.route([a, b], role="#A06A12", width=3.4); [m.point(*q, None, r=3.4, role="#A06A12") for q in (a, b)]
    for lon, lat, t, s in [(4.5, 46.6, "Continental Europe", 25), (17, 62.6, "Nordic", 22), (-1.5, 52.9, "Great\nBritain", 17), (-8.1, 53.1, "Ireland", 14), (35, 57.5, "Russia, Belarus", 18), (0, 35.6, "Morocco, Algeria, Tunisia", 14)]: m.label(lon, lat, t, size=s, weight=700)
    m.label(31.5, 49.2, "since 16 March 2022", size=14, weight=600, role=BLUE); m.label(25, 56.4, "since 9 Feb 2025", size=14, weight=600, role=BLUE)
    legend_box(m, 24, 40, [("line", "#A06A12", "direct-current link between areas")], size=17); out(m, "map_europe_sync")

def iberia():
    m = Map(laea(-3.5, 40), bbox=(-10.2, 34.6, 5, 45), size=(1000, 860), theme=theme(), id="ib", rand=0.0); m.base(scale="50m", graticule=0)
    m.countries({"ESP": mix(WARM, .26), "PRT": mix(WARM, .26), "FRA": mix(BLUE, .18), "MAR": mix(BLUE, .18)}, stroke="#FFFFFF", width=1.4)
    m.polygon(CT["ESP"].intersection(box(1.1, 38.5, 4.6, 40.3)), fill="#FFFFFF", stroke="#C9D0DC", width=1); m.label(3.0, 40.45, "Balearics: kept power", size=13, role=INK2)
    P = [(-3.6, 37.25, "1", "Granada 355 MW", "12:32:57", "r"), (-6.9, 38.85, "2", "Badajoz 727 MW", "12:33:16", "r"), (-5.9, 37.45, "3", "Seville 550 MW", "12:33:17.8", "r"), (-4.1, 41.0, "3", "Segovia 23 MW", "", "r"), (-7.0, 37.6, "3", "", "", "l"), (-6.35, 39.6, "3", "Cáceres 38 MW", "", "r")]
    for lon, lat, n, t, s, side in P:
        m.point(lon, lat, None, r=13 if t and "23" not in t and "38" not in t else 9, role=WARM); x, y = m.xy(lon, lat); m.text(x, y, n, size=14, weight=700, role="#FFFFFF", halo=False)
        if t: m.label(lon, lat, t, size=16, weight=700, anchor="start", dx=19, dy=-2 if s else 5)
        if s: m.label(lon, lat, s, size=14, anchor="start", dx=19, dy=16, role=INK2)
    for a, t, (dx, dy), an in [((2.6, 42.45), "Baixas–Vic", (-10, 34), "middle"), ((-1.72, 43.33), "Argia–Hernani, Argia–Arkale", (0, -16), "middle")]:
        m.point(*a, None, r=8, role=BLUE); m.label(*a, t, size=14, role=BLUE, weight=600, dx=dx, dy=dy, anchor=an)
    m.label(.6, 44.25, "AC lines to France open 12:33:21.4", size=15, weight=700, role=BLUE); m.point(-5.6, 35.95, None, r=8, role=BLUE); m.label(-5.6, 35.95, "Morocco opens 12:33:20.2", size=15, weight=700, role=BLUE, dx=16, dy=5, anchor="start")
    m.region_label(-3.2, 40.15, "Spain", size=24, role=INK2); m.label(-3.2, 39.75, "25.6 GW lost", size=15, role=INK2); m.region_label(-8.25, 40.6, "Portugal", size=17, role=INK2); m.label(-8.25, 40.25, "5.9 GW", size=14, role=INK2)
    out(m, "map_iberia")

def split():
    m = Map(laea(11, 48), bbox=(-9.5, 35.5, 30, 57.8), size=(1100, 860), theme=theme(), id="s6", rand=0.0); m.base(scale="50m", graticule=0)
    W, NE, SE = mix(WARM, .35), mix(BLUE, .35), mix(GOLD, .5)
    g = lambda *k: unary_union([CT[c].buffer(0) for c in k])
    # schematic course of the cut: north to south through Germany, Austria, Croatia, Hungary (after the map in the UCTE final report)
    cutW = Polygon([(-20, 30), (17.0, 30), (17.2, 43.5), (15.6, 45.4), (16.4, 46.6), (14.2, 47.7), (12.4, 48.0), (11.6, 49.7), (9.6, 51.2), (9.9, 52.6), (9.4, 54.6), (10.8, 58), (-20, 60)])
    south = Polygon([(16.6, 30), (32, 30), (32, 49), (22.8, 48.2), (20.6, 46.7), (18.4, 46.3), (15.6, 45.4), (17.2, 43.5)])
    allc = g(*[c for c in CE if c not in ("TUR", "UKR", "MDA", "EST", "LVA", "LTU", "MLT", "AND", "LIE", "MCO", "SMR", "ALB")]); d = DK(); allc = allc.union(unary_union([x for n, x in d.items() if n not in ("Hovedstaden", "Sjælland")])).union(CT["UKR"].intersection(box(22, 47.5, 25, 49.8)))
    A, B = allc.intersection(cutW).union(CT["ITA"].buffer(0)), allc.difference(CT["ITA"]).intersection(south).difference(cutW); 
    for geo, c in ((A, W), (B, SE), (allc.difference(CT["ITA"]).difference(cutW).difference(south), NE)): m.polygon(geo, fill=c, stroke="#FFFFFF", width=.6)
    m.borders(role="#FFFFFF", width=1)
    for lon, lat, a, b, c in [(1.2, 46.4, "West", "fell to 49.0 Hz", "too little power, 17 GW of customers cut"), (18.2, 51.9, "North-east", "rose to 51.4 Hz", "too much wind and coal power"), (22.6, 43.9, "South-east", "49.7 Hz", "")]:
        m.label(lon, lat, a, size=23, weight=700); m.label(lon, lat, b, size=18, weight=700, dy=25, role=INK2); 
        if c: m.label(lon, lat, c, size=14, dy=47, role=INK2)
    m.point(7.45, 53.15, "Ems crossing", r=8, role=INK, seite="l", size=15); out(m, "map_split2006")
if __name__ == "__main__":
    for w in sys.argv[1:] or ["world", "europe", "iberia", "split"]: globals()[w]()
