"""The image model shrinks or shifts a picture by a few per cent against its guide. Finds the affine map guide -> picture (pixels at 832x464) for the camera move; writes cache/pic/align.json."""
import cv2, numpy as np, json, pathlib, sys
E = pathlib.Path(__file__).resolve().parents[1] / 'cache'; W, H = 832, 464


def edges(p, s):
    g = cv2.cvtColor(cv2.resize(p, (W, H), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY).astype(np.float32); g = cv2.createCLAHE(3, (8, 8)).apply(g.astype(np.uint8)).astype(np.float32)
    g = cv2.GaussianBlur(g, (0, 0), 1); return cv2.GaussianBlur(np.log1p(np.hypot(cv2.Sobel(g, 5, 1, 0), cv2.Sobel(g, 5, 0, 1))), (0, 0), s)


J = {}; T = []
for k in range(1, 12):
    a, b = cv2.imread(str(E / f'guide/g{k:02d}.png')), cv2.imread(str(E / f'pic/s{k:02d}.png')); best = (-1, None)
    for z in (1, .98, .96, .94):       # start from several shrink factors, coarse to fine, keep the best
        M = np.array([[z, 0, W / 2 * (1 - z)], [0, z, H / 2 * (1 - z)]], np.float32)
        try:
            for s in (4, 2): c, M = cv2.findTransformECC(edges(a, s), edges(b, s), M, cv2.MOTION_AFFINE, (3, 150, 1e-5), None, 5)
        except cv2.error: continue
        if c > best[0]: best = (c, M)
    c, M = best; c0 = np.corrcoef(edges(a, 2).ravel(), edges(b, 2).ravel())[0, 1]; bad = abs(M[0, 0] - 1) > .09 or abs(M[1, 1] - 1) > .09 or abs(M[0, 1]) > .03 or abs(M[1, 0]) > .03 or c < c0 + .01
    print(k, round(float(c0), 3), '->', round(float(c), 3), np.round(M, 3).tolist(), 'IGNORED' if bad else '')
    if bad: M = np.eye(2, 3)
    J[k] = M.tolist(); S = np.diag([2, 2]) @ M @ np.diag([.5, .5, 1]); w = cv2.warpAffine(b, S, (1664, 928), flags=cv2.INTER_LINEAR | cv2.WARP_INVERSE_MAP)
    e = cv2.Canny(cv2.GaussianBlur(cv2.cvtColor(a, cv2.COLOR_BGR2GRAY), (0, 0), 1.5), 25, 60); w = np.clip(w * 1.3, 0, 255).astype(np.uint8); w[cv2.dilate(e, np.ones((2, 2))) > 0] = (255, 255, 0); T.append(cv2.resize(w, (832, 464), interpolation=cv2.INTER_AREA))
(E / 'pic/align.json').write_text(json.dumps(J)); T.append(T[0] * 0); cv2.imwrite(str(E / 'align.jpg'), np.vstack([np.hstack(T[i:i + 2]) for i in range(0, 12, 2)]))
