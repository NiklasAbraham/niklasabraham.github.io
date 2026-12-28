#!/usr/bin/env python3
"""Data figures (matplotlib, look: figkit.anatomy) -> assets/steel-article/media/*.webp, and the data file of the interactive
figures -> assets/steel-article/steel.json. Numbers from notes/ (key in the comment).
    python3 bin/steel_article/plots.py [data strength rails electric prices germany ets supply stops co2]"""
import json, pathlib, sys
H = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(pathlib.Path.home() / "code/FigKit"))      # the chart look of the anatomy figures, shared with the desk's reports
from figkit import anatomy as an
an.use(); plt = an.plt
import os
import numpy as np
OUT = pathlib.Path(os.environ.get("STEEL_PLOTS", H.parents[1] / "assets/steel-article/media"))      # STEEL_PLOTS=/tmp/x writes a preview
def save(f, n): print("wrote", an.save(f, OUT / n))

def data():
    """race: worldsteel yearbooks (w: table of selected years); cost: consumption table of the notes (c: calculator, after IEAGHG 2024 and Vogl 2018)"""
    race = dict(years=[1970, 1980, 1990, 2000, 2005, 2010, 2015, 2020, 2021, 2022, 2023, 2024, 2025], world=[595, 717, 770, 850, 1148, 1435, 1626, 1883, 1963, 1889, 1904, 1887, 1849], series={
        "China": [18, 37.1, 66.3, 128.5, 353.2, 638.7, 803.8, 1064.8, 1035.2, 1019.1, 1028.9, 1005.1, 960.8], "India": [6.3, 9.5, 15.0, 26.9, 45.8, 69.0, 89.0, 100.3, 118.2, 125.4, 140.8, 149.4, 164.9],
        "United States": [119.3, 101.5, 89.7, 101.8, 94.9, 80.5, 78.8, 72.7, 85.8, 80.5, 81.4, 79.5, 81.9], "Japan": [93.3, 111.4, 110.3, 106.4, 112.5, 109.6, 105.1, 83.2, 96.3, 89.2, 87.0, 84.0, 80.7],
        "Soviet Union": [115.9, 147.9, 154.4] + [None] * 10, "Russia": [None] * 3 + [59.1, 66.1, 66.9, 70.9, 71.6, 77.0, 71.7, 76.0, 71.0, 67.9], "South Korea": [.5, 8.6, 23.1, 43.1, 47.8, 58.9, 69.7, 67.1, 70.4, 65.8, 66.7, 63.6, 62.2], "Germany": [50.5, 51.1, 44.0, 46.4, 44.5, 43.8, 42.7, 35.7, 40.2, 36.9, 35.4, 37.3, 34.1]},
        notes={1970: "The United States and the Soviet Union lead. China makes less than half as much as the two German states together.", 1980: "The Soviet Union is ahead of everyone.", 1990: "The last year of the Soviet Union as the largest producer.", 2000: "China is already first, with 15 % of the world.", 2005: "In five years China has added more than Japan and the United States make together.", 2010: "China makes 45 % of all steel.", 2015: "Every second tonne is Chinese.", 2020: "China passes a billion tonnes, 57 % of the world.", 2021: "The highest world total so far.", 2025: "China shrinks for the second year in a row, India grows by a tenth."})
    cost = dict(now=dict(co2=80, h2=4.1, el=56, coal=170, ore=100, scrap=320, gas=8.6), pellet=40, presets={"Study values": {}, "Germany, spring 2026": dict(h2=8.5, co2=82), "Cheap wind and sun": dict(h2=2, el=30), "CO₂ at 200 euros": dict(co2=200)}, routes=[
        dict(id="bf", name="Blast furnace", ore=1.37, scrap=.125, coal=.6, gas=0, el=0, h2=0, fix=160, co2=1.837), dict(id="eaf", name="Scrap, electric", ore=0, scrap=1.08, coal=0, gas=.4, el=.5, h2=0, fix=125, co2=.07),
        dict(id="ng", name="Natural gas", ore=0, pellet=1.3, scrap=.224, coal=.01, gas=8.9, el=.5, h2=0, fix=170, co2=.579), dict(id="h2", name="Hydrogen", ore=0, pellet=1.3, scrap=.224, coal=.05, gas=.1, el=1.05, h2=53, fix=175, co2=.24)])
    p = H.parents[1] / "assets/steel-article/steel.json"; p.write_text(json.dumps(dict(race=race, cost=cost), ensure_ascii=False, separators=(",", ":")))
    n = cost["now"]; print({r["id"]: round(r["ore"] * n["ore"] + r.get("pellet", 0) * 140 + sum(r[k] * n[k] for k in ("scrap", "coal", "gas", "el", "h2", "co2")) + r["fix"], 1) for r in cost["routes"]})

def strength():  # s:tube, s:dp, s:press, s:wire, s:al2, s:conc
    f, a = an.figure(8.8, 3.3); an.hbars(a, [("Concrete C30/37", 2.9, "white"), ("Aluminium 6082-T6", 310, "white"), ("Structural steel S235", 360), ("Structural steel S355", 510), ("Dual-phase sheet, car body", 600), ("Press-hardened 22MnB5, door pillar", 1500), ("Piano wire, 1 mm", 2060, "navy")], kind="mid", fmt=lambda v: f"{v:,.0f}" if v > 5 else f"{v}", unit_text="Tensile strength, MPa", xmax=2300); save(f, "strength.webp")
def rails():  # s:price
    f, a = an.figure(8.4, 3.4); D = [(1867, 166), (1870, 106.79), (1880, 67.52), (1890, 31.78), (1898, 17.62), (1899, 28.12)]; x, y = zip(*D); a.set_ylim(0, 185); a.set_xlim(1865, 1901); an.slab(a); an.line(a, x, y, dots="open", last=True)
    for (u, v), (dx, dy) in zip(D, [(9, 3), (9, 6), (8, 8), (4, 11), (-12, -13), (-5, 13)]): an.num(a, u, v, f"${v:.0f}", dx, dy)
    an.unit(a, "US dollars per long ton"); save(f, "rails.webp")
def electric():  # w: process table 2025
    R = [("Iran", 91.9), ("Italy", 90.1), ("Türkiye", 72.2), ("Spain", 71.7), ("United States", 71.3), ("India", 57.7), ("European Union", 45.8), ("Germany", 30.6, "navy"), ("World", 30.3, "mid"), ("South Korea", 27.0), ("Japan", 25.8), ("Brazil", 22.9), ("China", 10.6)]
    f, a = an.figure(8.4, 4.9); an.hbars(a, R, fmt="{:.0f} %", unit_text="Share of crude steel made in electric furnaces, 2025", xmax=102); save(f, "electric.webp")
def prices():  # w:pr21 pr24 pr26; own index-free plot in each market's currency would mislead, so only the two dollar series and the euro series, labelled
    Y = [2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026]; f, a = an.figure(8.8, 4); a.set_xlim(2018.8, 2026.2); a.set_ylim(0, 1950); a.set_xticks(Y, [str(y) for y in Y[:-1]] + ["H1 2026"]); a.set_yticks(range(0, 1801, 300), [f"{v:,}" for v in range(0, 1801, 300)]); an.slab(a)
    for v, k, n, d in (([663, 647, 1769, 1122, 1015, 856, 937, 1136], "navy", "United States, $", "open"), ([474, 471, 982, 907, 712, 627, 598, 677], "slate", "Northern Europe, €", "full"), ([483, 490, 728, 588, 504, 454, 413, 428], "dash", "China, $", "full")): an.line(a, Y, v, k, d, n, dx=22); an.num(a, 2021, v[2], f"{v[2]:,}", 0, 12, ha="center")
    an.unit(a, "Hot-rolled coil, per tonne"); save(f, "prices.webp")
def germany():  # e: series 2000-2025
    B = [33.052, 31.654, 31.809, 31.377, 32.158, 30.857, 32.55, 33.535, 31.193, 21.335, 30.615, 30.079, 28.872, 29.185, 29.881, 30.054, 29.486, 30.29, 29.732, 27.722, 24.1, 28.1, 25.9, 25.6, 26.5, 23.6]; E = [13.324, 13.149, 13.206, 13.432, 14.216, 13.667, 14.674, 15.015, 14.639, 11.336, 13.215, 14.204, 13.789, 13.459, 13.062, 12.622, 12.594, 13.007, 12.703, 11.905, 11.5, 12.1, 11.0, 9.8, 10.8, 10.4]
    x = np.arange(2000, 2026); f, a = an.figure(9, 3.9); a.set_xlim(1999.3, 2025.7); a.set_ylim(0, 52); a.set_yticks(range(0, 51, 10)); a.grid(axis="y", color=an.GRID, lw=.8); an.columns(a, x, [[(b, "mid"), (e, "plain")] for b, e in zip(B, E)], width=.72, depth=3.6); a.set_xticks(range(2000, 2026, 5)); a.tick_params(axis="y", length=0)
    an.name(a, 2025.36, B[-1] / 2, "blast furnace\nand converter", dx=11); an.name(a, 2025.36, B[-1] + E[-1] / 2, "electric\nfurnace", dx=11)
    for y in (2007, 2009, 2025): t = B[y - 2000] + E[y - 2000]; an.num(a, y, t, f"{t:.1f}", 8 if y == 2025 else 1, 9, ha="center", halo=True)
    an.unit(a, "Crude steel, million tonnes", dy=0); save(f, "germany.webp")
def ets():  # e:ets
    Y = list(range(2026, 2035)); V = [97.5, 95, 90, 77.5, 51.5, 39, 26.5, 14, 0]; f, a = an.figure(8.4, 3.5); a.set_ylim(0, 100); a.set_xlim(2025.5, 2034.55); a.set_yticks([]); an.columns(a, Y, [[(v, "mid"), (100 - v, "diag")] for v in V], width=.72, depth=5); a.set_xticks(Y)
    for y, v in zip(Y, V): an.num(a, y, min(v, 91) if v else 0, f"{v:g}", 0, -10 if v > 12 else 11, ha="center", bbox=dict(facecolor="white", edgecolor="none", pad=1.6) if not v else None)
    an.name(a, 2032.0, 62, "to be paid for", ha="center", halo=True, size=11); an.name(a, 2027.0, 45, "free", ha="center", size=11); an.unit(a, "% of the benchmark", dy=2); save(f, "ets.webp")
def supply():  # f:eu-crm
    f, a = an.figure(8.4, 3.2); an.hbars(a, [("Niobium, processed", 100), ("Vanadium, processed", 100), ("Manganese ore", 96), ("Iron ore", 77, "navy"), ("Nickel, processed", 75), ("Coking coal", 66, "navy"), ("Chromium, processed", 42)], fmt="{} %", unit_text="Share of EU demand that is imported (2023 assessment, mostly 2016 to 2020 data)", xmax=112); save(f, "supply.webp")
def stops():  # f:banking cosipa pohang-restart pohang
    f, a = an.figure(9.6, 3.9); a.set_xscale("log"); a.set_xlim(.14, 900); a.set_ylim(-.5, 7.3); a.set_yticks([]); a.spines["left"].set_visible(False); an.ruler(a, [1, 3, 7, 21, 90, 730], ["1 day", "3 days", "1 week", "3 weeks", "3 months", "2 years"])
    for y, n, x0, x1, k in ((6.6, "Hearth still hot", 3, 7, 1250), (5.6, "Hearth solid but warm", 14, 21, 640), (4.6, "Better to lower the charge", 21, 730, "plain")): an.Block(a, x0, y - .29, x1, y + .29, k); an.name(a, x1 if x1 < 100 else x0, y, n, dx=13 if x1 < 100 else 9)
    P = [("Cosipa, Brazil, 2007: off for 2.2 days, hearth chilled, normal again after 10 more", 2.2, 12.2), ("Pohang no. 3, Korea, 2022: flooded, back after 4 days", 4, 4), ("The whole Pohang works: 135 days", 135, 135), ("Tubarão no. 2, Brazil: restarted after 2 years, an exception", 730, 730)]
    for i, (n, x1, x2) in enumerate(P): y = 3.2 - i; an.Block(a, .15, y - .12, x2, y + .12, depth=5, parts=[(x1, "slate" if i == 0 else "mid")] + ([(x2, "white")] if x2 > x1 else [])); a.annotate(n, (.15, y + .12), (3, 5), textcoords="offset points", fontsize=9.6, color=an.INK, va="bottom", bbox=dict(facecolor="white", edgecolor="none", pad=.8), zorder=6)
    save(f, "stops.webp")
def co2():  # c:ws (routes) c:bfs (stacks of a reference works, 2,090 kg per t of coil)
    f, (a, b) = an.figure(10.8, 3.4, 1, 2, width_ratios=(1, 1.2)); an.hbars(a, [("Blast furnace", 2.38, "navy"), ("Direct reduction,\nmostly natural gas", 1.47, "mid"), ("Scrap, electric", .73)], fmt="{}", unit_text="t CO₂ per t of crude steel, world 2025", xmax=2.9, height=.5)
    an.hbars(b, [("Power plant, burning furnace gas", 47.0), ("Hot stoves of the blast furnace", 21.2), ("Sinter plant", 13.9), ("Coke ovens", 9.3), ("Lime, rolling, casting", 6.2), ("Converter", 2.4)], fmt="{:.0f} %", unit_text="Which chimney it leaves by, integrated works", xmax=57); f.tight_layout(w_pad=2.5); save(f, "co2.webp")
if __name__ == "__main__":
    for n in sys.argv[1:] or ["data", "strength", "rails", "electric", "prices", "germany", "ets", "supply", "stops", "co2"]: globals()[n]()
