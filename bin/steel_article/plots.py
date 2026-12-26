#!/usr/bin/env python3
"""Data figures (matplotlib, style of bin/energy_article/style.py) -> assets/steel-article/media/*.webp, and the data file of the interactive
figures -> assets/steel-article/steel.json. Numbers from notes/ (key in the comment).
    python3 bin/steel_article/plots.py [data strength rails electric prices germany ets supply stops co2]"""
import importlib.util, json, pathlib, sys
H = pathlib.Path(__file__).resolve().parent
sp = importlib.util.spec_from_file_location("st", H.parent / "energy_article" / "style.py"); s = importlib.util.module_from_spec(sp); sp.loader.exec_module(s)
s.OUT = H.parents[1] / "assets" / "steel-article" / "media"
import numpy as np
plt, INK, INK2, MUTED, RULE, BLUE, WARM, TEAL, VIOLET, GOLD = s.plt, s.INK, s.INK2, s.MUTED, s.RULE, s.BLUE, s.WARM, s.TEAL, s.VIOLET, "#C99A1E"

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

def hbar(rows, name, xlabel, fmt, size, xmax, col=BLUE):
    f, a = plt.subplots(figsize=size)
    for i, r in enumerate(rows[::-1]): a.barh(i, r[1], color=r[2] if len(r) > 2 else col, height=.62); a.text(r[1] + xmax * .008, i, fmt(r[1]), va="center", weight="semibold", fontsize=10.5)
    a.set_yticks(range(len(rows)), [r[0] for r in rows[::-1]], fontsize=10.5, color=INK); a.tick_params(left=False); a.set_xlim(0, xmax); a.set_xlabel(xlabel); s.grid(a, "x"); s.save(f, name)
def strength():  # s:tube, s:dp, s:press, s:wire, s:al2, s:conc
    hbar([("Concrete C30/37", 2.9, MUTED), ("Aluminium 6082-T6", 310, MUTED), ("Structural steel S235", 360), ("Structural steel S355", 510), ("Dual-phase sheet, car body", 600), ("Press-hardened 22MnB5, door pillar", 1500), ("Piano wire, 1 mm", 2060, WARM)], "strength.webp", "Tensile strength, MPa", lambda v: f"{v:,.0f}" if v > 5 else f"{v}", (8.8, 3.3), 2350)
def rails():  # s:price
    f, a = plt.subplots(figsize=(8, 3.3)); D = [(1867, 166), (1870, 106.79), (1880, 67.52), (1890, 31.78), (1898, 17.62), (1899, 28.12)]; x, y = zip(*D); a.plot(x, y, "-o", color=WARM, lw=2.6, ms=6)
    for (u, v), (dx, dy) in zip(D, [(8, 2), (8, 4), (8, 4), (4, 9), (-4, -17), (7, 5)]): a.annotate(f"${v:.0f}" , (u, v), (dx, dy), textcoords="offset points", weight="semibold")
    a.set_ylim(0, 185); a.set_xlim(1865, 1903); a.set_ylabel("US dollars per long ton"); s.grid(a); s.save(f, "rails.webp")
def electric():  # w: process table 2025
    R = [("Iran", 91.9), ("Italy", 90.1), ("Türkiye", 72.2), ("Spain", 71.7), ("United States", 71.3), ("India", 57.7), ("European Union", 45.8), ("Germany", 30.6, WARM), ("World", 30.3, INK2), ("South Korea", 27.0), ("Japan", 25.8), ("Brazil", 22.9), ("China", 10.6)]
    hbar(R, "electric.webp", "Share of crude steel made in electric furnaces, 2025, %", lambda v: f"{v:.0f} %", (8.4, 4.4), 102)
def prices():  # w:pr21 pr24 pr26; own index-free plot in each market's currency would mislead, so only the two dollar series and the euro series, labelled
    Y = [2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026]; f, a = plt.subplots(figsize=(8.8, 3.8))
    for v, c, n, dy in (([663, 647, 1769, 1122, 1015, 856, 937, 1136], WARM, "United States, $", 0), ([474, 471, 982, 907, 712, 627, 598, 677], BLUE, "Northern Europe, €", 0), ([483, 490, 728, 588, 504, 454, 413, 428], TEAL, "China, $", 0)): a.plot(Y, v, "-o", color=c, lw=2.6, ms=5); a.text(2026.12, v[-1] + dy, n, color=c, weight="bold", va="center"); a.text(2021, v[2] + 45, f"{v[2]:,}", ha="center", color=c, weight="semibold")
    a.set_xlim(2018.8, 2027.9); a.set_ylim(0, 1950); a.set_xticks(Y, [str(y) for y in Y[:-1]] + ["H1 2026"]); a.set_ylabel("Hot-rolled coil, per tonne"); s.grid(a); s.save(f, "prices.webp")
def germany():  # e: series 2000-2025
    B = [33.052, 31.654, 31.809, 31.377, 32.158, 30.857, 32.55, 33.535, 31.193, 21.335, 30.615, 30.079, 28.872, 29.185, 29.881, 30.054, 29.486, 30.29, 29.732, 27.722, 24.1, 28.1, 25.9, 25.6, 26.5, 23.6]; E = [13.324, 13.149, 13.206, 13.432, 14.216, 13.667, 14.674, 15.015, 14.639, 11.336, 13.215, 14.204, 13.789, 13.459, 13.062, 12.622, 12.594, 13.007, 12.703, 11.905, 11.5, 12.1, 11.0, 9.8, 10.8, 10.4]
    x = np.arange(2000, 2026); f, a = plt.subplots(figsize=(9, 3.7)); a.bar(x, B, color=INK2, width=.78); a.bar(x, E, bottom=B, color=TEAL, width=.78); a.text(2025.9, B[-1] / 2, "blast furnace\nand converter", color=INK2, weight="semibold", ha="left", va="center", fontsize=11); a.text(2025.9, B[-1] + E[-1] / 2, "electric\nfurnace", color=TEAL, weight="semibold", fontsize=11, ha="left", va="center")
    for y in (2007, 2009, 2025): t = B[y - 2000] + E[y - 2000]; a.text(y, t + .8, f"{t:.1f}", ha="center", weight="semibold")
    a.set_ylim(0, 54); a.set_xlim(1999.3, 2025.7); a.set_ylabel("Crude steel, million tonnes"); s.grid(a); s.save(f, "germany.webp")
def ets():  # e:ets
    Y = list(range(2026, 2035)); V = [97.5, 95, 90, 77.5, 51.5, 39, 26.5, 14, 0]; f, a = plt.subplots(figsize=(8.4, 3.2)); a.bar(Y, V, color=BLUE, width=.7); a.bar(Y, [100 - v for v in V], bottom=V, color=WARM, alpha=.35, width=.7)
    for y, v in zip(Y, V): a.text(y, v + 2 if v < 90 else v - 9, f"{v:g}", ha="center", weight="semibold", color=INK if v < 90 else "white")
    a.text(2033.95, 60, "to be paid", ha="center", color=WARM, weight="bold", rotation=90, va="center"); a.text(2027.0, 40, "free", ha="center", color="white", weight="bold"); a.set_xticks(Y); a.set_ylim(0, 100); a.set_ylabel("% of the benchmark"); s.save(f, "ets.webp")
def supply():  # f:eu-crm
    hbar([("Niobium, processed", 100), ("Vanadium, processed", 100), ("Manganese ore", 96), ("Iron ore", 77, WARM), ("Nickel, processed", 75), ("Coking coal", 66, WARM), ("Chromium, processed", 42)], "supply.webp", "Share of EU demand that is imported, % (2023 assessment, mostly 2016 to 2020 data)", lambda v: f"{v} %", (8.4, 3.1), 112)
def stops():  # f:banking cosipa pohang-restart pohang
    f, a = plt.subplots(figsize=(9.6, 3.5)); R = [("Hearth still hot", 3, 7, "#E8792F"), ("Hearth solid but warm", 14, 21, WARM), ("Better to lower the charge", 21, 730, INK2)]
    for i, (n, x0, x1, c) in enumerate(R): y = 6.6 - i; a.barh(y, x1 - x0, left=x0, height=.6, color=c); a.text(x1 * 1.12 if i < 2 else x0 * 1.15, y, n, va="center", weight="semibold", color=INK if i < 2 else "white")
    P = [("Cosipa, Brazil, 2007: off for 2.2 days, hearth chilled, normal again after 10 more", 2.2, 12.2), ("Pohang no. 3, Korea, 2022: flooded, back after 4 days", .15, 4), ("The whole Pohang works: 135 days", .15, 135), ("Tubarão no. 2, Brazil: restarted after 2 years, an exception", .15, 730)]
    for i, (n, x0, x1) in enumerate(P):
        y = 3.4 - i; a.plot([.15, x1], [y, y], color=BLUE, lw=2); a.plot(x1, y, "o", color=BLUE, ms=8); 
        if i == 0: a.plot([.15, 2.2], [y, y], color=BLUE, lw=6, solid_capstyle="butt")
        a.text(.16, y + .24, n, fontsize=9.8, color=INK, bbox=dict(facecolor="white", edgecolor="none", pad=.6), va="bottom")
    a.set_xscale("log"); a.set_xlim(.14, 1100); a.set_ylim(-.3, 7.2); a.set_yticks([]); a.spines["left"].set_visible(False); a.set_xticks([1, 3, 7, 21, 90, 365, 730], ["1 day", "3 days", "1 week", "3 weeks", "3 months", "1 year", "2 years"]); a.minorticks_off(); a.grid(axis="x", color="#e6eaf1", lw=.8); a.set_axisbelow(True); s.save(f, "stops.webp")
def co2():  # c:ws (routes) c:bfs (stacks of a reference works, 2,090 kg per t of coil)
    f, (a, b) = plt.subplots(1, 2, figsize=(10.4, 3.3), width_ratios=(1, 1.25)); R = [("Blast furnace", 2.38, WARM), ("Direct reduction,\nmostly natural gas", 1.47, GOLD), ("Scrap, electric", .73, TEAL)]
    for i, (n, v, c) in enumerate(R[::-1]): a.barh(i, v, color=c, height=.6); a.text(v + .04, i, f"{v}", va="center", weight="semibold")
    a.set_yticks(range(3), [r[0] for r in R[::-1]], color=INK, fontsize=10.5); a.set_xlim(0, 2.8); a.tick_params(left=False); a.set_xlabel("t CO₂ per t of crude steel, world 2025"); s.grid(a, "x")
    Q = [("Power plant, burning furnace gas", 47.0), ("Hot stoves of the blast furnace", 21.2), ("Sinter plant", 13.9), ("Coke ovens", 9.3), ("Lime, rolling, casting", 6.2), ("Converter", 2.4)]
    for i, (n, v) in enumerate(Q[::-1]): b.barh(i, v, color=INK2, height=.6); b.text(v + .8, i, f"{v:.0f} %", va="center", weight="semibold")
    b.set_yticks(range(6), [q[0] for q in Q[::-1]], color=INK, fontsize=10.5); b.set_xlim(0, 56); b.tick_params(left=False); b.set_xlabel("Which chimney it leaves by, integrated works"); s.grid(b, "x"); f.tight_layout(w_pad=2.5); s.save(f, "co2.webp")
if __name__ == "__main__":
    for n in sys.argv[1:] or ["data", "strength", "rails", "electric", "prices", "germany", "ets", "supply", "stops", "co2"]: globals()[n]()
