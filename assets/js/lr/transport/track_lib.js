// Small shared helpers of part "The rails": an isometric painter and a scaled stage.
export const iso = (k, ox, oy, el = 30) => { const e = (el * Math.PI) / 180, s = Math.sin(e), c = Math.cos(e); return (x, y, z) => [ox + (y - x) * 0.7071 * k, oy + ((x + y) * 0.7071 * s - z * c) * k]; };
export const pd = (p, close = true) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + (close ? 'Z' : '');
/** Prism along x with cross-section poly [[y, z], …] (clockwise seen from the front), from x0 to x1. cols: {top, side, front}. */
export function prism(K, P, poly, x0, x1, col, line, o = {}) {
  const g = K.s('g', {}); let area = 0; poly.forEach((a, i) => { const b = poly[(i + 1) % poly.length]; area += a[0] * b[1] - b[0] * a[1]; }); const sg = area > 0 ? 1 : -1;
  poly.forEach((a, i) => { const b = poly[(i + 1) % poly.length], ny = (b[1] - a[1]) * sg, nz = -(b[0] - a[0]) * sg, L = Math.hypot(ny, nz) || 1, v = (ny * 0.612 + nz * 0.5) / L; if (v <= 0.01) return; const f = nz / L > 0.7 ? col.top : K.mix(col.side, col.top, Math.max(0, nz / L) * 0.7); g.append(K.s('path', { d: pd([P(x0, a[0], a[1]), P(x1, a[0], a[1]), P(x1, b[0], b[1]), P(x0, b[0], b[1])]), fill: f, stroke: line, 'stroke-width': o.sw || 0.7, 'stroke-linejoin': 'round' })); });
  g.append(K.s('path', { d: pd(poly.map((p) => P(x1, p[0], p[1]))), fill: col.front, stroke: line, 'stroke-width': o.sw || 0.7, 'stroke-linejoin': 'round' })); return g;
}
export const rnd = (n) => { let a = n; return () => { a = (a * 1664525 + 1013904223) % 4294967296; return a / 4294967296; }; };
/** svg of fixed drawing size W×H; f(px) gives a text size that is px on screen at the present width. */
export const stage = (K, W, H, w, label) => { const sv = K.s('svg', { viewBox: `0 0 ${W} ${H}`, width: '100%', role: 'img', 'aria-label': label, style: 'display:block' }); return { sv, f: (px) => (px * W) / w }; };
/** 60E2 in metres, foot centred on y = 0, z from 0 to 0.172 */
export const RAIL = [[-0.075, 0], [0.075, 0], [0.075, 0.0115], [0.02, 0.03], [0.00825, 0.05], [0.00825, 0.12], [0.036, 0.134], [0.036, 0.16], [0.026, 0.172], [-0.026, 0.172], [-0.036, 0.16], [-0.036, 0.134], [-0.00825, 0.12], [-0.00825, 0.05], [-0.02, 0.03], [-0.075, 0.0115]];
