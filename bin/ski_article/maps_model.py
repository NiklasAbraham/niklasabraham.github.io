#!/usr/bin/env python3
"""Maps and plots drawn from the snow model (model/snow.py), in the style of maps.py -> assets/ski-article/media/<name>.webp   (SKI_PLOTS=<folder> writes a preview there)
    python3 maps_model.py [made_alps made_europe fall_alps cold_alps line_alps ten_alps ten_europe ten_regions ten_winters ten_json]"""
import json, sys
from maps import *
from scipy.interpolate import griddata, NearestNDInterpolator
sys.path.insert(0, str(H / "model")); from validate_regions import reg
M = Path.home() / ".cache/ski_article/model"; WARM = "#b4552f"; EDGE = "#04204b"
ALL = json.load(open(H / "cache/model_areas.json")); KM = np.array([a["km"] for a in ALL]); LO, LA = np.array([a["lon"] for a in ALL]), np.array([a["lat"] for a in ALL]); REG = np.array([str(reg(a)) for a in ALL])
out = lambda n: np.load(M / f"areas_{n}.npz")
def cl(n):  # 0 natural snow carries 100 days in 7 winters of 10, 1 with guns, 2 with guns at least 60 days in the middle winter, 3 less
    q = out(n); r = lambda X: (X >= 100).mean(1) >= .7; N, U = q["nat"][..., 0], q["gun"][..., 0]; return np.select([r(N), r(U), np.median(U, 1) >= 60], [0, 1, 2], 3)
def made(n="now"): q = out(n)["gun"]; return q[..., 3].mean(1) / (q[..., 3].mean(1) + q[..., 2].mean(1))
def alps(px=2600, deep=.4): f, a = plt.subplots(figsize=(13, 7.95)); return f, a, Laea(10.6, 46.0), relief(a, "alps", Laea(10.6, 46.0), (-440, -265, 460, 285), px, exag=1.5, deep=deep)
def europe(deep=.35): f, a = plt.subplots(figsize=(11, 8.6)); relief(a, "europe", Laea(15, 52), (-2150, -1900, 2850, 2150), 2000, exag=6, deep=deep); return f, a, Laea(15, 52)
def towns(a, P):
    for t, lo, la, dx, dy, ha in TOWNS: u, v = P(lo, la); a.plot(u, v, "s", ms=3.4, mfc=an.TEXT, mec="white", mew=.5, zorder=5); an.name(a, u, v, t, dx=dx, dy=dy, ha=ha, size=9, color=an.TEXT, weight=500, halo=True)
def legend(a, x, y, w, h, title, items, step, mono=True):  # items: (marker kwargs, text)
    a.add_patch(plt.Rectangle((x, y - h), w, h, fc="white", ec="#cfd6e2", lw=.8, zorder=7)); k = step
    an.name(a, x + k * .5, y - k * .75, title, size=9.6, zorder=9)
    for i, (m, t) in enumerate(items): a.scatter([x + k * .8], [y - k * (1.85 + i)], **{**dict(s=85, edgecolors=EDGE, linewidths=.6), **m}, zorder=9); (an.num if mono else an.name)(a, x + k * 1.5, y - k * (1.85 + i), t, size=9, zorder=9, **({} if mono else dict(weight=500)))
def dots(a, P, col, keep, k, base, order=None, **kw):
    i = np.where(keep)[0]; i = i[np.argsort(-KM[i] if order is None else order[i], kind="stable")]; x, y = P(LO[i], LA[i]); a.scatter(x, y, s=np.maximum(base, k * KM[i]), c=[col[j] for j in i], **{**dict(edgecolors=EDGE, linewidths=.5, zorder=4), **kw})
def ramp(c): return LinearSegmentedColormap.from_list("r", c)
SH = ramp(["#ffffff", "#c5ccd8", "#7f8aa0", "#33456a", "#04204b"])
B4 = [("under 20 %", .1), ("20 to 30 %", .25), ("30 to 40 %", .42), ("40 to 50 %", .7), ("over 50 %", 1.)]
tone = lambda s: [SH(B4[int(np.clip((v - .1) // .1, 0, 4))][1]) for v in s]
def made_alps(): f, a, P, _ = alps(); towns(a, P); dots(a, P, tone(made()), KM >= 1, 1.05, 10); legend(a, 190, -118, 260, 138, "Machine-made share of the snow", [(dict(c=[SH(v)]), t) for t, v in B4], 21); scale(a, 100, x=.3); an.save(f, OUT / "made_alps.webp", dpi=170)
def made_europe(): f, a, P = europe(); dots(a, P, tone(made()), KM >= 1, .5, 7, linewidths=.35); legend(a, -2110, 1500, 1400, 640, "Machine-made share of the snow", [(dict(c=[SH(v)], s=60), t) for t, v in B4], 98); scale(a, 500, x=.03, y=.03); an.save(f, OUT / "made_europe.webp", dpi=170)
def field(q, v, X, Y, lon, lat, P, s=1.0):  # value of the weather cells on the picture, softened
    g = np.linspace(4.5, 16.7, 123), np.linspace(43.3, 48.7, 55); GX, GY = np.meshgrid(*g); w = NearestNDInterpolator(np.c_[q["lon"], q["lat"]], v)(GX, GY); w = gaussian_filter(w, s, mode="nearest"); return map_coordinates(w, [(lat - 43.3) / .1, (lon - 4.5) / .1], order=1, mode="nearest")
def at(q, key, z): Z = q["Z"]; i = np.searchsorted(Z, z) - 1; u = (z - Z[i]) / (Z[i + 1] - Z[i]); return q[key][:, i] * (1 - u) + q[key][:, i + 1] * u
def fall_alps():
    f, a, P, (X, Y, lon, lat, Z, land) = alps(deep=.45); q = np.load(M / "alps_now.npz"); v = field(q, at(q, "nat", 1500) / 100, X, Y, lon, lat, P, 1.2); B = [0, 2, 3, 4, 5, 6, 20]; C = ["#ffffff", "#dfe5ee", "#b9c5d8", "#8b9cbb", "#566b94", "#1f3763"]
    k = np.digitize(v, B) - 1; ca = np.array([(*to_rgb(c), .72) for c in C]); im = ca[np.clip(k, 0, 5)]; im[~(land & (gaussian_filter(Z, 10) > 550)), 3] = 0; a.imshow(im, extent=(-440, 460, -265, 285), zorder=.5, interpolation="nearest"); towns(a, P)
    legend(a, 190, -100, 260, 156, "Fresh snow at 1,500 m, Nov to Apr", [(dict(c=[c], marker="s"), t) for c, t in zip(C, ("under 2 m", "2 to 3 m", "3 to 4 m", "4 to 5 m", "5 to 6 m", "over 6 m"))], 20.5); scale(a, 100, x=.3); an.save(f, OUT / "fall_alps.webp", dpi=170)
def cold_alps():
    f, a, P, _ = alps(); towns(a, P); n, t = out("now")["gun"][..., 5].mean(1), out("ten")["gun"][..., 5].mean(1); B = [0, 150, 250, 350, 500, 2000]; T = [SH(v) for v in (0, .25, .45, .72, 1.)]; c = [T[int(np.digitize(v, B) - 1)] for v in n]; dots(a, P, c, KM >= 1, 1.05, 10)
    legend(a, 190, -118, 260, 138, "Hours cold enough before Christmas", [(dict(c=[q]), s) for q, s in zip(T, ("under 150", "150 to 250", "250 to 350", "350 to 500", "over 500"))], 21); scale(a, 100, x=.3); an.save(f, OUT / "cold_alps.webp", dpi=170)
    m = (KM >= 1) & np.char.startswith(REG, "Alps"); print("cold hours Alps median now", np.median(n[m]), "2037", np.median(t[m]), "change", np.median(t[m] / np.maximum(n[m], 1)) - 1)
def crit(n):  # height above which natural snow gives 100 days in 7 winters of 10, per weather cell
    q = np.load(M / f"alps_{n}.npz"); r, Z = q["rel"], q["Z"]; h = np.full(len(r), 3300.)
    for i, x in enumerate(r):
        j = np.where(x < .7)[0]; j = j.max() if len(j) else -1
        h[i] = Z[0] if j < 0 else Z[-1] if j == len(Z) - 1 else Z[j] + (Z[j + 1] - Z[j]) * (.7 - x[j]) / max(1e-6, x[j + 1] - x[j])
    return q, h
def line_alps():
    """close-up between the Rhine and the Zillertal; the areas in km2 are for the whole Alps"""
    H3 = {n: crit(n) for n in ("ref", "now", "ten")}; V = np.array([v for _, v in H3.values()]); u = ((V > 700) & (V < 3200)).all(0); print("height of the line, median, 10th, 90th percentile:", dict(zip(H3, np.quantile(V[:, u], [.5, .1, .9], axis=1).T.round().tolist())))
    for box, px, draw in (((-440, -265, 460, 285), 2600, False), ((-65, 30, 105, 134), 2600, True)):
        P = Laea(10.6, 46.0); f, a = plt.subplots(figsize=(13, 13 * (box[3] - box[1]) / (box[2] - box[0]))); X, Y, lon, lat, Z, land = relief(a, "alps", P, box, px, exag=1.2 if draw else 1.5, deep=.5); m = land & (lat > 43.6)
        h = {n: field(q, v, X, Y, lon, lat, P, 1.6) for n, (q, v) in H3.items()}; cell = ((box[2] - box[0]) / px) ** 2
        for sel, c, o in ((Z > h["ten"], "#04204b", .72), ((Z > h["now"]) & (Z <= h["ten"]), WARM, .95), ((Z > h["ref"]) & (Z <= h["now"]), "#8fa1c0", .75)):
            im = np.zeros((*Z.shape, 4)); im[..., :3] = to_rgb(c); im[..., 3] = (sel & m) * o; a.imshow(im, extent=(box[0], box[2], box[1], box[3]), zorder=.5, interpolation="bilinear"); print(c, "km2", round((sel & m).sum() * cell)) if not draw else 0
        if not draw: plt.close(f); continue
        for t, lo, la, dx, dy, ha in [("Innsbruck", 11.4, 47.27, 7, 0, "left"), ("St. Anton", 10.266, 47.128, 7, -2, "left"), ("Ischgl", 10.292, 47.013, 7, 0, "left"), ("Sölden", 11.007, 46.966, 7, 0, "left"), ("Davos", 9.836, 46.803, 7, 0, "left"), ("St. Moritz", 9.838, 46.498, 7, 0, "left"), ("Mayrhofen", 11.867, 47.167, -7, 0, "right"), ("Oberstdorf", 10.279, 47.41, 7, 0, "left"), ("Meran", 11.16, 46.67, 7, 0, "left"), ("Chur", 9.53, 46.85, 7, 0, "left")]:
            u, v = P(lo, la)
            if box[0] < u < box[2] and box[1] < v < box[3]: a.plot(u, v, "s", ms=5, mfc="white", mec=an.INK, mew=1.1, zorder=5); an.name(a, u, v, t, dx=dx, dy=dy, ha=ha, size=10.5, halo=True)
        legend(a, 50, 47, 53, 15.5, "Natural snow for 100 days", [(dict(c=["#04204b"], marker="s"), "still in winter 2036/37"), (dict(c=[WARM], marker="s"), "today, lost in ten years"), (dict(c=["#8fa1c0"], marker="s"), "1961 to 1990, gone today")], 3.2, mono=False); scale(a, 20, x=.03); an.save(f, OUT / "line_alps.webp", dpi=170)
K4 = ["#04204b", "#7f8fae", "#dde3ec", "#ffffff"]; N4 = ["on natural snow alone", "reliable with snow guns", "with guns, a shorter season", "hardly, even with guns"]
def ten(a, P, keep, k, base, lw):
    n, t = cl("now"), cl("ten"); drop = t > n; col = [K4[v] for v in t]; dots(a, P, col, keep & ~drop, k, base, linewidths=lw); dots(a, P, col, keep & drop, k, base * 1.25, edgecolors=WARM, linewidths=lw * 3.2, zorder=5); return n, t
def ten_alps():
    f, a, P, _ = alps(); towns(a, P); n, t = ten(a, P, KM >= 1, 1.05, 11, .5); L = [(dict(c=[c]), s) for c, s in zip(K4, N4)] + [(dict(c=["#ffffff"], edgecolors=WARM, linewidths=1.8), "one step worse than today")]
    legend(a, 172, -118, 280, 138, "Skiing in winter 2036/37", L, 21, mono=False); scale(a, 100, x=.3); an.save(f, OUT / "ten_alps.webp", dpi=170)
def ten_europe():
    f, a, P = europe(); n, t = ten(a, P, KM >= 1, .5, 8, .35); L = [(dict(c=[c], s=60), s) for c, s in zip(K4, N4)] + [(dict(c=["#ffffff"], s=60, edgecolors=WARM, linewidths=1.6), "one step worse than today")]
    legend(a, -2110, 1500, 1190, 640, "Skiing in winter 2036/37", L, 98, mono=False); scale(a, 500, x=.03, y=.03); an.save(f, OUT / "ten_europe.webp", dpi=170); m = KM >= 1; print("now", np.bincount(n[m]), "ten", np.bincount(t[m]), "drop", (t > n)[m].sum())
NAMES = [("Nordic mountains", "Scandinavia"), ("Alps-Switzerland", "Swiss Alps"), ("Alps-France", "French Alps"), ("Alps-Austria", "Austrian Alps"), ("Alps-Italy", "Italian Alps"), ("Alps-Slovenia", "Slovenian Alps"), ("Alps-Germany", "German Alps"), ("Carpathians", "Carpathians"), ("Central European middle mountains 2", "Czech and Saxon uplands"), ("Balkans/Southeast Europe", "Balkans"), ("Pyrenees", "Pyrenees"), ("French/Swiss middle mountains", "Jura, Vosges, Massif Central"), ("Central European middle mountains 1", "West German uplands"), ("Apennines", "Apennines"), ("Iberian mountains", "Spain without Pyrenees")]
def ten_regions():
    """shares of the areas (1 km of run or more) in the four classes, today above and in ten years below"""
    n, t = cl("now"), cl("ten"); f, a = an.figure(11, 9.2); Hs = len(NAMES); a.set_xlim(0, 100); a.set_ylim(-1.2, Hs * 1.0 - .2); a.axis("off"); kinds = ["navy", "mid", "plain", "#ffffff"]
    for i, (r, s) in enumerate(NAMES):
        m = (REG == r) & (KM >= 1); y = Hs - 1 - i; an.name(a, 0, y + .02, s, dx=-52, ha="right", size=10.4); print(s, m.sum(), np.bincount(n[m], minlength=4), np.bincount(t[m], minlength=4))
        for c, dy, lab in ((n, .2, "today"), (t, -.2, "2037")):
            q = np.bincount(c[m], minlength=4) / m.sum() * 100; e = np.cumsum(q); an.num(a, 0, y + dy, lab, dx=-7, ha="right", size=8.4, color=an.TEXT); a.barh(y + dy, 100, height=.34, color="white", ec=EDGE, lw=.7); x0 = 0
            for j in range(4):
                if q[j] > 0: a.barh(y + dy, q[j], left=x0, height=.34, color=K4[j], ec=EDGE, lw=.7)
                if q[j] >= 5: an.num(a, x0 + q[j] / 2, y + dy - .01, f"{q[j]:.0f}", ha="center", size=8.6, color="white" if j == 0 else an.INK)
                x0 += q[j]
    x = -8
    for c, s, w in zip(K4, N4, (28, 28, 31, 0)): a.add_patch(plt.Rectangle((x, -1.12), 2.2, .3, fc=c, ec=EDGE, lw=.7, clip_on=False)); an.name(a, x + 3, -.97, s, size=9.4, weight=500); x += w
    an.save(f, OUT / "ten_regions.webp", dpi=170)
PICK = [("Zermatt", "CH", "Zermatt"), ("KitzSki", "AT", "Kitzbühel"), ("Garmisch", "DE", "Garmisch"), ("Feldberg", "DE", "Feldberg, Black Forest"), ("Winterberg", "DE", "Winterberg, Sauerland"), ("Åre", "SE", "Åre, Sweden")]
def find(s, cc): i = [j for j, a in enumerate(ALL) if s.lower() in (a["name"] or "").lower() and a["cc"] == cc]; return max(i, key=lambda j: KM[j]) if i else None
def ten_winters():
    """each of the thirty winters as a dot: today's climate above, ten years later below"""
    P6 = [(find(*p[:2]), p) for p in PICK]; P6 = [(j, p) for j, p in P6 if j is not None]; f, ax = plt.subplots(1, 2, figsize=(11, 5.6), sharey=True); f.subplots_adjust(wspace=.06, left=.22, right=.99, top=.9, bottom=.1); rng = np.random.default_rng(3)
    for k, (key, tt) in enumerate((("nat", "Natural snow alone"), ("gun", "With snow guns"))):
        a = ax[k]; a.set_xlim(-4, 141); a.set_ylim(-.6, len(P6) - .4); a.set_yticks([]); [s.set_visible(False) for s in a.spines.values()]; an.name(a, 0, len(P6) - .45, tt, dy=8, size=11.5); a.axvline(100, color=an.PALE, lw=1, ls=(0, (4, 3)), zorder=1); a.set_xticks([0, 50, 100, 136]); an.mono_ticks(a, "x"); a.tick_params(length=0)
        for i, (j, p) in enumerate(P6):
            y = len(P6) - 1 - i
            for n, dy, c, e in (("now", .17, "#7f8fae", "white"), ("ten", -.17, WARM, "white")): d = out(n)[key][j, :, 0]; a.plot([0, 136], [y + dy] * 2, color="#e3e7ee", lw=1, zorder=1); a.scatter(d, y + dy + rng.uniform(-.09, .09, 30), s=20, c=c, alpha=.6, edgecolors=e, linewidths=.4, zorder=3); a.plot([np.median(d)] * 2, [y + dy - .14, y + dy + .14], color=EDGE, lw=2.4, zorder=4)
            if k == 0: an.name(a, -4, y + .1, p[2], dx=-8, ha="right", size=10); an.num(a, -4, y - .17, f"{ALL[j]['q'][1]:,.0f} m", dx=-8, ha="right", size=8.8, color=an.TEXT)
            print(ALL[j]["name"], KM[j], ALL[j]["q"][1], key, [np.median(out(n)[key][j, :, 0]) for n in ("now", "ten")], [np.quantile(out(n)[key][j, :, 0], .1).round() for n in ("now", "ten")])
    f.text(.595, .015, "days of skiing between 1 December and 15 April", ha="center", fontsize=9.4, color=an.TEXT); an.save(f, OUT / "ten_winters.webp", dpi=170)
def ten_json():
    """relief pictures and data of the interactive map (assets/js/ski-ten.js) -> assets/ski-article/ten.json, media/base_*.webp"""
    from PIL import Image
    B = dict(e=("europe", Laea(15, 52), (-2150, -1900, 2850, 2150), 6, .32, 1500), a=("alps", Laea(10.6, 46.0), (-440, -265, 460, 285), 1.5, .38, 2000)); XY = {}
    for k, (d, P, b, ex, dp, w) in B.items():
        f, a = plt.subplots(figsize=(w / 200, w / 200 * (b[3] - b[1]) / (b[2] - b[0]))); f.subplots_adjust(0, 0, 1, 1); relief(a, d, P, b, w, exag=ex, deep=dp); [s.set_visible(False) for s in a.spines.values()]; t = OUT / f"base_{k}.png"; f.savefig(t, dpi=200); plt.close(f); Image.open(t).convert("RGB").save(OUT / f"base_{k}.webp", quality=72, method=6); t.unlink()
        x, y = P(LO, LA); XY[k] = np.c_[(x - b[0]) / (b[2] - b[0]) * 1000, (b[3] - y) / (b[2] - b[0]) * 1000].round(1)
    D = [np.quantile(out(n)[g][..., 0], [.2, .5, .8], axis=1).round().astype(int) for n in ("ref", "now", "ten", "mid") for g in ("nat", "gun")]; R = []
    for j in np.where(KM >= 1)[0]:
        n = (ALL[j]["name"] or "").split(",")[0].strip()[:46]; q = XY["a"][j]; R.append([n, ALL[j]["cc"], round(KM[j]), int(ALL[j]["q"][1]), *XY["e"][j].tolist(), *(q.tolist() if 0 < q[0] < 1000 and 0 < q[1] < 611 else [-1, -1]), "".join(f"{v:03d}" for d in D for v in d[:, j])])
    (Path(os.environ.get("SKI_PLOTS", H.parents[1] / "assets/ski-article")) / "ten.json").write_text(json.dumps(dict(areas=R), ensure_ascii=False, separators=(",", ":"))); print(len(R), "areas in ten.json")
if __name__ == "__main__":
    an.use(); F = dict(made_alps=made_alps, made_europe=made_europe, fall_alps=fall_alps, cold_alps=cold_alps, line_alps=line_alps, ten_alps=ten_alps, ten_europe=ten_europe, ten_regions=ten_regions, ten_winters=ten_winters, ten_json=ten_json)
    for w in sys.argv[1:] or F: F[w]()
