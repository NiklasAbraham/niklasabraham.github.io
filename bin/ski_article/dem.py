#!/usr/bin/env python3
"""Relief for the maps: Terrarium elevation tiles (AWS open data, Mapzen/Tilezen terrain tiles) -> ~/.cache/ski_article/dem/<name>.npz (z in m, Web Mercator grid with its lon/lat edges).
    python3 dem.py alps 9 | europe 6"""
import io, math, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import numpy as np
from PIL import Image
C = Path.home() / ".cache/ski_article/dem"; BOX = dict(alps=(4.6, 43.4, 16.6, 48.6), europe=(-25, 34, 62, 72))
def main(name, z):
    w, s, e, n = BOX[name]; N = 2 ** z; X = lambda lon: (lon + 180) / 360 * N; Y = lambda lat: (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * N
    x0, x1, y0, y1 = int(X(w)), int(X(e)), int(Y(n)), int(Y(s)); print(name, z, (x1 - x0 + 1) * (y1 - y0 + 1), "tiles"); D = C / f"t{z}"; D.mkdir(parents=True, exist_ok=True)
    def tile(q):
        x, y = q; f = D / f"{x}_{y}.png"
        if not f.exists(): f.write_bytes(urllib.request.urlopen(f"https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png", timeout=40).read())
        a = np.asarray(Image.open(io.BytesIO(f.read_bytes())).convert("RGB")).astype(np.float32); return x, y, a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
    out = np.zeros(((y1 - y0 + 1) * 256, (x1 - x0 + 1) * 256), np.float32)
    with ThreadPoolExecutor(6) as ex:
        for x, y, a in ex.map(tile, [(x, y) for x in range(x0, x1 + 1) for y in range(y0, y1 + 1)]): out[(y - y0) * 256:(y - y0 + 1) * 256, (x - x0) * 256:(x - x0 + 1) * 256] = a
    np.savez_compressed(C / f"{name}.npz", z=out, x0=x0 / N, x1=(x1 + 1) / N, y0=y0 / N, y1=(y1 + 1) / N); print(out.shape, out.min(), out.max())
main(sys.argv[1], int(sys.argv[2]))
