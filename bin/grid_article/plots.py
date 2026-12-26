#!/usr/bin/env python3
"""Data figures of the grid long read (matplotlib, style of bin/energy_article/style.py) -> assets/grid-article/media/*.webp
    python3 bin/grid_article/plots.py [cable clock saidi restore incidents fleet]"""
import importlib.util, json, math, pathlib, sys
H = pathlib.Path(__file__).resolve().parent
sp = importlib.util.spec_from_file_location("st", H.parent / "energy_article" / "style.py"); s = importlib.util.module_from_spec(sp); sp.loader.exec_module(s)
s.OUT = H.parents[1] / "assets" / "grid-article" / "media"
import numpy as np
plt, INK, INK2, MUTED, RULE, BLUE, WARM, TEAL, VIOLET, GOLD = s.plt, s.INK, s.INK2, s.MUTED, s.RULE, s.BLUE, s.WARM, s.TEAL, s.VIOLET, "#C99A1E"

def cable():
    L = np.linspace(0, 400, 801); f, a = plt.subplots(figsize=(8, 3.5))
    for q, c, n in ((9.1, WARM, "underground or sea cable, AC"), (.6, BLUE, "overhead line, AC")):
        y = np.sqrt(np.clip(1 - (q * L / 1000) ** 2, 0, None)) * 100; k = q * L <= 1000; a.plot(L[k], y[k], color=c, lw=2.6)
    a.axhline(100, color=TEAL, lw=2.6); a.text(398, 103.5, "direct current (converter needed at each end)", ha="right", color=TEAL, weight="semibold"); a.text(398, 89, "overhead line, alternating current", ha="right", color=BLUE, weight="semibold")
    a.text(118, 40, "cable, alternating current:\nnothing left after about 110 km", color=WARM, weight="semibold"); a.set_ylim(0, 112); a.set_xlim(0, 400); a.set_xlabel("Length, km"); a.set_ylabel("Capacity left for useful power, %"); s.grid(a); s.save(f, "cable_reach.webp")

def clock():
    R = [("Protection relays open breakers", .02, .15, WARM, 0), ("Inertia of the machines", .001, 8, BLUE, 0), ("Batteries and fast inverters", .05, 1800, TEAL, 0), ("Frequency containment reserve (FCR)", 1, 900, TEAL, 0), ("Automatic load shedding", .1, 1, WARM, 0),
         ("Automatic restoration reserve (aFRR)", 30, 900, TEAL, 0), ("Control room: manual reserve, redispatch", 300, 86400, VIOLET, 1), ("Market schedules, quarter-hour to day ahead", 900, 172800, GOLD, 1), ("Restart after a blackout", 3600, 6e5, WARM, 1), ("New lines and power plants", 1.6e8, 6e8, INK2, 1)]
    f, a = plt.subplots(figsize=(10, 4.1))
    for i, (n, x0, x1, c, _) in enumerate(R):
        y = len(R) - i; a.barh(y, x1 - x0, left=x0, height=.58, color=c, alpha=.85); right = x1 < 3e6; a.text(x1 * 1.35 if right else x0 / 1.35, y, n, va="center", ha="left" if right else "right", fontsize=10.5, zorder=5, bbox=dict(facecolor="white", edgecolor="none", pad=1.2))
    a.axvline(240, color=INK, lw=1, ls=(0, (4, 4))); a.text(200, .15, "automatic", ha="right", color=INK2, weight="semibold"); a.text(290, .15, "people decide", color=INK2, weight="semibold")
    a.set_xscale("log"); a.set_xlim(.001, 1e9); a.set_ylim(-.3, len(R) + .7); a.set_yticks([]); a.spines["left"].set_visible(False)
    T = [(.001, "1 ms"), (.02, "one cycle"), (1, "1 s"), (60, "1 min"), (3600, "1 h"), (86400, "1 day"), (31.5e6, "1 year"), (6.3e8, "20 years")]; a.set_xticks([t for t, _ in T], [n for _, n in T]); a.minorticks_off(); a.grid(axis="x", color="#e6eaf1", lw=.8); a.set_axisbelow(True); s.save(f, "clock.webp")

def restore():
    """MW supplied against hours; denominators: demand interrupted at the collapse, 25,638 MW (Spain) and 5,900 MW (Portugal), ENTSO-E final report p. 448"""
    ES = [(0, 0), (2.95, 1952), (4.35, 3303), (5.27, 5565), (5.72, 6809), (6.17, 7470), (6.75, 8612), (6.98, 8827), (7.42, 9566), (10, 14760)]; PT = [(0, 0), (5.98, 120), (6.05, 120), (7.47, 376), (7.82, 457), (8.4, 715), (9.03, 1244), (11.82, 4237)]
    f, a = plt.subplots(figsize=(9.2, 4.2))
    for D, tot, c, n, dx in ((ES, 25638, WARM, "Spain", (6.2, 35)), (PT, 5900, BLUE, "Portugal", (8.0, 5))):
        x, y = np.array(D).T; a.plot(x, y / tot * 100, "-o", color=c, lw=2.4, ms=5); a.text(*{"Spain": (5.2, 38), "Portugal": (9.35, 17)}[n], n, color=c, weight="bold", fontsize=13)
    a.plot([10, 18.45], [57.6, 99.95], color=WARM, lw=1.4, ls=(0, (4, 4))); a.plot(18.45, 99.95, "o", color=WARM, ms=6); a.text(18.6, 78, "Spain, 07:00 next morning:\n99.95 % of demand\n(operator)", ha="right", va="top", color=INK2, fontsize=9.5)
    for t, y, n in ((.17, 90, "10 min: first\nFrench line live"), (2.95, 72, "3 h: eight islands\nrunning in Spain"), (6.98, 88, "7 h: north and south\nof Spain joined")): a.axvline(t, color=RULE, lw=1); a.text(t + .12, y, n, fontsize=9.5, color=INK2, va="bottom")
    a.set_xlim(0, 19); a.set_ylim(0, 104); a.set_xticks(range(0, 19, 3)); a.set_xlabel("Hours after the collapse at 12:33"); a.set_ylabel("Demand supplied, % of the demand lost"); s.grid(a); s.save(f, "restore_iberia.webp")
def saidi():
    R = [("Germany, 2025", 10.5, 0), ("Japan, 2024/25", 24, 0), ("Great Britain, 2024/25", 35.0, 0), ("France, 2025", 61.86, 0), ("United States, 2025", 125.3, 143.9), ("Australia (east), 2023/24", 294.5, 0)]
    f, a = plt.subplots(figsize=(8.6, 3.1))
    for i, (n, v, x) in enumerate(R[::-1]):
        a.barh(i, v, color=BLUE, height=.62); a.barh(i, x, left=v, color=BLUE, alpha=.3, height=.62); a.text(v + x + 4, i, (f"{v:.1f}" if v < 20 else f"{v:.0f}") + (f" · {v + x:.0f} with major storms" if x else "") + (" incl. storms" if "Aus" in n else ""), va="center", weight="semibold", fontsize=10.5)
    a.set_yticks(range(len(R)), [r[0] for r in R[::-1]], fontsize=10.5, color=INK); a.set_xlim(0, 380); a.set_xlabel("Minutes without power per customer and year"); a.tick_params(left=False); s.grid(a, "x"); s.save(f, "saidi.webp")
def incidents():
    """load lost (MW) and hours until largely restored; sources: investigation reports in notes/30, 40, 50"""
    R = [("Ukraine 2015", 135, 6, 1, (8, 0, "left")), ("Kyiv 2016", 200, 1.2, 1, (8, 0, "left")), ("Great Britain 2019", 931, .73, 0, (8, 0, "left")), ("North Macedonia 2025", 485, 2.8, 0, (8, 0, "left")), ("Western Balkans 2024", 3500, 3.6, 0, (-8, 0, "right")), ("Czech Republic 2025", 2300, 5.6, 0, (8, 0, "left")),
         ("South Australia 2016", 1826, 7.7, 0, (8, -4, "left")), ("Europe split 2006", 17000, .63, 0, (8, 0, "left")), ("Turkey 2015", 32950, 8.9, 0, (-8, 0, "right")), ("India 2012", 48000, 8.5, 0, (-8, 6, "right")), ("Chile 2025", 11000, 17, 0, (8, 0, "left")), ("Spain and Portugal 2025", 31500, 15.5, 0, (8, 4, "left")), ("Italy 2003", 24000, 18.2, 0, (8, -5, "left")), ("North America 2003", 61800, 30, 0, (0, 14, "center")), ("Texas 2021", 20000, 70, 0, (0, -14, "center"))]
    f, a = plt.subplots(figsize=(10, 5.2))
    for n, mw, h, c, (dx, dy, ha) in R: a.plot(h, mw, "o", ms=10 if c else 8, color=WARM if c else BLUE); a.annotate(n, (h, mw), (dx, dy), textcoords="offset points", ha=ha, va="center", fontsize=10.5, color=WARM if c else INK, weight="semibold" if c else "normal")
    a.set_xscale("log"); a.set_yscale("log"); a.set_xlim(.45, 130); a.set_ylim(80, 110000); a.set_xticks([.5, 1, 3, 6, 12, 24, 72], ["30 min", "1 h", "3 h", "6 h", "12 h", "1 day", "3 days"]); a.set_yticks([100, 1000, 10000, 100000], ["100 MW", "1 GW", "10 GW", "100 GW"]); a.minorticks_off()
    a.set_xlabel("Time until supply was largely restored"); a.set_ylabel("Load lost"); s.grid(a, "both"); s.save(f, "incidents.webp")
def fleet():
    R = [("Reserve of continental Europe for a sudden loss", 3, TEAL), ("Load shed in November 2006", 17, INK2), ("Seven makers: each more than this, if 70 % reachable", 10, WARM), ("Sungrow inverters delivered to Europe, 2015 to 2023", 54, WARM), ("Huawei inverters delivered to Europe, 2015 to 2023", 114, WARM)]
    f, a = plt.subplots(figsize=(9, 2.9))
    for i, (n, v, c) in enumerate(R[::-1]): a.barh(i, v, color=c, height=.6); a.text(v + 1.5, i, f"{v} GW", va="center", weight="semibold", fontsize=10.5)
    a.set_yticks(range(len(R)), [r[0] for r in R[::-1]], fontsize=10.5, color=INK); a.tick_params(left=False); a.set_xlim(0, 130); a.set_xlabel("GW"); s.grid(a, "x"); s.save(f, "fleet.webp")
if __name__ == "__main__":
    for n in sys.argv[1:] or ["cable", "clock", "restore", "saidi", "incidents", "fleet"]: globals()[n]()
