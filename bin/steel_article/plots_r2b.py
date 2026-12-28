# second half of plots_r2.py (executed by it): the plant and the numbers around it
def times():
    """o:posco eubf; p:book (6.3 s, 5.68 h) kc (25 h) tpc; q:k (14 s) rot (10.3 s) cip (33.7 min) energy (41 min) reheat2 (180 min) seq2 (512 h) cip (3,000 heats) fmp22 (3-7 d, 10 min); m: eaf"""
    m, h, d, y = 60, 3600, 86400, 86400 * 365.25
    R = [("Gas through a blast furnace", 6.3, "6 s"), ("Strip across the cooling table", 10.3, "10 s"), ("Steel in the mould of a thin-slab caster", 14, "14 s"), ("Glowing coke out of its oven", 50, "under 1 min"), ("Annealing, in a continuous line", 10 * m, "10 min"), ("Steel in the buffer above the caster", 14.1 * m, "14 min"), ("One converter heat", 33.7 * m, "34 min"), ("One electric furnace heat", 41 * m, "41 min"), ("Slab in the reheating furnace", 3 * h, "3 h"), ("Ore through a blast furnace", 5.68 * h, "5.7 h"), ("Coal in the coke oven", 25 * h, "25 h"), ("Annealing, as a stack of coils", 5 * d, "3 to 7 days"), ("Longest casting run found (Ipatinga, Brazil)", 512.2 * h, "21 days"), ("Lining of a converter, 3,000 heats", 3000 * 33.7 * m, "10 weeks"), ("Campaign of a blast furnace", 20 * y, "15 to 25 years")]
    f, a = an.figure(10.4, 5.9); a.set_xscale("log"); a.set_xlim(1, 2.2e10); an.pins(a, R, 1); an.ruler(a, [1, m, h, d, 30.4 * d, 10 * y], ["1 second", "1 minute", "1 hour", "1 day", "1 month", "10 years"]); save(f, "times")

def passes():
    """q:hp295 mill_pass_schedule.csv"""
    R = D("mill_pass_schedule"); x = range(len(R)); f, A = an.figure(12, 3.3, 1, 4); Q = [("exit_thickness_mm", "Thickness after the stand, mm", "mid", "{:.1f}", 28), ("speed_m_s", "Speed of the rolls, m/s", "plain", "{:.1f}", 9.2), ("force_MN", "Rolling force, MN", "slate", "{:.0f}", 27), ("temp_C", "Temperature of the strip, °C", None, "{:,.0f}", 1090)]
    for a, (k, t, c, fm, top) in zip(A, Q):
        v = [float(r[k]) for r in R]; lo = 800 if k == "temp_C" else 0; a.set_xlim(-.55, len(R) - .3); a.set_ylim(lo, top); a.set_yticks([]); an.columns(a, x, v, c or v, width=.68, depth=4.5, base=lo, fmt=fm, size=8.8); a.set_xticks(x, [r["stand"] for r in R], fontsize=8.6); an.unit(a, t, dy=2)
    A[3].set_xlabel("bars start at 800 °C", fontsize=8.6); f.tight_layout(w_pad=1.4); save(f, "passes")

def clocks():
    """q:cip heat_timetable_bof.csv; q:cycle2 heat_timetable_eaf.csv; the shades of the bath are schematic: iron comes in at about 1,350 °C and leaves as steel at about 1,650 °C"""
    f, a = an.figure(11, 3.6); B = [(5.2, "charge", "plain"), (20, "blow oxygen", (1350, 1650)), (20.8, "", "navy"), (22.6, "", 1650), (22.9, "", "navy"), (24.9, "", "vert"), (30.9, "tap", 1620), (33.6, "", "white")]; E = [(40, "two scrap baskets go in,\nthe vessel waits for the electrode", "white"), (50, "melt", (500, 1450)), (77, "melt and refine", (1450, 1630)), (87, "pause\nand tap", 1600)]
    a.set_xlim(0, 91); an.rows(a, ["Oxygen converter\n(vessel no. 60, 2009)", "Electric arc furnace\n(SSAB, direct current)"]); a.set_ylim(-.5, 1.95); an.ruler(a, range(0, 91, 10), text="Minutes from the start of charging")
    for y, R in ((1, B), (0, E)):
        x = 0; an.Block(a, 0, y - .25, R[-1][0], y + .25, parts=[(hi, k) for hi, _, k in R], depth=9)
        for hi, t, k in R: an.name(a, (x + hi) / 2, y, t, ha="center", size=9.2, linespacing=1.15) if t else None; x = hi
    for t, xy, at, h in (("two samples with a little more\noxygen between, then stirring", (21.7, 1.29), (19.6, 1.68), "center"), ("wash the lining\nwith slag, empty", (32.4, 1.29), (35.4, 1.68), "left")): a.annotate(t, xy, at, ha=h, va="center", fontsize=9.2, color=an.TEXT, zorder=8, linespacing=1.15, arrowprops=dict(arrowstyle="-", color=an.EDGE, lw=.8))
    save(f, "clocks")

def concast():
    """q: concast_share.csv (y1980 ... w2026)"""
    f, a = an.figure(8.8, 4); R = D("concast_share"); reg = {r["region"] for r in R}; g = lambda *n: sorted((int(r["year"]), float(r["percent"])) for r in R if r["region"] in n)
    W = g(*[q for q in reg if "World" in q or "world" in q]); Lc = g(*[q for q in reg if "isted" in q]); DE = g(*[q for q in reg if "West Germany" in q or q in ("Germany", "F.R. Germany")]); E = g(*[q for q in reg if "East" in q])
    a.set_ylim(0, 104); a.set_xlim(1971, 2026); an.slab(a); an.line(a, *zip(*Lc), "navy", ls=(0, (4, 2.6))); an.line(a, *zip(*E), "pale"); an.line(a, *zip(*DE), "slate"); an.line(a, *zip(*W), "navy")
    an.name(a, 1997.5, 65, "World (dashed: countries\nreporting before 1990)"); an.name(a, 1983.2, 83, "West Germany,\nthen Germany", color=an.TEXT, ha="right"); an.name(a, 1990, 38, "East Germany", color=an.TEXT); an.unit(a, "% of crude steel"); save(f, "concast")

def eafheat():
    """q:teri eaf_energy_balance.csv"""
    f, a = an.figure(11, 3.1); R = D("eaf_energy_balance"); C = {"electricity": "navy", "oxidation of charge": "mid", "fuel combustion": "diag", "slag formation": "slate", "electrode oxidation": "dark", "other": "white", "liquid metal": 1620, "exhaust gas": "mid", "slag": "plain", "transformer": "dark", "cooling water": "diag", "roof": "dark"}
    N = {"electricity": "electricity", "oxidation of charge": "iron, carbon and\nothers burning", "fuel combustion": "gas\nburners", "liquid metal": "liquid steel", "exhaust gas": "exhaust\ngas", "slag": "slag", "cooling water": "cooling\nwater", "other": "other"}; an.rows(a, ["Heat in", "Heat out"], size=11); a.set_xlim(0, 706); a.set_ylim(-.45, 1.5)
    for y, k in ((1, "in"), (0, "out")):
        x, P = 0, []
        for r in R:
            if r["side"] != k: continue
            v = float(r["kWh_per_t"]); n = N.get(r["item"]); P.append((x + v, C[r["item"]])); w = v > 60
            if v > 30 and n: q = n.count("\n") * 5.5; c = "white" if C[r["item"]] in ("navy", "dark", "slate") else an.INK; an.name(a, x + v / 2, y, n, dy=5.5, ha="center", size=9.2 if w else 7.9, color=c, halo=C[r["item"]] == "diag", linespacing=1.1); an.num(a, x + v / 2, y, f"{v:.0f}", dy=-8 - q, ha="center", size=9.4 if w else 8.4, color=c, halo=C[r["item"]] == "diag")
            x += v
        an.Block(a, 0, y - .32, x, y + .32, parts=P, depth=9)
    an.unit(a, "kWh per tonne", dy=0); save(f, "eafheat")

def things():
    """d: steel_in_things.csv (clip can fridge2 bike auto facts23 maersk gg burjh rail pipe)"""
    R = [("Paper clip", .0013, "1.3 g"), ("Food can", .05, "50 g"), ("Bicycle", 6.49, "6.5 kg"), ("Refrigerator", 32, "32 kg"), ("Car", 850, "800 to 900 kg"), ("One kilometre of railway, rails only", 120420, "120 t"), ("Wind turbine, 4 MW", 450000, "300 to 600 t"), ("One kilometre of undersea gas pipe", 907680, "908 t"), ("Burj Khalifa, reinforcement", 39e6, "39,000 t"), ("Large container ship", 60e6, "60,000 t"), ("Golden Gate Bridge, without cables", 75.293e6, "75,000 t")]
    f, a = an.figure(9.8, 4.6); a.set_xscale("log"); a.set_xlim(3e-4, 9e9); an.pins(a, R, 3e-4); an.ruler(a, [1e-3, 1, 1e3, 1e6, 1e8], ["1 g", "1 kg", "1 t", "1,000 t", "100,000 t"]); save(f, "things")

def usegdp():
    """d: use_vs_gdp.csv (ws26 wb srot asean smm pop)"""
    f, a = an.figure(9.8, 5.2); O = {"South Korea": (9, 0, "left"), "China": (9, 0, "left"), "Czechia": (9, 0, "left"), "Türkiye": (9, 0, "left"), "Germany": (8, 11, "left"), "Japan": (-9, 2, "right"), "Italy": (0, 13, "center"), "India": (9, 0, "left"), "United States": (0, 13, "center"), "France": (-9, 0, "right"), "United Kingdom": (6, -12, "center"), "Viet Nam": (0, 12, "center"), "Iran": (-9, 0, "right"), "Venezuela": (9, 0, "left"), "Egypt": (-9, 0, "right"), "Brazil": (9, 0, "left"), "South Africa": (0, -14, "center"), "Poland": (-9, 0, "right"), "Russia": (9, 0, "left"), "Mexico": (9, 0, "left"), "Netherlands": (0, -14, "center"), "Ukraine": (0, 11, "center"), "Argentina": (9, 0, "left"), "Spain": (-9, -4, "right"), "Canada": (-9, 0, "right"), "Thailand": (8, 7, "left")}
    a.set_xscale("log"); a.set_xticks([3000, 10000, 30000, 90000], ["3,000", "10,000", "30,000", "90,000"]); a.minorticks_off(); a.set_xlim(2200, 125000); a.set_ylim(0, 900); an.slab(a)
    for r in D("use_vs_gdp"):
        x, y, n = float(r["GDP_current_USD_per_person"]), float(r["apparent_finished_kg_per_person"]), r["country"]; k = "slate" if n in ("South Korea", "China", "Türkiye", "Czechia", "Viet Nam", "Iran") else "navy" if n == "Germany" else "white"; an.dot(a, x, y, k, 9 if n == "Germany" else 7.6, zorder=6 if n == "Germany" else 5)
        if n in O: dx, dy, h = O[n]; an.name(a, x, y, n, dx, dy, ha=h, size=9.6, color=an.TEXT if k == "white" else an.INK, weight="bold" if k == "navy" else "semibold" if k == "slate" else 400)
    a.set_xlabel("Economic output per person in 2025, US dollars (logarithmic)", labelpad=7); an.unit(a, "Finished steel used per person, kg"); save(f, "usegdp")

def life():
    """d:mfa lifetimes.csv (mean and standard deviation of the EU model)"""
    R = [("Food packaging", 2, 1), ("Metal goods", 13, 4), ("Electrical equipment", 14, 3), ("Cars and trucks", 15, 4), ("Domestic appliances", 18, 4), ("Machinery", 25, 10), ("Ships and other transport", 30, 13), ("Buildings and infrastructure", 50, 23)]; f, a = an.figure(9.2, 3.8); a.set_xlim(0, 86); an.ranges(a, [(n, m - d, m + d) for n, m, d in R], height=.42)
    for i, (n, m, d) in enumerate(R[::-1]): an.dot(a, m, i, "navy", 8, zorder=6); w = an.num(a, m + d, i, m, dx=13, dy=1); a.annotate("years", (1, 0), (4, .4), xycoords=w, textcoords="offset points", va="bottom", fontsize=9.4, color=an.TEXT)
    an.ruler(a, range(0, 81, 20), text="Years in use: mean, and the band of one standard deviation"); save(f, "life")

def jobs():
    """d: steel_jobs.csv WV industry (gas2)"""
    v = sorted((int(r["year"]), int(r["persons"])) for r in D("steel_jobs") if r["geography"] == "DE" and r["series"] == "WV industry" and r["persons"]); f, a = an.figure(8.8, 3.8); x, y = zip(*v); y = [q / 1000 for q in y]; m = dict(zip(x, y)); a.set_ylim(0, 470); a.set_xlim(min(x), max(x)); an.slab(a); a.fill_between(x, y, color=an.T2, lw=0, zorder=1); an.line(a, x, y); an.dot(a, [q for q in x if q < 1976], [m[q] for q in x if q < 1976], "navy", 6)
    for u, dx, dy, h in ((1960, 6, 13, "left"), (1980, 8, 11, "left"), (2000, 3, 15, "center"), (max(x), -4, 14, "right")): an.num(a, u, m[u], f"{m[u]:.0f}", dx, dy, ha=h); an.dot(a, u, m[u], "navy", 7)
    a.axvline(1991, color="#66728a", lw=1, ls=(0, (4.5, 2.8)), zorder=5); a.text(1991.7, 400, "from 1991 with\nthe eastern states", color=an.TEXT, fontsize=9.4, va="top"); an.unit(a, "Employees, thousands"); save(f, "jobs")

def companies():
    """d:ws26 top_companies.csv"""
    CN = {"China Baowu Group", "Ansteel Group", "HBIS Group", "Shagang Group", "Jianlong Group", "Delong Steel", "Shougang Group", "Jingye Group", "Hunan Steel Group", "Liuzhou Steel", "Shandong Steel Group"}; WH = {"ArcelorMittal": "Luxembourg", "Nippon Steel Corporation": "Japan", "JFE Steel Corporation": "Japan", "POSCO Holdings": "South Korea", "Hyundai Steel": "South Korea", "Tata Steel Group": "India", "JSW Steel Limited": "India", "SAIL": "India", "Nucor Corporation": "United States"}
    R = D("top_companies"); f, a = an.figure(9.4, 6.4); sh = lambda n: n.replace(" Corporation", "").replace(" Limited", "").replace(" Group", "").replace(" Holdings", ""); an.hbars(a, [(sh(r["company"]), float(r["crude_steel_Mt"]), "slate" if r["company"] in CN else "plain", WH.get(r["company"])) for r in R], fmt="{:.0f}", unit_text="Crude steel in 2025, million tonnes", xmax=140, height=.6, depth=6.5)
    for y, k, t in ((4.4, "slate", "China"), (3.1, "plain", "all others")): an.Block(a, 92, y - .3, 98, y + .3, k, 6.5); an.name(a, 98, y, t, dx=13, dy=1, size=12)
    save(f, "companies"); print("China in top 20:", len(CN), sum(float(r["crude_steel_Mt"]) for r in R if r["company"] in CN))

def energy():
    """d: energy_intensity.csv (gas2 wv26 y1980 sall sust)"""
    R = [r for r in D("energy_intensity") if r["GJ_per_t_crude_steel"]]; g = lambda geo, ser: sorted((int(r["year"]), float(r["GJ_per_t_crude_steel"])) for r in R if r["geography"] == geo and r["series"] == ser); f, a = an.figure(9, 4.1); a.set_ylim(0, 33); a.set_xlim(1959, 2026); an.slab(a)
    for geo, ser, k in (("US", "IISI", "pale"), ("JP", "IISI", "dash"), ("DE", "WV", "slate"), ("World", "worldsteel", "navy")): an.line(a, *zip(*g(geo, ser)), k)
    for x, y, t, c in ((1978.6, 26.4, "United States", an.TEXT), (1960.5, 18.2, "Japan", an.TEXT), (1989, 22.4, "Germany", an.TEXT), (2008, 22.6, "World average", an.INK)): an.name(a, x, y, t, color=c)
    an.unit(a, "GJ per tonne of crude steel"); save(f, "energy")

def sizes():
    """p:kc (oven 20.8 x 8.43 m) st (stove 45 x 8 m); o:posco (tower 110 m); q:bof (converter 11 x 11 m) tare (ladle 4.9 x 5.6 m) eafb (6.8 m shell) mm (9 m radius, 29.8 m) reheat2 (35 x 5 m); h:lpe (3 m); all to one scale, positions in metres"""
    f, a = an.figure(13.4, 5.6); a.set_xlim(-2, 356); a.set_ylim(-1, 116); a.set_aspect("equal"); P = an.EDGE; HOT = an.heat(1450); E = dict(edgecolor=an.EDGE, lw=.8, joinstyle="round"); PL = lambda q, c, z=3, **k: a.add_patch(Polygon(q, **{**E, "facecolor": c, "zorder": z, **k})); BX = lambda x, y, w, h, k, **q: an.Block(a, x, y, x + w, y + h, k, depth=q.pop("depth", 5), **q)
    def L(x, y, t, sub, ha="center"): a.text(x, y, t, ha=ha, va="bottom", weight="semibold", fontsize=10.6, color=an.INK, zorder=8); a.text(x, y - .9, sub, ha=ha, va="top", fontsize=9.2, color=an.TEXT, linespacing=1.2, zorder=1.2, bbox=dict(facecolor="white", edgecolor="none", pad=.8))
    def man(x): a.add_patch(Rectangle((x - .35, 0), .7, 1.4, color=an.NAVY, zorder=5)); a.add_patch(Circle((x, 1.62), .34, color=an.NAVY, zorder=5))
    def pipe(x, y, w=3.4, z=2): a.plot(x, y, color=an.EDGE, lw=w + 1.2, zorder=z, solid_capstyle="butt"); a.plot(x, y, color=an.T2, lw=w, zorder=z + .01, solid_capstyle="butt")
    lead = lambda x, y0, y1: a.plot([x, x], [y0, y1], color=an.RULE, lw=.8, zorder=1)
    PL([(6, 0), (8, 0), (7.7, 3), (6.3, 3)], an.MID); man(10); L(1, 39, "Lapphyttan", "about 3 m high\n12th century", "left"); lead(7, 3.6, 24.5)
    BX(40, 0, 20.8, 8.43, "plain"); [a.plot([40 + 1.3 * i] * 2, [.6, 7.8], color=an.PALE, lw=.7, zorder=4) for i in range(1, 16)]; man(66); L(50.4, 22.4, "One coke oven", "20.8 m long, 8.4 m high,\nonly 59 cm wide")
    X = 142; pipe([X - 62, X - 6], [3, 74], 2.6, 1)
    for i in range(3): x = 82 + 11 * i; PL([(x, 0), (x, 41), (x + 1, 43.4), (x + 4, 45), (x + 7, 43.4), (x + 8, 41), (x + 8, 0)], an.T2, 2.5); a.add_patch(Rectangle((x + 5.8, .2), 2, 40.6, color=an.T0, lw=0, zorder=2.6))
    man(78); L(84, 53.4, "Hot stoves", "45 m high, 8 m wide")
    [a.plot([X + q] * 2, [0, 78], color=an.PALE, lw=1.6, zorder=1.5) for q in (-13, 13)]; [a.plot([X - 13, X + 13], [q, q], color=an.PALE, lw=1, zorder=1.5) for q in range(12, 79, 11)]
    PL([(X - 8, 6), (X - 8, 12), (X - 9.3, 17), (X - 9.3, 20), (X - 6.4, 40), (X - 6.4, 43), (X + 6.4, 43), (X + 6.4, 40), (X + 9.3, 20), (X + 9.3, 17), (X + 8, 12), (X + 8, 6)], an.SLATE, edgecolor=an.NAVY); BX(X - 9, 0, 18, 6, "plain", depth=4); a.add_patch(Rectangle((X - 7.6, 6.3), 15.2, 3.6, facecolor=HOT[0], edgecolor=HOT[1], lw=.8, zorder=4))
    pipe([X - 5, X - 5, X, X], [43, 86, 101, 110], 2.8); pipe([X + 5, X + 5, X], [43, 86, 101], 2.8); pipe([X + 5, X + 32, X + 32], [92, 60, 34], 3.6); PL([(X + 27, 30), (X + 27, 14), (X + 32, 5), (X + 37, 14), (X + 37, 30), (X + 32, 35)], an.T2, 2.5); man(X + 19)
    L(X + 10, 104, "Blast furnace", "the tower about 110 m, the vessel is the dark part", "left"); a.text(X + 40, 46, "dust catcher", fontsize=9.2, color=an.TEXT)
    X = 200; PL([(X - 5.5, 3), (X - 5.5, 8.5), (X - 2.6, 12.2), (X + 2.6, 12.2), (X + 5.5, 8.5), (X + 5.5, 3), (X + 3.4, 1.2), (X - 3.4, 1.2)], an.MID); man(X + 9); L(X, 19.8, "Converter", "11 m high and wide")
    X = 222; PL([(X - 2.2, 0), (X + 2.2, 0), (X + 2.45, 5.6), (X - 2.45, 5.6)], HOT[0], edgecolor=HOT[1]); man(X + 5.5); lead(X, 6.4, 24.5); L(X, 39, "Ladle", "5.6 m high,\n320 t of steel")
    X = 246; BX(X - 3.4, 1, 6.8, 4, "mid", depth=4); [a.plot([X + q] * 2, [4.6, 12], color=an.INK, lw=2, zorder=5) for q in (-1.6, 0, 1.6)]; man(X + 8.4); L(X, 19.8, "Arc furnace", "shell 6.8 m wide")
    X = 272; th = np.linspace(0, np.pi / 2, 40); cx, cy = np.r_[X + 9 - 9 * np.cos(th), X + 27], np.r_[11.3 - 9 * np.sin(th), 2.3]; a.plot(cx, cy, color=an.heat(1050)[1], lw=5, zorder=3, solid_capstyle="butt"); a.plot(cx, cy, color=an.heat(1050)[0], lw=3.8, zorder=3.1, solid_capstyle="butt"); BX(X - 2.2, 12, 4.4, 1.7, "slate", depth=3); man(X + 32); L(X + 13, 36, "Slab caster", "radius 9 m, up to\n30 m until solid"); lead(X + 13, 4.6, 21.5)
    X = 312; BX(X, 0, 35, 5, "plain"); a.plot([X + 1, X + 34], [2, 2], color=an.heat(1200)[0], lw=3, zorder=5, solid_capstyle="butt"); man(X + 41.5); L(X + 17.5, 14.4, "Reheating furnace", "35 m long, 5 m high inside")
    a.axhline(0, color=an.INK, lw=1.2, zorder=6); a.set_yticks([0, 25, 50, 75, 100], ["0", "25 m", "50 m", "75 m", "100 m"]); a.set_xticks([]); a.tick_params(length=0); [q.set_visible(False) for q in a.spines.values()]; a.grid(axis="y", color=an.GRID, lw=.8); an.mono_ticks(a); save(f, "sizes")

ALL += "times passes clocks concast eafheat things usegdp life jobs companies energy sizes".split()
