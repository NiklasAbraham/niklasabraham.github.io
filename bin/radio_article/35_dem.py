"""Terrain for the mast planner: Copernicus DEM GLO-30, tile N48 E009 (surface model, 1 arc second), cut and thinned -> assets/radio-article/m_terrain.json
Input cache/m/dem.tif (https://copernicus-dem-30m.s3.amazonaws.com/). The GeoTIFF is read by hand: 1024 x 1024 tiles, deflate, floating point predictor.
Run: python3 -I 35_dem.py"""
import struct, zlib, json, base64, pathlib, sys
import numpy as np
C = pathlib.Path(__file__).resolve().parent / 'cache/m'; A = pathlib.Path(__file__).resolve().parents[2] / 'assets/radio-article'
b = (C / 'dem.tif').read_bytes(); en = '<' if b[:2] == b'II' else '>'
off = struct.unpack(en + 'I', b[4:8])[0]; n = struct.unpack(en + 'H', b[off:off + 2])[0]; T = {}
SZ = {1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 11: 4, 12: 8}; FM = {1: 'B', 3: 'H', 4: 'I', 11: 'f', 12: 'd'}
for i in range(n):
    t, ty, cnt, v = struct.unpack(en + 'HHI4s', b[off + 2 + 12 * i:off + 14 + 12 * i]); L = SZ.get(ty, 1) * cnt
    raw = v[:L] if L <= 4 else b[struct.unpack(en + 'I', v)[0]:][:L]
    T[t] = struct.unpack(en + FM[ty] * cnt, raw) if ty in FM else raw
W, H, tw, th, pred = T[256][0], T[257][0], T[322][0], T[323][0], T.get(317, (1,))[0]
print('size', W, H, 'tile', tw, th, 'compression', T[259], 'predictor', pred, 'scale', T[33550][:2], 'tie', T[33922])
D = np.zeros((H, W), 'f4'); nx = (W + tw - 1) // tw
for k, (o, c) in enumerate(zip(T[324], T[325])):
    d = zlib.decompress(b[o:o + c]); r, q = divmod(k, nx)
    if pred == 3:
        a = np.frombuffer(d, 'u1').reshape(th, tw * 4); a = np.cumsum(a, axis=1, dtype='u1').reshape(th, 4, tw); a = np.moveaxis(a, 1, 2).copy().view('>f4').reshape(th, tw)
    else: a = np.frombuffer(d, en + 'f4').reshape(th, tw)
    y, x = r * th, q * tw; h, w = min(th, H - y), min(tw, W - x); D[y:y + h, x:x + w] = a[:h, :w]
lon0, lat0 = T[33922][3], T[33922][4]; px = T[33550][0]; py = T[33550][1]
np.save(C / 'dem.npy', D); print('min', D.min(), 'max', D.max(), 'origin', lon0, lat0)
def at(la, lo): return float(D[int((lat0 - la) / py), int((lo - lon0) / px)])
# known heights: Schloss Hohentübingen hill ~372 m, Rossberg (872 m), Hohenzollern 855 m, Neckar at Tübingen ~ 320 m
for nm, la, lo, ref in (('Rossberg', 48.4243, 9.1394, 872), ('Tübingen Neckar', 48.5186, 9.0577, 318), ('Lichtenstein ridge', 48.4067, 9.2583, 817), ('Reutlingen Achalm', 48.4945, 9.2447, 707)): print(nm, round(at(la, lo)), 'known', ref)
