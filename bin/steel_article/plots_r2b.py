# second half of plots_r2.py (executed by it): the plant and the numbers around it
def times():
    """o:posco eubf; p:book (6.3 s, 5.68 h) kc (25 h) tpc; q:k (14 s) rot (10.3 s) cip (33.7 min) energy (41 min) reheat2 (180 min) seq2 (512 h) cip (3,000 heats) fmp22 (3-7 d, 10 min); m: eaf"""
    m, h, d, y = 60, 3600, 86400, 86400 * 365.25
    R = [("Gas through a blast furnace", 6.3, "6 s", WARM), ("Strip across the cooling table", 10.3, "10 s", BLUE), ("Steel in the mould of a thin-slab caster", 14, "14 s", TEAL), ("Glowing coke out of its oven", 50, "under 1 min", INK2), ("Annealing, in a continuous line", 10 * m, "10 min", BLUE), ("Steel in the buffer above the caster", 14.1 * m, "14 min", TEAL), ("One converter heat", 33.7 * m, "34 min", WARM), ("One electric furnace heat", 41 * m, "41 min", WARM), ("Slab in the reheating furnace", 3 * h, "3 h", BLUE), ("Ore through a blast furnace", 5.68 * h, "5.7 h", WARM), ("Coal in the coke oven", 25 * h, "25 h", INK2), ("Annealing, as a stack of coils", 5 * d, "3 to 7 days", BLUE), ("Longest casting run found (Ipatinga, Brazil)", 512.2 * h, "21 days", TEAL), ("Lining of a converter, 3,000 heats", 3000 * 33.7 * m, "10 weeks", WARM), ("Campaign of a blast furnace", 20 * y, "15 to 25 years", WARM)]
    f, a = plt.subplots(figsize=(10.4, 5.9)); n = len(R)
    for i, (t, v, l, c) in enumerate(R): yy = n - 1 - i; a.plot([1, v], [yy, yy], color=c, lw=2.2, alpha=.35, solid_capstyle="butt"); a.plot(v, yy, "o", color=c, ms=9); a.text(v * 1.5, yy, l, va="center", weight="bold", fontsize=10, color=INK)
    a.set_yticks(range(n), [r[0] for r in R[::-1]], fontsize=10.2, color=INK); a.tick_params(left=False); a.set_xscale("log"); a.set_xlim(1, 2.2e10); a.set_xticks([1, m, h, d, 30.4 * d, y, 10 * y], ["1 second", "1 minute", "1 hour", "1 day", "1 month", "1 year", "10 years"]); a.minorticks_off(); s.grid(a, "x"); save(f, "times")

def passes():
    """q:hp295 mill_pass_schedule.csv"""
    R = D("mill_pass_schedule"); x = [r["stand"] for r in R]; f, A = plt.subplots(1, 4, figsize=(12, 3.2)); Q = [("exit_thickness_mm", "Thickness after the stand, mm", INK2, "{:.1f}", 28), ("speed_m_s", "Speed of the rolls, m/s", BLUE, "{:.1f}", 9.2), ("force_MN", "Rolling force, MN", WARM, "{:.0f}", 27), ("temp_C", "Temperature of the strip, °C", HOT, "{:.0f}", 1090)]
    for a, (k, t, c, fm, top) in zip(A, Q):
        v = [float(r[k]) for r in R]; lo = 800 if k == "temp_C" else 0; a.bar(x, [q - lo for q in v], bottom=lo, color=c, width=.74); a.set_ylim(lo, top); a.set_title(t, fontsize=10.2); a.set_yticks([]); a.tick_params(bottom=False, labelsize=9); bare(a, "left")
        for i, q in enumerate(v): a.text(i, q + (top - lo) * .015, fm.format(q), ha="center", fontsize=8.8, weight="semibold")
    A[3].set_xlabel("bars start at 800 °C", fontsize=8.2, color=MUTED); f.tight_layout(w_pad=1.2); save(f, "passes")

def clocks():
    """q:cip heat_timetable_bof.csv; q:cycle2 heat_timetable_eaf.csv"""
    f, a = plt.subplots(figsize=(11, 3.3)); B = [(0, 5.2, "charge", INK2), (5.2, 20, "blow oxygen", WARM), (20, 20.8, "", GOLD), (20.8, 22.6, "", WARM), (22.6, 22.9, "", GOLD), (22.9, 24.9, "", TEAL), (24.9, 30.9, "tap", BLUE), (30.9, 33.6, "empty,\nreline", MUTED)]; E = [(0, 40, "two scrap baskets go in,\nthe vessel waits for the electrode", MUTED), (40, 50, "melt", VIOLET), (50, 77, "melt and refine", VIOLET), (77, 87, "pause\nand tap", BLUE)]
    for y, R in ((1, B), (0, E)):
        for lo, hi, t, c in R: a.barh(y, hi - lo, left=lo, height=.52, color=c, edgecolor="white", lw=1); a.text((lo + hi) / 2, y, t.replace("empty,\nreline", ""), ha="center", va="center", color="white", weight="bold", fontsize=8.8, linespacing=1.1) if t else None
    a.annotate("two samples with a little more\noxygen between, then stirring", (21.6, 1.27), (20.5, 1.52), ha="center", fontsize=8.8, color=INK2, arrowprops=dict(arrowstyle="-", color=INK2, lw=.8)); a.annotate("wash the lining\nwith slag, empty", (32.2, 1.27), (36, 1.52), ha="left", fontsize=8.8, color=INK2, arrowprops=dict(arrowstyle="-", color=INK2, lw=.8))
    a.set_yticks([0, 1], ["Electric arc furnace\n(SSAB, direct current)", "Oxygen converter\n(vessel no. 60, 2009)"], fontsize=10.2, color=INK); a.tick_params(left=False); a.set_xlim(0, 90); a.set_ylim(-.45, 1.95); a.set_xlabel("Minutes from the start of charging"); bare(a, "left"); s.grid(a, "x"); save(f, "clocks")

def concast():
    """q: concast_share.csv (y1980 ... w2026)"""
    f, a = plt.subplots(figsize=(8.8, 3.8)); R = D("concast_share"); reg = {r["region"] for r in R}; g = lambda *n: sorted((int(r["year"]), float(r["percent"])) for r in R if r["region"] in n)
    W = g(*[q for q in reg if "World" in q or "world" in q]); Lc = g(*[q for q in reg if "isted" in q]); DE = g(*[q for q in reg if "West Germany" in q or q in ("Germany", "F.R. Germany")]); E = g(*[q for q in reg if "East" in q])
    a.plot(*zip(*Lc), color=INK2, lw=2.6, ls=(0, (4, 2))); a.plot(*zip(*W), color=INK2, lw=2.6); a.plot(*zip(*DE), color=BLUE, lw=2.6); a.plot(*zip(*E), color=TEAL, lw=2.6); a.set_ylim(0, 104); a.set_xlim(1971, 2026); a.set_ylabel("% of crude steel"); s.grid(a)
    a.text(1997.5, 62, "World (dashed: countries\nreporting before 1990)", color=INK2, weight="bold"); a.text(1983.2, 83, "West Germany,\nthen Germany", color=BLUE, weight="bold", ha="right", va="center"); a.text(1990, 38, "East Germany", color=TEAL, weight="bold"); save(f, "concast"); print(sorted(reg))

def eafheat():
    """q:teri eaf_energy_balance.csv"""
    f, a = plt.subplots(figsize=(11, 2.9)); R = D("eaf_energy_balance"); C = {"electricity": BLUE, "oxidation of charge": WARM, "fuel combustion": GOLD, "slag formation": TEAL, "electrode oxidation": INK2, "other": MUTED, "liquid metal": HOT, "exhaust gas": INK2, "slag": GOLD, "transformer": BLUE, "cooling water": TEAL, "roof": VIOLET}; N = {"electricity": "electricity", "oxidation of charge": "iron, carbon and\nothers burning", "fuel combustion": "gas\nburners", "slag formation": "", "electrode oxidation": "", "liquid metal": "liquid steel", "exhaust gas": "exhaust\ngas", "slag": "slag", "transformer": "", "cooling water": "cooling\nwater", "roof": "", "other": "other"}
    for y, k in ((1, "in"), (0, "out")):
        x = 0
        for r in R:
            if r["side"] != k: continue
            v = float(r["kWh_per_t"]); a.barh(y, v, left=x, height=.56, color=C[r["item"]], edgecolor="white", lw=1.2)
            if v > 30 and N[r["item"]]: a.text(x + v / 2, y, f"{N[r['item']]}\n{v:.0f}", ha="center", va="center", color="white", weight="bold", fontsize=8.9 if v > 60 else 7.6, linespacing=1.12)
            x += v
    a.set_yticks([0, 1], ["Heat out", "Heat in"], color=INK, fontsize=11); a.tick_params(left=False); a.set_xlim(0, 702); a.set_ylim(-.4, 1.4); a.set_xlabel("kWh per tonne"); bare(a, "left"); save(f, "eafheat")

def things():
    """d: steel_in_things.csv (clip can fridge2 bike auto facts23 maersk gg burjh rail pipe)"""
    R = [("Paper clip", .0013, "1.3 g"), ("Food can", .05, "50 g"), ("Bicycle", 6.49, "6.5 kg"), ("Refrigerator", 32, "32 kg"), ("Car", 850, "800 to 900 kg"), ("One kilometre of railway, rails only", 120420, "120 t"), ("Wind turbine, 4 MW", 450000, "300 to 600 t"), ("One kilometre of undersea gas pipe", 907680, "908 t"), ("Burj Khalifa, reinforcement", 39e6, "39,000 t"), ("Large container ship", 60e6, "60,000 t"), ("Golden Gate Bridge, without cables", 75.293e6, "75,000 t")]
    f, a = plt.subplots(figsize=(9.8, 4.5)); n = len(R)
    for i, (t, v, l) in enumerate(R[::-1]): a.plot([3e-4, v], [i, i], color=BLUE, lw=2.2, alpha=.35); a.plot(v, i, "o", color=BLUE, ms=9); a.text(v * 1.9, i, l, va="center", weight="bold", fontsize=10)
    a.set_xscale("log"); a.set_xlim(3e-4, 9e9); a.set_yticks(range(n), [r[0] for r in R[::-1]], color=INK, fontsize=10.4); a.tick_params(left=False); a.set_xticks([1e-3, 1, 1e3, 1e6, 1e8], ["1 g", "1 kg", "1 t", "1,000 t", "100,000 t"]); a.minorticks_off(); s.grid(a, "x"); save(f, "things")

def usegdp():
    """d: use_vs_gdp.csv (ws26 wb srot asean smm pop)"""
    f, a = plt.subplots(figsize=(9.8, 5)); O = {"South Korea": (9, 0, "left"), "China": (9, 0, "left"), "Czechia": (9, 0, "left"), "Türkiye": (9, 0, "left"), "Germany": (7, 12, "left"), "Japan": (-9, 2, "right"), "Italy": (0, 13, "center"), "India": (9, 0, "left"), "United States": (0, 13, "center"), "France": (-9, 0, "right"), "United Kingdom": (6, -12, "center"), "Viet Nam": (0, 10, "center"), "Iran": (-9, 0, "right"), "Venezuela": (9, 0, "left"), "Egypt": (-9, 0, "right"), "Brazil": (9, 0, "left"), "South Africa": (0, -14, "center"), "Poland": (-9, 0, "right"), "Russia": (9, 0, "left"), "Mexico": (9, 0, "left"), "Netherlands": (0, -14, "center"), "Ukraine": (0, 10, "center"), "Argentina": (9, 0, "left"), "Spain": (-9, -4, "right"), "Canada": (-9, 0, "right"), "Thailand": (8, 7, "left")}
    for r in D("use_vs_gdp"):
        x, y, n = float(r["GDP_current_USD_per_person"]), float(r["apparent_finished_kg_per_person"]), r["country"]; c = WARM if n in ("South Korea", "China", "Türkiye", "Czechia", "Viet Nam", "Iran") else BLUE if n == "Germany" else INK2; a.plot(x, y, "o", color=c, ms=8, mec="white", mew=.8)
        if n in O: dx, dy, h = O[n]; a.annotate(n, (x, y), (dx, dy), textcoords="offset points", ha=h, va="center", fontsize=9.6, color=c, weight="bold" if c != INK2 else 400)
    a.set_xscale("log"); a.set_xticks([3000, 10000, 30000, 90000], ["3,000", "10,000", "30,000", "90,000"]); a.minorticks_off(); a.set_xlim(2200, 125000); a.set_ylim(0, 900); a.set_xlabel("Economic output per person in 2025, US dollars (logarithmic)"); a.set_ylabel("Finished steel used per person, kg"); s.grid(a); save(f, "usegdp")

def life():
    """d:mfa lifetimes.csv (mean and standard deviation of the EU model)"""
    R = [("Food packaging", 2, 1), ("Metal goods", 13, 4), ("Electrical equipment", 14, 3), ("Cars and trucks", 15, 4), ("Domestic appliances", 18, 4), ("Machinery", 25, 10), ("Ships and other transport", 30, 13), ("Buildings and infrastructure", 50, 23)]; f, a = plt.subplots(figsize=(9.2, 3.6))
    for i, (n, m, d) in enumerate(R[::-1]): a.barh(i, 2 * d, left=m - d, height=.46, color=TEAL, alpha=.28); a.plot(m, i, "o", color=TEAL, ms=9); a.text(m + d + 1.2, i, f"{m} years", va="center", weight="semibold")
    a.set_yticks(range(len(R)), [r[0] for r in R[::-1]], color=INK, fontsize=10.5); a.tick_params(left=False); a.set_xlim(0, 86); a.set_xlabel("Years in use: mean, and the band of one standard deviation"); s.grid(a, "x"); save(f, "life")

def jobs():
    """d: steel_jobs.csv WV industry (gas2)"""
    v = sorted((int(r["year"]), int(r["persons"])) for r in D("steel_jobs") if r["geography"] == "DE" and r["series"] == "WV industry" and r["persons"]); f, a = plt.subplots(figsize=(8.8, 3.6)); x, y = zip(*v); a.fill_between(x, [q / 1000 for q in y], color=BLUE, alpha=.13, lw=0); a.plot(x, [q / 1000 for q in y], color=BLUE, lw=2.6); a.plot([q for q in x if q < 1976], [q / 1000 for p, q in v if p < 1976], "o", color=BLUE, ms=5)
    m = dict(v); 
    for u, dx, dy, h in ((1960, 6, 9, "left"), (1980, 6, 8, "left"), (2000, 0, 9, "center"), (max(x), -2, 9, "right")): a.annotate(f"{m[u] / 1000:.0f}", (u, m[u] / 1000), (dx, dy), textcoords="offset points", weight="bold", ha=h); a.plot(u, m[u] / 1000, "o", color=BLUE, ms=6)
    a.axvline(1991, color=MUTED, lw=1, ls=":"); a.text(1991.6, 400, "from 1991 with\nthe eastern states", color=MUTED, fontsize=9.2, va="top"); a.set_ylim(0, 470); a.set_xlim(min(x), 2026); a.set_ylabel("Employees, thousands"); s.grid(a); save(f, "jobs"); print(v[0], max(v, key=lambda q: q[1]), v[-1])

def companies():
    """d:ws26 top_companies.csv"""
    CN = {"China Baowu Group", "Ansteel Group", "HBIS Group", "Shagang Group", "Jianlong Group", "Delong Steel", "Shougang Group", "Jingye Group", "Hunan Steel Group", "Liuzhou Steel", "Shandong Steel Group"}; WH = {"ArcelorMittal": "Luxembourg", "Nippon Steel Corporation": "Japan", "JFE Steel Corporation": "Japan", "POSCO Holdings": "South Korea", "Hyundai Steel": "South Korea", "Tata Steel Group": "India", "JSW Steel Limited": "India", "SAIL": "India", "Nucor Corporation": "United States"}
    R = D("top_companies"); f, a = plt.subplots(figsize=(9.4, 5.6))
    for i, r in enumerate(R[::-1]): n, v = r["company"], float(r["crude_steel_Mt"]); a.barh(i, v, color=WARM if n in CN else BLUE, height=.68); a.text(v + 1, i, f"{v:.0f}" + ("" if n in CN else f"  {WH[n]}"), va="center", fontsize=9.6, weight="semibold", color=INK)
    a.set_yticks(range(len(R)), [r["company"].replace(" Corporation", "").replace(" Limited", "").replace(" Group", "").replace(" Holdings", "") for r in R[::-1]], color=INK, fontsize=10); a.tick_params(left=False); a.set_xlim(0, 140); a.set_xlabel("Crude steel in 2025, million tonnes"); a.text(96, 4.2, "China", color=WARM, weight="bold", fontsize=13); a.text(96, 2.8, "all others", color=BLUE, weight="bold", fontsize=13); s.grid(a, "x"); save(f, "companies"); print("China in top 20:", len(CN), sum(float(r["crude_steel_Mt"]) for r in R if r["company"] in CN))

def energy():
    """d: energy_intensity.csv (gas2 wv26 y1980 sall sust)"""
    R = [r for r in D("energy_intensity") if r["GJ_per_t_crude_steel"]]; g = lambda geo, ser: sorted((int(r["year"]), float(r["GJ_per_t_crude_steel"])) for r in R if r["geography"] == geo and r["series"] == ser); f, a = plt.subplots(figsize=(9, 3.9))
    for geo, ser, c in (("US", "IISI", TEAL), ("JP", "IISI", WARM), ("DE", "WV", BLUE), ("World", "worldsteel", INK2)): v = g(geo, ser); a.plot(*zip(*v), color=c, lw=2.6); print(geo, v[0], v[-1])
    a.text(1978.6, 26.2, "United States", color=TEAL, weight="bold", va="center"); a.text(1960.5, 18.2, "Japan", color=WARM, weight="bold", va="center"); a.text(1989, 21.6, "Germany", color=BLUE, weight="bold"); a.text(2008, 21.6, "World average", color=INK2, weight="bold"); a.set_ylim(0, 33); a.set_xlim(1959, 2026); a.set_ylabel("GJ per tonne of crude steel"); s.grid(a); save(f, "energy")

def sizes():
    """p:kc (oven 20.8 x 8.43 m) st (stove 45 x 8 m); o:posco (tower 110 m); q:bof (converter 11 x 11 m) tare (ladle 4.9 x 5.6 m) eafb (6.8 m shell) mm (9 m radius, 29.8 m) reheat2 (35 x 5 m); h:lpe (3 m); all to one scale, positions in metres"""
    f, a = plt.subplots(figsize=(13.4, 5.6)); P = "#7c8ca5"; V = "#cfd6e1"
    def L(x, y, t, sub, ha="center"): a.text(x, y, t, ha=ha, va="bottom", weight="bold", fontsize=10.4, color=INK); a.text(x, y - .9, sub, ha=ha, va="top", fontsize=9, color=INK2, linespacing=1.2)
    def man(x): a.add_patch(Rectangle((x - .35, 0), .7, 1.4, color=BLUE)); a.add_patch(Circle((x, 1.62), .34, color=BLUE))
    a.axhline(0, color=INK, lw=1.4)
    a.add_patch(Polygon([(6, 0), (8, 0), (7.7, 3), (6.3, 3)], color="#9a7b5a")); man(10); L(1, 39, "Lapphyttan", "about 3 m high\n12th century", "left"); a.plot([7, 7], [3.6, 24.5], color=P, lw=.8)
    a.add_patch(Rectangle((40, 0), 20.8, 8.43, color=INK2)); [a.plot([40 + 1.3 * i] * 2, [.6, 7.8], color="#7f97b8", lw=.6) for i in range(1, 16)]; man(64); L(50.4, 22.4, "One coke oven", "20.8 m long, 8.4 m high,\nonly 59 cm wide")
    X = 142; a.plot([X - 62, X - 6], [3, 74], color=P, lw=3, zorder=0)
    for i in range(3): x = 82 + 11 * i; a.add_patch(Polygon([(x, 0), (x, 41), (x + 1, 43.4), (x + 4, 45), (x + 7, 43.4), (x + 8, 41), (x + 8, 0)], facecolor=V, edgecolor="white", lw=1, zorder=2))
    man(78); L(84, 53.4, "Hot stoves", "45 m high, 8 m wide")
    [a.plot([X + q] * 2, [0, 78], color="#9fb0c8", lw=1.6) for q in (-13, 13)]; [a.plot([X - 13, X + 13], [q, q], color="#9fb0c8", lw=1) for q in range(12, 79, 11)]
    a.add_patch(Polygon([(X - 8, 6), (X - 8, 12), (X - 9.3, 17), (X - 9.3, 20), (X - 6.4, 40), (X - 6.4, 43), (X + 6.4, 43), (X + 6.4, 40), (X + 9.3, 20), (X + 9.3, 17), (X + 8, 12), (X + 8, 6)], color=WARM)); a.add_patch(Rectangle((X - 9, 0), 18, 6, color="#dfe5ee")); a.add_patch(Rectangle((X - 8, 6), 16, 4, color=HOT))
    [a.plot(z, w, color=P, lw=3.4) for z, w in (([X - 5, X - 5, X, X], [43, 86, 101, 110]), ([X + 5, X + 5, X], [43, 86, 101]))]; a.plot([X + 5, X + 32, X + 32], [92, 60, 34], color=P, lw=4.2); a.add_patch(Polygon([(X + 27, 30), (X + 27, 14), (X + 32, 5), (X + 37, 14), (X + 37, 30), (X + 32, 35)], color=V)); man(X + 19)
    L(X + 10, 104, "Blast furnace", "the tower about 110 m, the vessel is the red part", "left"); a.text(X + 40, 46, "dust catcher", fontsize=9, color=INK2)
    X = 200; a.add_patch(Polygon([(X - 5.5, 3), (X - 5.5, 8.5), (X - 2.6, 12.2), (X + 2.6, 12.2), (X + 5.5, 8.5), (X + 5.5, 3), (X + 3.4, 1.2), (X - 3.4, 1.2)], color=INK2)); man(X + 9); L(X, 19.8, "Converter", "11 m high and wide")
    X = 222; a.add_patch(Polygon([(X - 2.2, 0), (X + 2.2, 0), (X + 2.45, 5.6), (X - 2.45, 5.6)], color=HOT)); man(X + 5.5); a.plot([X, X], [6.4, 24.5], color=P, lw=.8); L(X, 39, "Ladle", "5.6 m high,\n320 t of steel")
    X = 246; a.add_patch(Rectangle((X - 3.4, 1), 6.8, 4, color=VIOLET)); [a.plot([X + q] * 2, [3, 12], color=INK, lw=2.4) for q in (-1.6, 0, 1.6)]; man(X + 7); L(X, 19.8, "Arc furnace", "shell 6.8 m wide")
    X = 272; th = np.linspace(0, np.pi / 2, 40); a.plot(np.r_[X + 9 - 9 * np.cos(th), X + 27], np.r_[11.3 - 9 * np.sin(th), 2.3], color=HOT, lw=4.5, solid_capstyle="butt"); a.add_patch(Rectangle((X - 2.2, 12), 4.4, 1.7, color=INK2)); man(X + 31); L(X + 13, 36, "Slab caster", "radius 9 m, up to\n30 m until solid"); a.plot([X + 13, X + 13], [4, 21.5], color=P, lw=.8)
    X = 312; a.add_patch(Rectangle((X, 0), 35, 5, color=GOLD)); a.plot([X + 1, X + 34], [2, 2], color=HOT, lw=3); man(X + 39); L(X + 17.5, 12.4, "Reheating furnace", "35 m long, 5 m high inside")
    a.set_xlim(-2, 356); a.set_ylim(-1, 116); a.set_aspect("equal"); a.set_yticks([0, 25, 50, 75, 100], ["0", "25 m", "50 m", "75 m", "100 m"]); a.set_xticks([]); a.spines["bottom"].set_visible(False); a.grid(axis="y", color="#eef1f6", lw=.8); a.set_axisbelow(True); save(f, "sizes")

ALL += "times passes clocks concast eafheat things usegdp life jobs companies energy sizes".split()
