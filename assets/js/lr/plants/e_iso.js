// Small helpers on top of the anatomy kit (iso-kit.mjs): solids in the post's colours, prisms along y, camera on the viewBox.
import * as I from '../iso-kit.mjs';
export { I };
export const make = (K, P) => {
  const { s, mix } = K, d2 = (pts, close = true) => 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + (close ? 'Z' : '');
  const at = (p) => I.iso(p, P), poly = (pts, a = {}) => s('path', { d: d2(pts.map(at), a.open !== true), 'stroke-linejoin': 'round', 'stroke-linecap': 'round', fill: 'none', ...a, open: null });
  const { sinA, cosA, sinE, cosE } = I.cameraOf(P), INK = K.c.ink, EDGE = mix(INK, '#ffffff', 0.18);
  const tone = (col, k) => (k >= 0 ? mix(col, '#ffffff', k) : mix(col, INK, -k));
  /** upright solid from the kit: paths of slabOf, cylinder or extrude */
  const solid = (q, col, a = {}) => { const g = s('g', {}, s('path', { d: q.fill, fill: col })); q.shades.forEach((d, i) => { if (d) g.append(s('path', { d, fill: tone(col, [-0.26, -0.17, -0.09, -0.02][i]) })); }); g.append(s('path', { d: q.top, fill: tone(col, 0.35) }), s('path', { d: q.crease || '', fill: 'none', stroke: tone(col, -0.45), 'stroke-width': 0.6 }), s('path', { d: q.outline, fill: 'none', stroke: a.stroke || EDGE, 'stroke-width': a.sw || 1, 'stroke-linejoin': 'round' })); return g; };
  const box = (x, y, z, w, d, hh, col, a = {}) => solid(I.slabOf({ x, y, w, d, r: a.r ?? 0.01 }, z, hh, P, a.r ? 4 : 1), col, a);
  const cyl = (x, y, z, r, hh, col, a) => solid(I.cylinder(x, y, r, z, hh, P, 36), col, a);
  /** profile [[x, z], …] pushed from y0 (far) to y1 (near). cap: colour of the near face */
  const prismY = (pr, y0, y1, col, a = {}) => {
    const g = s('g', {}), n = pr.length; let ar = 0; for (let i = 0; i < n; i++) { const p = pr[i], q = pr[(i + 1) % n]; ar += p[0] * q[1] - q[0] * p[1]; } const sg = ar > 0 ? 1 : -1, f = [];
    for (let i = 0; i < n; i++) { const p = pr[i], q = pr[(i + 1) % n], nx = (q[1] - p[1]) * sg, nz = -(q[0] - p[0]) * sg, l = Math.hypot(nx, nz) || 1; if ((nx * cosA * cosE + nz * sinE) / l > 0.001) f.push([(p[0] + q[0]) / 2 * cosA * cosE + (p[1] + q[1]) / 2 * sinE, p, q, nz / l]); }
    f.sort((m, k) => m[0] - k[0]).forEach(([, p, q, up]) => g.append(poly([[p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]]], { fill: tone(a.side || col, up > 0.7 ? 0.3 : up > 0.2 ? 0.05 : -0.12), stroke: a.edge || EDGE, 'stroke-width': 0.8 })));
    g.append(poly(pr.map(([x, z]) => [x, y1, z]), { fill: a.cap || col, stroke: a.edge || EDGE, 'stroke-width': a.sw || 1.2 })); return g;
  };
  return { at, poly, solid, box, cyl, prismY, tone, d2, EDGE };
};
/** Eases the viewBox of svg to a frame [x, y, w] (height follows the aspect). */
export const camera = (svg, W, H, on) => {
  let cur = [0, 0, W], from = cur, to = cur, t0 = 0, id = 0; const put = () => { svg.setAttribute('viewBox', `${cur[0].toFixed(1)} ${cur[1].toFixed(1)} ${cur[2].toFixed(1)} ${((cur[2] * H) / W).toFixed(1)}`); on(cur[2]); };
  const step = (t) => { const k = Math.min(1, (t - t0) / 650), e = k < 0.5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2; cur = from.map((v, i) => v + (to[i] - v) * e); put(); id = k < 1 ? requestAnimationFrame(step) : 0; };
  return { go(f, now) { from = cur; to = f; if (now || matchMedia('(prefers-reduced-motion: reduce)').matches) { cur = f; put(); return; } t0 = performance.now(); if (!id) id = requestAnimationFrame(step); }, put };
};
