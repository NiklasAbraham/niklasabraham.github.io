#!/usr/bin/env python3
"""E-OBS v33.0e (daily mean temperature and precipitation, 0.1 degree, KNMI/ECA&D) -> ~/.cache/ski_article/model/<var>_<period>.npy for the cells needed (the Alps and every cell with a ski area).
    python3 weather.py cells | tg 1995-2010 | ...      winter days (Oct to April) only; run the four files two at a time"""
import json, sys
from pathlib import Path
import numpy as np, netCDF4 as nc
H = Path(__file__).resolve().parents[1]; C = Path.home() / ".cache/ski_article"; O = C / "model"; O.mkdir(exist_ok=True); E = C / "eobs"
f = lambda v, p: E / f"{v}_ens_mean_0.1deg_reg_{p}_v33.0e.nc"
def cells():
    d = nc.Dataset(f("rr", "2011-2025")); la, lo = np.asarray(d["latitude"][:]), np.asarray(d["longitude"][:]); ok = np.ones((len(la), len(lo)), bool)
    for v in ("rr", "tg"):
        x = nc.Dataset(f(v, "2011-2025"))[v]; ok &= sum((~np.ma.getmaskarray(x[t])).astype(int) for t in range(5, 5000, 500)) >= 9
    z = np.ma.filled(nc.Dataset(E / "elev_ens_0.1deg_reg_v33.0e.nc")["elevation"][:], np.nan); need = np.zeros_like(ok); need[np.ix_((la > 43.3) & (la < 48.7), (lo > 4.5) & (lo < 16.7))] = True
    J, I = np.where(ok); near = {}
    for a in json.load(open(H / "cache/areas.json")):
        if not a["nlift"] or not (34 < a["lat"] < 71.6 and -25 < a["lon"] < 45.5): continue
        k = np.argmin((la[J] - a["lat"]) ** 2 + ((lo[I] - a["lon"]) * np.cos(np.radians(a["lat"]))) ** 2); dist = np.hypot(la[J[k]] - a["lat"], (lo[I[k]] - a["lon"]) * np.cos(np.radians(a["lat"])))
        if dist < .35: need[J[k], I[k]] = True
    need &= ok; j, i = np.where(need); np.savez(O / "cells.npz", j=j, i=i, lat=la[j], lon=lo[i], z=z[j, i]); print(len(j), "cells", np.isnan(z[j, i]).sum(), "without height")
def var(v, p):
    q = np.load(O / "cells.npz"); d = nc.Dataset(f(v, p)); x = d[v]; x.set_auto_maskandscale(False); s, o, fill = getattr(x, "scale_factor", 1), getattr(x, "add_offset", 0), x._FillValue; T = d["time"]; t = nc.num2date(T[:], T.units, only_use_cftime_datetimes=False, only_use_python_datetimes=True); print(v, p, x.shape, x.chunking(), t[0], t[-1], flush=True)
    ix = [k for k, u in enumerate(t) if u.month in (10, 11, 12, 1, 2, 3, 4)]; out = np.full((len(ix), len(q["j"])), np.nan, np.float32); B = 40
    for a in range(0, len(ix), B):
        k = ix[a:a + B]
        for r in ([k] if k[-1] - k[0] == len(k) - 1 else [[u] for u in k]):
            z = x[r[0]:r[-1] + 1][:, q["j"], q["i"]]; w = z.astype(np.float32) * s + o; w[z == fill] = np.nan; b = a + k.index(r[0]); out[b:b + len(r)] = w
    np.save(O / f"{v}_{p}.npy", out); np.save(O / f"days_{p}.npy", np.array([t[k].strftime("%Y-%m-%d") for k in ix], "M8[D]")); print(v, p, out.shape, np.isnan(out).mean())
if __name__ == "__main__": cells() if sys.argv[1] == "cells" else var(*sys.argv[1:3])
