#!/usr/bin/env python3
"""Outlines for K.map: assets/js/lr/geo/{de,europe,world}.json from Natural Earth (public domain). Each: [{id, n, r: [[lon, lat, lon, lat, …], …]}]"""
import json, pathlib
from shapely.geometry import shape, box
from shapely.validation import make_valid
S = pathlib.Path.home() / "code/ConceptsPlots/900_data/maps"; O = pathlib.Path(__file__).resolve().parents[2] / "assets/js/lr/geo"; O.mkdir(exist_ok=True, parents=True)
def out(name, feats, tol, dec, clip=None, small=0):
    L = []
    for i, n, g in feats:
        g = make_valid(shape(g)); g = g.intersection(clip) if clip else g; g = g.simplify(tol)
        ps = [p for p in getattr(g, "geoms", [g]) if p.geom_type == "Polygon" and p.area > small] or [p for p in getattr(g, "geoms", [g]) if p.geom_type == "Polygon"][:1]
        r = [[round(v, dec) for xy in ring.coords for v in xy] for p in ps for ring in [p.exterior, *p.interiors]]
        if r: L.append(dict(id=i, n=n, r=r))
    (O / f"{name}.json").write_text(json.dumps(L, ensure_ascii=False, separators=(",", ":"))); print(name, len(L), (O / f"{name}.json").stat().st_size)
c10 = json.load(open(S / "ne_10m_admin_0_countries.geojson"))["features"]; c50 = json.load(open(S / "ne_50m_admin_0_countries.geojson"))["features"]; a1 = json.load(open(S / "ne_10m_admin_1_states_provinces.geojson"))["features"]
P = lambda f, *k: next(f["properties"][x] for x in k if f["properties"].get(x) not in (None, "-99", -99))
out("de", [(P(f, "iso_3166_2")[3:], P(f, "name"), f["geometry"]) for f in a1 if f["properties"]["iso_a2"] == "DE"], .008, 3)
out("nb", [(P(f, "ISO_A3_EH", "ADM0_A3"), P(f, "NAME"), f["geometry"]) for f in c10 if shape(f["geometry"]).intersects(box(2, 45.5, 19, 56.5))], .02, 2, box(1, 44.5, 20, 57.5), .001)
out("europe", [(P(f, "ISO_A3_EH", "ADM0_A3"), P(f, "NAME"), f["geometry"]) for f in c50 if shape(f["geometry"]).intersects(box(-25, 33, 45, 72))], .05, 2, box(-26, 30, 50, 73), .02)
out("world", [(P(f, "ISO_A3_EH", "ADM0_A3"), P(f, "NAME"), f["geometry"]) for f in c50 if f["properties"]["NAME"] != "Antarctica"], .25, 1, None, .4)
