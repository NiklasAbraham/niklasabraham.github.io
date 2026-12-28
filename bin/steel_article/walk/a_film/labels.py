"""labels.py: projects the 3D anchor points through the film camera -> labels.js (tracks at 6 Hz, in % of the picture), and checks for overlaps."""
import re, json, math, pathlib
import numpy as np
H = pathlib.Path(__file__).resolve().parent; s = (H / 'film/film.py').read_text(); FPS = 24
exec(s[s.index('KEY = ['):s.index('station_of = ')])
START[5] = 31.5                                                                            # the text changes when the iron starts to fall into the wagon
def project(t, p):
    c = cam_at(t); d = c[3:6] - c[:3]; d = d / np.linalg.norm(d); r = np.cross(d, (0, 0, 1)); r /= np.linalg.norm(r); u = np.cross(r, d); q = np.asarray(p, float) - c[:3]; z = q @ d
    if z < .5: return None
    f = c[7] / 36; return 50 + 100 * f * (q @ r) / z, 50 - 100 * f * (q @ u) / z * 16 / 9
c45 = .707 * 10.2
L = {  # station: [text, anchor (or function of t), t0, t1, dx, dy of the label from the anchor in % of the picture]
 1: [('Ship unloader', (-58, 9, 26), .3, 3.4, 5, -12), ('Bucket wheel reclaimer', (-10, -24, 12.5), 1.6, 5.4, -6, -17), ('Coking coal', (-46, -64.5, 6), .2, 2.6, -9, 13)],
 2: [('Oven doors', (121, .2, 9.4), 7.8, 10.6, -4, -20), ('Coke cake, 1,000 °C', (136, -5, 10.5), 8.4, 11.6, 9, -14), ('Quench car', (142.5, -10.9, 3), 8.8, 11.4, 8, 12)],
 3: [('Ignition hood', (252, -1.3, 10.4), 13.8, 15.5, 8, -14), ('Fine ore and coke, burning', (290, .6, 7.8), 15.2, 17.2, -5, -18), ('Finished cake breaks off', (308.4, .5, 4.8), 17.2, 19.0, 8, -16)],
 4: [('Layers of ore and coke', (430 + 3.6 * .743, 10 - 3.6 * .669, 36), 21.8, 24.8, 14, -6), ('Hot blast comes in here', (430 + 6.3 * .743, 10 - 6.3 * .669, 18.2), 22.6, 25.6, 13, -3), ('Liquid iron', (430 - 4 * .8, 10 - 4 * .55, 13.4), 23.2, 25.7, -20, 4)],
 5: [('Taphole', (440.6, 10, 13.9), 27.2, 29.3, 6, -17), ('Slag runs off here', (456.6, 4, 12.5), 28.8, 31, -9, 15), ('Iron runner', (465.5, 10, 12.4), 29.6, 31.4, 8, -13)],
 6: [('Iron falls into the wagon', (479.4, 10, 8.6), 31.4, 33.4, 9, -10), ('Barrel lined with brick', lambda t: (512 + 4.2 * (t - 26.5) + 0, 8.2, 4.6), 33.8, 36.0, 5, -20)],
 7: [('Ladle with liquid iron', (668, 7.4, 21.6), 39.4, 42.6, 10, -12), ('Oxygen lance in a cut-open converter', (696.1, 15.8, 16.6), 42.2, 45.0, -8, 24), ('Finished steel is tapped', (724, 19.9, 9.6), 44.2, 46.2, 8, 10)],
 8: [('Graphite electrodes', (764, 13.6, 13.2), 46.6, 49.2, 8, -14), ('Vacuum vessel', (787, 12.1, 14.4), 48.0, 50.4, 9, -10), ('Two snorkels in the steel', (787, 13.4, 7.4), 48.4, 50.2, 10, 10)],
 9: [('Ladle', (835.8, 7.4, 19.6), 51.4, 53.4, 9, -11), ('Tundish', (839, 3.9, 16.4), 52.0, 54.0, 12, -7), ('Strand, already solid outside', (842 + 10.2 - c45, 5.1, 13.7 - c45 + .1), 53.4, 55.4, 14, -14), ('Torches cut the slab', (868.4, 5, 4.6), 55.4, 57.0, -10, -20)],
 10: [('Slab from the furnace', lambda t: (935 + 1.5 * (t - 56.), 5.1, 1.75), 60.0, 61.8, -4, 17), ('Roughing stand', (966, 3.4, 6.4), 60.8, 63.2, 7, -15), ('Seven finishing stands', (1002, 3.4, 7.4), 63.2, 65.8, 9, -13)],
 11: [('Water curtains', (1066, 4.8, 3.6), 66.8, 69.0, -4, -19), ('Coiler', (1111.2, 4.6, 2.8), 69.6, 71.6, 7, -16), ('Coils, still warm', (1124.2, 1.9, 2.4), 71.4, 74.6, 8, -15)],
}
out = {}; W, Hh = 846, 476                                                                    # width of the film in the article, for the overlap check
for n, ls in L.items():
    rows = []
    for txt, p, t0, t1, dx, dy in ls:
        ts = np.arange(t0, t1 + .01, 1 / 6); P = [project(t, p(t) if callable(p) else p) for t in ts]; ok = [q is not None and 2 < q[0] < 98 and 3 < q[1] < 97 for q in P]
        if not any(ok): print(n, txt, 'NEVER IN VIEW', P[len(P) // 2]); continue
        i0 = ok.index(True); i1 = i0
        while i1 + 1 < len(ok) and ok[i1 + 1]: i1 += 1
        rows.append(dict(s=txt, t=round(float(ts[i0]), 2), dx=dx, dy=dy, p=[[round(float(a), 1), round(float(b), 1)] for a, b in P[i0:i1 + 1]])); print(n, f'{txt:38} {ts[i0]:.1f}-{ts[i1]:.1f}  {rows[-1]["p"][0]} -> {rows[-1]["p"][-1]}' + ('' if i1 - i0 > 8 else '  SHORT'))
    out[n] = rows
json.dump(out, open(H / 'cache/labels.json', 'w'), ensure_ascii=False); (H / 'labels.js').write_text('// written by labels.py\nwindow.SW_LABELS = ' + json.dumps({'start': START, 'end': END, 'labels': out}, ensure_ascii=False, separators=(',', ':')) + ';\n')
def boxes(t):
    R = []
    for n, rows in out.items():
        for r in rows:
            i = (t - r['t']) * 6
            if 0 <= i <= len(r['p']) - 1:
                a = r['p'][int(i)]; w = (len(r['s']) * 7.0 + 18) / W * 100; h = 25 / Hh * 100; x = min(max(a[0] + r['dx'], w / 2 + 1), 99 - w / 2); y = min(max(a[1] + r['dy'], h / 2 + 1), 99 - h / 2); R.append((n, r['s'], x - w / 2, x + w / 2, y - h / 2, y + h / 2, a))
    return R
bad = {}
for t in np.arange(0, END, .1):
    R = boxes(t)
    for i, a in enumerate(R):
        for b in R[i + 1:]:
            if a[2] < b[3] and b[2] < a[3] and a[4] < b[5] and b[4] < a[5]: bad.setdefault((a[1], b[1]), []).append(round(t, 1))
        for b in R:
            if a[2] < b[6][0] < a[3] and a[4] < b[6][1] < a[5]: bad.setdefault((a[1], 'covers point of ' + b[1]), []).append(round(t, 1))
for k, v in bad.items(): print('OVERLAP', k, v[0], v[-1])
