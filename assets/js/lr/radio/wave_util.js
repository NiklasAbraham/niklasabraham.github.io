// Helpers for the figures of part 10 (the wave and the message)
export const C0 = 299792458;
export const rng = (seed) => { let a = seed >>> 0; const u = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; const g = () => Math.sqrt(-2 * Math.log(1 - u())) * Math.cos(6.283185 * u()); return { u, g }; };
export const erfc = (x) => { const z = Math.abs(x), t = 1 / (1 + 0.5 * z), r = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))))); return x >= 0 ? r : 2 - r; };
export const Q = (x) => erfc(x / Math.SQRT2) / 2;
const sig = (v) => (v >= 99.5 ? Math.round(v).toLocaleString('en-GB') : v >= 9.95 ? v.toFixed(1).replace(/\.0$/, '') : v.toFixed(2).replace(/\.?0+$/, ''));
export const hz = (f) => (f >= 1e9 ? sig(f / 1e9) + ' GHz' : f >= 1e6 ? sig(f / 1e6) + ' MHz' : f >= 1e3 ? sig(f / 1e3) + ' kHz' : sig(f) + ' Hz');
export const metres = (m) => (m >= 1000 ? sig(m / 1000) + ' km' : m >= 1 ? sig(m) + ' m' : m >= 0.01 ? sig(m * 100) + ' cm' : sig(m * 1000) + ' mm');
export const bps = (b) => (b >= 1e9 ? sig(b / 1e9) + ' Gbit/s' : b >= 1e6 ? sig(b / 1e6) + ' Mbit/s' : b >= 1e3 ? sig(b / 1e3) + ' kbit/s' : sig(b) + ' bit/s');
export const path = (pts) => 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');
/** Sine wave drawn along a polyline: amp(s 0..1), wavelength in px, phase in rad. */
export const along = (poly, amp, lam, ph, step = 2.5) => {
  const seg = []; let L = 0; for (let i = 1; i < poly.length; i++) { const d = Math.hypot(poly[i][0] - poly[i - 1][0], poly[i][1] - poly[i - 1][1]); seg.push([L, d, i]); L += d; }
  const out = []; let j = 0; for (let q = 0; q <= L; q += step) { while (j < seg.length - 1 && q > seg[j][0] + seg[j][1]) j++; const [s0, d, i] = seg[j], t = (q - s0) / d, a = poly[i - 1], b = poly[i], nx = -(b[1] - a[1]) / d, ny = (b[0] - a[0]) / d, v = amp(q / L) * Math.sin((q / lam) * 6.283185 - ph); out.push([a[0] + (b[0] - a[0]) * t + nx * v, a[1] + (b[1] - a[1]) * t + ny * v]); } return out; };
/** Text broken into lines of at most n characters. */
export const lines = (t, n) => t.split(' ').reduce((o, w) => { const l = o[o.length - 1]; if ((l + ' ' + w).trim().length > n) o.push(w); else o[o.length - 1] = (l + ' ' + w).trim(); return o; }, ['']);
export const block = (K, x, y, t, n, o = {}) => K.s('g', {}, lines(t, n).map((l, i) => K.txt(x, y + i * ((o.size || 13) + 4), l, o)));
