"""How the areas split: a = natural snow gives 100 days in 7 winters of 10, b = with guns, c = guns, shorter season (60 days in the middle winter), d = less."""
import json, numpy as np, snow as s
A = json.load(open(s.H / "cache/model_areas.json")); KM = np.array([a["km"] for a in A])
def cl(n):
    q = np.load(s.M / f"areas_{n}.npz"); N, U = q["nat"][..., 0], q["gun"][..., 0]; r = lambda X, d=100: (X >= d).mean(1) >= .7
    return np.select([r(N), r(U), np.median(U, 1) >= 60], [0, 1, 2], 3)
if __name__ == "__main__":
    from validate import reg
    R = np.array([str(reg(a)) for a in A]); big = KM >= 1
    for n in s.G: k = cl(n); q = np.load(s.M / f"areas_{n}.npz"); x = q["gun"][..., 1] >= 10; print(f"{n:5s}", "areas", np.bincount(k, minlength=4), "with >=1 km", np.bincount(k[big], minlength=4), "km share", (np.bincount(k, KM, 4) / KM.sum()).round(3), "| holidays 7 of 10 guns", (x.mean(1) >= .7)[big].mean().round(3), "nat", ((q["nat"][..., 1] >= 10).mean(1) >= .7)[big].mean().round(3))
    print("areas >= 1 km by region: today | 2037 | median days guns, natural")
    qn, qt = [np.load(s.M / f"areas_{n}.npz") for n in ("now", "ten")]; a, b = cl("now"), cl("ten")
    for r in sorted(set(R)): m = (R == r) & big; f = lambda q, v: round(float(np.median(np.median(q[v][m][..., 0], 1)))) ; print(f"{r:38s}{m.sum():4d}", np.bincount(a[m], minlength=4), np.bincount(b[m], minlength=4), f(qn, "gun"), f(qt, "gun"), "|", f(qn, "nat"), f(qt, "nat")) if m.sum() else 0
