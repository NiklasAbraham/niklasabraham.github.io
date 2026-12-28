/* Drawing kit of the cutaway: shaded machine parts on a 2D canvas. One unit is 10 cm, y grows downwards, ground is y = 0.
   Light comes from the upper left; every part has four tones [light, face, shade, dark]. */
var W = window.WORKS = { parts: [], halls: [], stations: [], flows: [], lives: [] };
(function () {
'use strict';
const INK = '#0c1a30';
const T = {
  st: ['#cdd5de', '#9aa6b4', '#6b7788', '#424d5d'], dk: ['#8b97a7', '#5f6b7c', '#424d5d', '#28313f'],
  lt: ['#f3f5f7', '#d3d9e0', '#a7b1bd', '#737e8d'], bl: ['#a5b8d1', '#6f88ab', '#4a6186', '#2c3f5e'],
  rf: ['#d8b9a2', '#b08c76', '#81614f', '#573f33'], cn: ['#dcdad4', '#bab8b2', '#918f8b', '#64635f'],
  bk: ['#6b7280', '#3d4552', '#2a313c', '#171c25'], rd: ['#a8918a', '#7c655f', '#584642', '#372b2a'],
  gn: ['#a9bdb4', '#75907f', '#506a5c', '#33463d'], ye: ['#e3d3a6', '#bfa971', '#8b7947', '#5a4d2c']
};
const DP = ['#66768f', '#4b5b75', '#35445c', '#232f43'];
const K = { INK, T, g: null, det: 1 };
let g;
K.use = (ctx, det) => { K.g = g = ctx; K.det = det; g.lineJoin = 'round'; g.lineCap = 'butt'; };
K.rng = (s) => () => { s = (s * 16807 + 11) % 2147483647; return s / 2147483647; };
K.hash = (i) => { const v = Math.sin(i * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
const lerp = K.lerp = (a, b, t) => a + (b - a) * t;
const clamp = K.clamp = (v, a, b) => v < a ? a : v > b ? b : v;
K.ease = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
K.seg = (t, a, b) => K.ease((t - a) / (b - a));
const P = K.path = (a, c = true) => { g.beginPath(); g.moveTo(a[0][0], a[0][1]); for (let i = 1; i < a.length; i++) g.lineTo(a[i][0], a[i][1]); if (c) g.closePath(); };
K.fill = (f) => { g.fillStyle = f; g.fill(); };
const stroke = K.stroke = (lw = 0.8, c = INK) => { g.lineWidth = lw; g.strokeStyle = c; g.stroke(); };
K.poly = (a, f, lw = 0.8, c = INK) => { P(a); if (f) { g.fillStyle = f; g.fill(); } if (lw) stroke(lw, c); };
const line = K.line = (x1, y1, x2, y2, lw = 0.5, c = INK) => { g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); stroke(lw, c); };
K.lines = (segs, lw = 0.5, c = INK) => { g.beginPath(); for (const s of segs) { g.moveTo(s[0], s[1]); g.lineTo(s[2], s[3]); } stroke(lw, c); };
const lin = K.lin = (x1, y1, x2, y2, ...st) => { const q = g.createLinearGradient(x1, y1, x2, y2); st.forEach(([o, c]) => q.addColorStop(o, c)); return q; };
K.rad = (x, y, r0, r1, ...st) => { const q = g.createRadialGradient(x, y, r0, x, y, r1); st.forEach(([o, c]) => q.addColorStop(o, c)); return q; };
K.rect = (x, y, w, h, f, lw = 0.8, c = INK) => { if (f) { g.fillStyle = f; g.fillRect(x, y, w, h); } if (lw) { g.lineWidth = lw; g.strokeStyle = c; g.strokeRect(x, y, w, h); } };
// flat faced box: face gradient, lit top and left edge, shaded right and bottom edge
const box = K.box = (x, y, w, h, t = T.st, lw = 0.8, b = Math.min(w, h) * 0.12) => {
  b = Math.min(b, 2.2);
  g.fillStyle = lin(x, y, x + w * 0.35, y + h, [0, t[1]], [1, t[2]]); g.fillRect(x, y, w, h);
  g.fillStyle = t[0]; g.fillRect(x, y, w, b); g.globalAlpha = 0.55; g.fillRect(x, y, b * 0.7, h); g.globalAlpha = 1;
  g.fillStyle = t[3]; g.globalAlpha = 0.6; g.fillRect(x + w - b, y + b, b, h - b); g.fillRect(x, y + h - b * 0.8, w, b * 0.8); g.globalAlpha = 1; grime(x, y, w, h);
  if (lw) { g.lineWidth = lw; g.strokeStyle = INK; g.strokeRect(x, y, w, h); }
};
// rain and rust streaks running down a large face; the current path may be used as a clip
const grime = K.grime = (x, y, w, h, clip) => { if (!K.still || K.det < 0.5 || w * h < 900 || h < 24) return; const r = K.rng(Math.abs(Math.round(x * 13 + y * 7)) % 99991 + 3); g.save(); if (clip) g.clip(); const n = Math.min(16, Math.round(w / 6)); for (let i = 0; i < n; i++) { const sx = x + r() * (w - 2), sw = 0.5 + r() * r() * 4, y0 = r() < 0.7 ? y : y + r() * h * 0.6, sh = Math.min(y + h - y0, h * (0.12 + 0.55 * r())), c = r() < 0.6 ? '34,30,34' : '104,62,42', q = g.createLinearGradient(0, y0, 0, y0 + sh); q.addColorStop(0, `rgba(${c},${0.1 + r() * 0.14})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(sx, y0, sw, sh); } const q = g.createLinearGradient(0, y + h - Math.min(h, 40), 0, y + h); q.addColorStop(0, 'rgba(24,26,34,0)'); q.addColorStop(1, 'rgba(24,26,34,.2)'); g.fillStyle = q; g.fillRect(x, y + h - Math.min(h, 40), w, Math.min(h, 40)); g.restore(); };
const cv = (x, w, t) => lin(x, 0, x + w, 0, [0, t[2]], [0.1, t[1]], [0.28, t[0]], [0.5, t[1]], [0.82, t[2]], [1, t[3]]);
const chh = (y, h, t) => lin(0, y, 0, y + h, [0, t[1]], [0.2, t[0]], [0.48, t[1]], [0.8, t[2]], [1, t[3]]);
K.cylV = (x, y, w, h, t = T.st, lw = 0.8) => { K.rect(x, y, w, h, cv(x, w, t), 0); grime(x, y, w, h); if (lw) K.rect(x, y, w, h, null, lw); };
K.cylH = (x, y, w, h, t = T.st, lw = 0.8) => K.rect(x, y, w, h, chh(y, h, t), lw);
// body of revolution about a vertical axis: list of [y, r]
K.lathe = (x, prof, t = T.st, lw = 0.9) => {
  const R = Math.max(...prof.map((p) => p[1])), a = prof.map(([y, r]) => [x - r, y]).concat(prof.slice().reverse().map(([y, r]) => [x + r, y]));
  K.poly(a, cv(x - R, 2 * R, t), 0); const y0 = prof[0][0], y1 = prof[prof.length - 1][0]; grime(x - R, y0 + (y1 - y0) * 0.12, 2 * R, (y1 - y0) * 0.86, true); P(a); if (lw) stroke(lw);
};
K.disc = (x, y, r, t = T.st, lw = 0.8, hub) => {
  g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = K.rad(x - r * 0.35, y - r * 0.4, 0, r * 1.5, [0, t[0]], [0.45, t[1]], [1, t[3]]); g.fill(); if (lw) stroke(lw);
  if (hub) { g.beginPath(); g.arc(x, y, r * hub, 0, 7); g.fillStyle = t[3]; g.fill(); stroke(lw * 0.6); }
};
K.dot = (x, y, r, f, lw = 0) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = f; g.fill(); if (lw) stroke(lw); };
// round pipe along a polyline, shaded by stacked strokes; flanges every `fl` units
K.pipe = (pts, r, t = T.lt, fl = 60) => {
  g.save(); g.lineJoin = 'round'; g.lineCap = 'butt';
  const go = (dx, dy, w, c) => { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0] + dx, p[1] + dy) : g.moveTo(p[0] + dx, p[1] + dy)); g.lineWidth = w; g.strokeStyle = c; g.stroke(); };
  go(0, 0, 2 * r + 1.1, INK); go(0, 0, 2 * r, t[3]); if (K.det * r > 11) { const mix = (a, b, u) => { const p = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], u))).join()})`; }; const st = [t[3], t[2], t[1], t[0]]; for (let i = 1; i <= 15; i++) { const u = i / 15, k = Math.min(2.999, u * 3), j = Math.floor(k); go(-r * 0.34 * u, -r * 0.38 * u, r * lerp(2, 0.42, u), mix(st[j], st[j + 1], k - j)); } } else { go(-r * 0.1, -r * 0.1, r * 1.65, t[2]); go(-r * 0.2, -r * 0.22, r * 1.15, t[1]); go(-r * 0.32, -r * 0.36, r * 0.5, t[0]); }
  if (fl && K.det > 0.3) for (let i = 1; i < pts.length; i++) {
    const [x1, y1] = pts[i - 1], [x2, y2] = pts[i], L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, n = Math.floor(L / fl);
    for (let k = 1; k <= n; k++) { const d = (k - 0.5) * L / n, x = x1 + ux * d, y = y1 + uy * d, q = r * 1.28; g.beginPath(); g.moveTo(x - uy * q, y + ux * q); g.lineTo(x + uy * q, y - ux * q); g.lineWidth = Math.min(3, r * 0.5 + 0.8); g.strokeStyle = INK; g.stroke(); g.lineWidth = Math.min(2.2, r * 0.5); g.strokeStyle = t[1]; g.stroke(); }
  }
  g.restore();
};
// lattice girder between two points, depth d on the lower/right side
K.truss = (x1, y1, x2, y2, d, n, lw = 0.7, c = '#33415a') => {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy * d, ny = ux * d;
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.moveTo(x1 + nx, y1 + ny); g.lineTo(x2 + nx, y2 + ny); stroke(lw * 2, c);
  g.beginPath(); for (let i = 0; i <= n; i++) { const a = i / n, x = lerp(x1, x2, a), y = lerp(y1, y2, a); g.moveTo(x, y); g.lineTo(x + nx, y + ny); if (i < n) { const b = (i + 1) / n; if (i % 2) { g.moveTo(x, y); g.lineTo(lerp(x1, x2, b) + nx, lerp(y1, y2, b) + ny); } else { g.moveTo(x + nx, y + ny); g.lineTo(lerp(x1, x2, b), lerp(y1, y2, b)); } } } stroke(lw, c);
};
// steel column (rolled section) from y1 (top) to y2 (bottom)
K.col = (x, y1, y2, w = 7, t = T.dk) => { K.rect(x - w / 2, y1, w, y2 - y1, lin(x - w / 2, 0, x + w / 2, 0, [0, t[0]], [0.18, t[1]], [0.2, t[2]], [0.8, t[2]], [0.82, t[1]], [1, t[3]]), 0.6); K.rect(x - w * 0.8, y2 - 2.5, w * 1.6, 2.5, t[1], 0.5); };
K.beam = (x1, x2, y, h = 6, t = T.dk) => { K.rect(x1, y, x2 - x1, h, t[2], 0.6); g.fillStyle = t[0]; g.fillRect(x1, y, x2 - x1, h * 0.18); g.fillStyle = t[1]; g.fillRect(x1, y + h * 0.82, x2 - x1, h * 0.18); };
K.rail = (x1, x2, y, c = '#c9b77f') => { if (K.det < 0.22) return; g.beginPath(); g.moveTo(x1, y - 11); g.lineTo(x2, y - 11); g.moveTo(x1, y - 5.5); g.lineTo(x2, y - 5.5); const n = Math.max(1, Math.round((x2 - x1) / 15)); for (let i = 0; i <= n; i++) { const x = lerp(x1, x2, i / n); g.moveTo(x, y); g.lineTo(x, y - 11); } stroke(0.5, c); };
K.plat = (x1, x2, y, o = {}) => {
  K.rect(x1, y, x2 - x1, 2.6, o.f || '#75818f', 0.6); g.fillStyle = '#d5dbe2'; g.fillRect(x1, y, x2 - x1, 0.6);
  if (K.det > 0.7) { g.beginPath(); for (let x = x1 + 2; x < x2; x += 3) { g.moveTo(x, y + 0.8); g.lineTo(x, y + 2.4); } stroke(0.25); }
  if (o.legs) for (const x of o.legs) K.col(x, y + 2.6, o.to || 0, 4);
  if (!o.norail) K.rail(x1 + 1, x2 - 1, y);
};
K.stair = (x1, y1, x2, y2) => {
  const n = Math.max(3, Math.round(Math.abs(y2 - y1) / 2.2)); g.beginPath();
  if (K.det > 0.3) for (let i = 0; i <= n; i++) { const a = i / n, x = lerp(x1, x2, a), y = lerp(y1, y2, a); g.moveTo(x - 1.6, y); g.lineTo(x + 1.6, y); } stroke(0.9, '#aab4c0');
  line(x1, y1 + 0.6, x2, y2 + 0.6, 2.2); line(x1, y1 + 0.6, x2, y2 + 0.6, 1.3, '#7f8da0'); g.beginPath(); g.moveTo(x1, y1 - 10); g.lineTo(x2, y2 - 10); for (let i = 0; i <= 5; i++) { const x = lerp(x1, x2, i / 5), y = lerp(y1, y2, i / 5); g.moveTo(x, y); g.lineTo(x, y - 10); } stroke(0.45, '#c9b77f');
};
K.ladder = (x, y1, y2, cage = true) => { if (K.det < 0.22) return; g.beginPath(); g.moveTo(x - 2, y1); g.lineTo(x - 2, y2); g.moveTo(x + 2, y1); g.lineTo(x + 2, y2); for (let y = y1; y < y2; y += 3) { g.moveTo(x - 2, y); g.lineTo(x + 2, y); } stroke(0.4, '#2f3c50'); if (cage) { g.beginPath(); for (let y = y1; y < y2 - 22; y += 9) { g.moveTo(x - 3.6, y); g.lineTo(x + 3.6, y); } g.moveTo(x - 3.6, y1); g.lineTo(x - 3.6, y2 - 22); g.moveTo(x + 3.6, y1); g.lineTo(x + 3.6, y2 - 22); stroke(0.35, '#c9b77f'); } };
K.bolts = (x1, y1, x2, y2, n, r = 0.55, c = '#1d2838') => { if (K.det < 0.8) return; g.fillStyle = c; g.beginPath(); for (let i = 0; i < n; i++) { const a = n > 1 ? i / (n - 1) : 0, x = lerp(x1, x2, a), y = lerp(y1, y2, a); g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); } g.fill(); };
// a person, 17.5 units tall. pose: 0 stand, 1 walk, 2 long rod, 3 pointing, 4 at a rail. coat: 'b' work blue, 's' silver heat coat, 'o' high-visibility
K.man = (x, y, pose = 0, coat = 'b', dir = 1, s = 1) => {
  if (K.det < 0.25) { g.fillStyle = '#1c2a40'; g.fillRect(x - 1.8, y - 16, 3.6, 16); return; }
  const C = { b: ['#4c5f80', '#33435f', '#2b3850'], s: ['#e4e8ec', '#a9b3be', '#8c97a4'], o: ['#c98d4f', '#9a6535', '#2f3b52'] }[coat];
  g.save(); g.translate(x, y); g.scale(dir * s, s); g.lineCap = 'round';
  const st = pose === 1 ? 2.6 : 1.3;
  g.beginPath(); g.moveTo(-0.2, -8); g.lineTo(-st, -0.6); g.moveTo(0.4, -8); g.lineTo(st, -0.6); stroke(2.7); stroke(2.1, C[2]);
  g.beginPath(); g.moveTo(-st - 0.3, -0.5); g.lineTo(-st + 1.6, -0.5); g.moveTo(st - 0.3, -0.5); g.lineTo(st + 1.6, -0.5); stroke(1.2, '#141b27');
  const low = coat === 's' ? -5.5 : -7.4; P([[-2.3, -13.6], [2.2, -13.6], [2.5, low], [-2.4, low]]); g.fillStyle = lin(-2.4, 0, 2.5, 0, [0, C[0]], [1, C[1]]); g.fill(); stroke(0.35);
  if (coat === 'o') { g.fillStyle = '#e9e2c6'; g.fillRect(-2.3, -10.4, 4.7, 0.8); }
  g.beginPath(); const arm = { 0: [[-1.9, -13, -2.6, -8.2], [1.8, -13, 2.5, -8.2]], 1: [[-1.8, -13, -3.4, -9], [1.8, -13, 3.6, -9.4]], 2: [[-1.6, -13, 1.6, -9.2], [1.8, -13, 5, -10]], 3: [[-1.9, -13, -2.4, -8.4], [1.8, -13, 6, -14.2]], 4: [[-1.6, -13, 3, -10.8], [1.8, -13, 4, -10.8]] }[pose] || [];
  for (const a of arm) { g.moveTo(a[0], a[1]); g.lineTo(a[2], a[3]); } stroke(1.7); stroke(1.2, C[1]);
  if (pose === 2) { g.beginPath(); g.moveTo(-3, -8.4); g.lineTo(22, -11.6); stroke(0.6, '#1f2a3b'); }
  K.dot(0.3, -15.4, 1.5, '#caa58c', 0.3); g.beginPath(); g.arc(0.2, -15.8, 1.85, Math.PI, 0); g.lineTo(2.9, -15.8); g.lineTo(-1.9, -15.8); g.fillStyle = coat === 's' ? '#dfe4e9' : '#e6dcb8'; g.fill(); stroke(0.3);
  g.restore();
};
K.brick = (pts, w = 5, h = 2.6, t = T.rf, lw = 0.7) => {
  K.poly(pts, t[1], 0); if (K.det > 0.55) { const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys); g.save(); P(pts); g.clip(); g.beginPath(); let r = 0; for (let y = y0; y < y1; y += h, r++) { g.moveTo(x0, y); g.lineTo(x1, y); for (let x = x0 + (r % 2 ? w / 2 : 0); x < x1; x += w) { g.moveTo(x, y); g.lineTo(x, y + h); } } stroke(0.25, t[3]); g.restore(); } if (lw) { P(pts); stroke(lw); }
};
K.hatch = (pts, f, sp = 5, c = 'rgba(12,26,48,.35)', lw = 1.4) => {
  K.poly(pts, f, 0); const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  g.save(); P(pts); g.clip(); g.beginPath(); for (let d = x0 - (y1 - y0); d < x1; d += sp) { g.moveTo(d, y1); g.lineTo(d + (y1 - y0), y0); } stroke(0.35, c); g.restore(); if (lw) { P(pts); stroke(lw); }
};
K.concrete = (x, y, w, h, lw = 1.2) => {
  K.hatch([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], '#8f918f', 7, 'rgba(12,26,48,.28)', 0); if (K.det > 0.6) { const r = K.rng(Math.abs(Math.round(x * 7 + y * 3)) + 5); g.fillStyle = 'rgba(30,38,52,.45)'; for (let i = 0; i < Math.min(90, w * h / 60); i++) g.fillRect(x + r() * w, y + r() * h, 0.9, 0.7); } K.rect(x, y, w, h, null, lw);
};
K.wheel = (x, y, r = 4.6) => { K.disc(x, y, r, T.st, 0.7); K.dot(x, y, r * 0.7, '#4b5667', 0.35); K.dot(x, y, r * 0.24, '#aab4c0', 0.3); };
K.track = (x1, x2, y = 0) => { g.fillStyle = '#4f5a68'; g.fillRect(x1, y - 1.6, x2 - x1, 1.7); g.fillStyle = '#c6ced8'; g.fillRect(x1, y - 1.6, x2 - x1, 0.4); if (K.det > 0.35) { g.fillStyle = '#4a4540'; for (let x = x1; x < x2; x += 6.5) g.fillRect(x, y, 2.8, 1.6); } };
K.motor = (x, y, w, h, t = T.bl) => { K.cylH(x, y, w, h, t); if (K.det > 0.5) { g.beginPath(); for (let i = 1; i < 9; i++) { g.moveTo(x + w * i / 9, y + h * 0.12); g.lineTo(x + w * i / 9, y + h * 0.88); } stroke(0.35, t[3]); } K.rect(x - w * 0.14, y + h * 0.38, w * 0.14, h * 0.24, T.st[0], 0.5); K.box(x + w * 0.3, y - h * 0.2, w * 0.35, h * 0.2, t, 0.5); K.box(x + w * 0.05, y + h, w * 0.9, h * 0.13, T.dk, 0.5); };
K.valve = (x, y, r) => { K.poly([[x - r, y - r * 0.7], [x + r, y + r * 0.7], [x + r, y - r * 0.7], [x - r, y + r * 0.7]], T.st[1], 0.6); line(x, y, x, y - r * 1.7, 0.7); g.beginPath(); g.ellipse(x, y - r * 1.7, r * 0.85, r * 0.22, 0, 0, 7); stroke(0.7, '#7b3b2a'); };
K.pump = (x, y, s = 1) => { K.box(x - 3 * s, y - 2 * s, 30 * s, 2 * s, T.cn, 0.5); K.disc(x + 4 * s, y - 8 * s, 6 * s, T.bl, 0.6, 0.35); K.rect(x + 2 * s, y - 20 * s, 4 * s, 7 * s, T.bl[1], 0.5); K.motor(x + 12 * s, y - 13 * s, 14 * s, 9 * s, T.gn); };
K.txt = (x, y, s, str, c = '#e9edf2', a = 'center', w = 600) => { if (K.det * s < 3) return; g.font = `${w} ${s}px Inter,system-ui,sans-serif`; g.textAlign = a; g.fillStyle = c; g.fillText(str, x, y); };
K.lampCone = (x, y, h, w, a = 0.09) => { P([[x - 3, y], [x + 3, y], [x + w, y + h], [x - w, y + h]]); g.fillStyle = lin(0, y, 0, y + h, [0, `rgba(255,238,200,${a})`], [1, 'rgba(255,238,200,0)']); g.fill(); K.poly([[x - 1.5, y - 4], [x + 1.5, y - 4], [x + 4, y], [x - 4, y]], '#2b3546', 0.4); K.rect(x - 3, y, 6, 0.9, '#fff1cd', 0); };
// overhead travelling crane: girder from x1 to x2 on rails at y, trolley at xt, hook at yh
K.crane = (x1, x2, y, xt, yh, o = {}) => {
  const h = o.h || 16; K.box(x1, y - h, x2 - x1, h, o.t || T.ye, 0.8); if (K.det > 0.35) { g.beginPath(); for (let x = x1 + 12; x < x2; x += 12) { g.moveTo(x, y - h + 1.5); g.lineTo(x, y - 1.5); } stroke(0.35, '#5a4d2c'); }
  K.rail(x1, x2, y - h); for (const x of [x1 + 5, x2 - 5]) { K.wheel(x - 3.4, y + 2.4, 3); K.wheel(x + 3.4, y + 2.4, 3); }
  K.trolley(xt, y - h, yh, o);
};
// the same kind of crane seen along its girders: it rides towards or with us on a runway at y, both girders end on
K.craneEnd = (x, y, yh, o = {}) => { const w = o.w || 46, t = T.ye; K.rail(x - w / 2 - 6, x + w / 2 + 6, y - 34); K.box(x - w / 2 - 9, y - 11, w + 18, 9, t, 0.9); for (const s of [-1, 1]) { K.wheel(x + s * w * 0.42 - 4, y - 1.2, 3.4); K.wheel(x + s * w * 0.42 + 4, y - 1.2, 3.4); const gx = x + s * w * 0.36 - 7; K.box(gx, y - 33, 14, 23, t, 0.9); K.rect(gx + 2.4, y - 30.4, 9.2, 17.6, '#5a4d2c', 0.5); K.lines([[gx + 2.4, y - 24, gx + 11.6, y - 24], [gx + 2.4, y - 18, gx + 11.6, y - 18]], 0.4, '#bfa971'); K.wheel(gx + 7, y - 35.4, 2.6); }
  K.box(x - w * 0.46, y - 44, w * 0.92, 7, T.dk, 0.8); K.cylH(x - w * 0.24, y - 53, w * 0.48, 9, T.st, 0.7); K.motor(x + w * 0.27, y - 51, 9, 7); K.box(x - w * 0.42, y - 52, 7, 8, T.bl, 0.5); const r = o.ropes || 6; g.beginPath(); for (let i = 0; i < r; i++) { const dx = (i / (r - 1) - 0.5) * w * 0.34; g.moveTo(x + dx, y - 44); g.lineTo(x + dx * 0.8, yh - 8); } stroke(0.5, '#0f1828'); K.box(x - w * 0.2, yh - 9, w * 0.4, 6, t, 0.6); if (!o.nohook) { g.beginPath(); g.arc(x, yh, 3, -1.2, 3.2); stroke(1.7); stroke(1, '#8b97a7'); } };
K.trolley = (xt, yt, yh, o = {}) => { const w = o.w || 30; K.box(xt - w / 2, yt - 9, w, 9, T.dk, 0.7); K.cylH(xt - w * 0.32, yt - 15, w * 0.64, 7, T.st, 0.6); K.box(xt - w / 2, yt - 13, w * 0.15, 5, T.bl, 0.4); const r = o.ropes || 4; g.beginPath(); for (let i = 0; i < r; i++) { const dx = (i / (r - 1) - 0.5) * w * 0.4; g.moveTo(xt + dx, yt); g.lineTo(xt + dx * 0.8, yh - 8); } stroke(0.45, '#1b2638'); K.box(xt - w * 0.2, yh - 9, w * 0.4, 6, T.ye, 0.6); if (!o.nohook) { g.beginPath(); g.arc(xt, yh, 3, -1.2, 3.2); stroke(1.7); stroke(1, '#8b97a7'); } };
// belt conveyor with idlers, on a girder; load colour optional
K.belt = (x1, y1, x2, y2, o = {}) => {
  const L = Math.hypot(x2 - x1, y2 - y1), a = Math.atan2(y2 - y1, x2 - x1); g.save(); g.translate(x1, y1); g.rotate(a);
  if (o.truss !== 0) K.truss(0, 5, L, 5, o.truss || 14, Math.round(L / 14), 0.6, '#3a485f');
  if (o.load) { g.fillStyle = o.load; g.beginPath(); g.moveTo(4, -1); const r = K.rng(3); for (let x = 4; x < L - 4; x += 3) g.lineTo(x, -3 - r() * 1.6); g.lineTo(L - 4, -1); g.fill(); }
  g.fillStyle = '#1a2230'; g.fillRect(0, -1.2, L, 1.2); g.fillRect(0, 4.6, L, 0.9); if (K.det > 0.35) { g.fillStyle = '#9aa6b4'; g.beginPath(); for (let x = 5; x < L; x += 9) { g.moveTo(x + 1.3, 1); g.arc(x, 1, 1.3, 0, 7); } g.fill(); }
  K.disc(0, 2, 3.2, T.st, 0.6, 0.3); K.disc(L, 2, 3.2, T.st, 0.6, 0.3); if (o.rail !== 0) K.rail(0, L, 5, '#c9b77f'); g.restore();
};
K.house = (x, y, w, h, t = T.lt, o = {}) => { // clad building seen from outside
  K.rect(x, y, w, h, lin(x, 0, x + w, 0, [0, t[1]], [1, t[2]]), 0.9); if (K.det > 0.4) { g.beginPath(); for (let i = x + 4; i < x + w; i += 4) { g.moveTo(i, y); g.lineTo(i, y + h); } stroke(0.18, t[3]); }
  grime(x, y, w, h); if (o.win) for (const wy of o.win) for (let i = x + 8; i < x + w - 12; i += 15) { K.rect(i, wy, 10, 9, '#f3dca4', 0.4); line(i + 5, wy, i + 5, wy + 9, 0.3); }
  K.rect(x - 2, y - 3, w + 4, 3.4, t[2], 0.7); if (o.door) { K.rect(x + o.door, y + h - 26, 20, 26, '#3a465a', 0.6); }
};
// repeating lump textures, 48 units square
const pats = {};
const mkPat = (seed, n, r0, r1, base, cols, hi) => { const s = 4, S = 48, c = document.createElement('canvas'); c.width = c.height = S * s; const q = c.getContext('2d'); q.scale(s, s); q.fillStyle = base; q.fillRect(0, 0, S, S); const r = K.rng(seed);
  for (let i = 0; i < n; i++) { const x = r() * S, y = r() * S, rr = lerp(r0, r1, r()), co = cols[Math.floor(r() * cols.length)], k = 5 + Math.floor(r() * 3), a0 = r() * 6; const v = []; for (let j = 0; j < k; j++) v.push([Math.cos(a0 + j / k * 6.283) * rr * lerp(0.75, 1.1, r()), Math.sin(a0 + j / k * 6.283) * rr * lerp(0.7, 1.05, r())]);
    for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) { if (x + ox < -3 || x + ox > S + 3 || y + oy < -3 || y + oy > S + 3) continue; q.beginPath(); v.forEach((p, j) => j ? q.lineTo(x + ox + p[0], y + oy + p[1]) : q.moveTo(x + ox + p[0], y + oy + p[1])); q.closePath(); q.fillStyle = co; q.fill(); q.lineWidth = 0.22; q.strokeStyle = 'rgba(8,12,20,.55)'; q.stroke(); q.beginPath(); q.moveTo(x + ox + v[0][0] * 0.6 - rr * 0.3, y + oy - rr * 0.5); q.lineTo(x + ox + rr * 0.2, y + oy - rr * 0.55); q.lineWidth = rr * 0.22; q.strokeStyle = hi; q.stroke(); } } return c; };
K.lumps = (kind, dx = 0, dy = 0) => { const c = pats[kind] ||= ({
  coke: () => mkPat(7, 330, 1.2, 2.4, '#0f131b', ['#252b36', '#1a202a', '#303744', '#3b424f'], 'rgba(170,185,205,.38)'),
  coal: () => mkPat(17, 900, 0.5, 1.2, '#11151d', ['#1f2530', '#171c25', '#2a313d'], 'rgba(150,165,190,.35)'),
  ore: () => mkPat(27, 900, 0.5, 1.3, '#5d2c1f', ['#8a4630', '#743a28', '#9b5439', '#68321f'], 'rgba(235,170,135,.45)'),
  sinter: () => mkPat(37, 420, 1, 2, '#3b2a28', ['#6b4438', '#59382f', '#7d5142', '#4a302b'], 'rgba(225,175,150,.4)'),
  hot: () => mkPat(47, 330, 1.2, 2.4, '#7a1f08', ['#d8521a', '#ef7a26', '#b83a10', '#f59a3c'], 'rgba(255,230,150,.7)'),
  white: () => mkPat(57, 330, 1.2, 2.4, '#d9641c', ['#ffc55c', '#ffdf92', '#f9a53c', '#ffefbd'], 'rgba(255,255,240,.9)'),
  scrap: () => mkPat(67, 260, 1.2, 3.6, '#39424f', ['#7d8896', '#616c7b', '#96a0ac', '#8b6a5c', '#4d5765'], 'rgba(230,238,246,.6)'),
  stone: () => mkPat(77, 520, 0.8, 1.8, '#4a4846', ['#6b6864', '#5b5956', '#7b7771'], 'rgba(230,225,215,.35)'),
  slag: () => mkPat(87, 420, 0.8, 1.7, '#8d8a80', ['#b1aea3', '#a09c90', '#c4c0b4'], 'rgba(255,255,250,.5)')
}[kind])(); const p = g.createPattern(c, 'repeat'); p.setTransform(new DOMMatrix([0.25, 0, 0, 0.25, dx, dy])); return p; };
// heap of loose material, x1..x2, height h, angle-of-repose flanks
K.heap = (x1, x2, h, kind, y = 0, flat = 0.3, seed = 5) => {
  const r = K.rng(seed), a = [[x1, y]], n = Math.round((x2 - x1) / 9), f = h * 1.45; for (let i = 1; i < n; i++) { const x = lerp(x1, x2, i / n), d = Math.min(x - x1, x2 - x), e = Math.min(1, d / f); a.push([x, y - h * e * (1 - flat * 0.3 * (0.5 + 0.5 * Math.sin(x * 0.045 + seed))) - r() * 1.6]); } a.push([x2, y]);
  K.poly(a, K.lumps(kind), 0.9); g.save(); P(a); g.clip(); g.fillStyle = lin(0, y - h, 0, y, [0, 'rgba(255,240,225,.2)'], [0.35, 'rgba(255,240,225,0)'], [1, 'rgba(6,12,24,.45)']); g.fillRect(x1, y - h - 5, x2 - x1, h + 5);
  g.beginPath(); for (let x = x1 + 25; x < x2; x += 34 + r() * 30) { const k = h * (0.5 + r() * 0.4); g.moveTo(x, y - k); g.lineTo(x + k * 0.55, y); g.moveTo(x, y - k); g.lineTo(x - k * 0.5, y); } stroke(0.5, 'rgba(8,12,20,.28)'); g.restore();
};
/* ---------- live effects: every one is a pure function of time ---------- */
const spr = {}; const mkGlow = (st) => { const c = document.createElement('canvas'); c.width = c.height = 128; const q = c.getContext('2d'), r = q.createRadialGradient(64, 64, 0, 64, 64, 64); st.forEach(([o, k]) => r.addColorStop(o, k)); q.fillStyle = r; q.fillRect(0, 0, 128, 128); return c; };
K.sprite = (n) => spr[n] ||= mkGlow({ hot: [[0, 'rgba(255,190,96,.95)'], [0.18, 'rgba(255,138,44,.55)'], [0.5, 'rgba(226,84,20,.18)'], [1, 'rgba(180,50,10,0)']], white: [[0, 'rgba(255,250,230,1)'], [0.2, 'rgba(255,215,130,.7)'], [0.55, 'rgba(255,140,40,.2)'], [1, 'rgba(220,80,10,0)']], steam: [[0, 'rgba(244,247,250,.55)'], [0.45, 'rgba(236,241,246,.32)'], [1, 'rgba(230,236,242,0)']], smoke: [[0, 'rgba(120,116,116,.4)'], [0.5, 'rgba(110,108,112,.2)'], [1, 'rgba(100,100,108,0)']], dust: [[0, 'rgba(178,120,92,.4)'], [0.5, 'rgba(170,112,86,.18)'], [1, 'rgba(160,104,80,0)']], blue: [[0, 'rgba(200,225,255,.95)'], [0.25, 'rgba(120,170,255,.45)'], [1, 'rgba(70,120,255,0)']] }[n]);
K.glow = (x, y, r, a = 1, n = 'hot', ry = r) => { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = clamp(a, 0, 1); g.drawImage(K.sprite(n), x - r, y - ry, 2 * r, 2 * ry); g.restore(); };
// puffs rising from (x,y): n puffs, life s, rise units, drift units
K.puffs = (t, x, y, o) => { const n = o.n || 16, L = o.life || 6; g.save(); if (o.add) g.globalCompositeOperation = 'lighter'; const s = K.sprite(o.k || 'steam'); for (let i = 0; i < n; i++) { const u = t / L + i / n, c = Math.floor(u), a = u - c, h = K.hash(i * 3.1 + c * 7.7 + (o.seed || 0)), h2 = K.hash(i * 5.3 + c * 1.9); const r = lerp(o.r0 || 6, o.r1 || 40, Math.sqrt(a)); g.globalAlpha = (o.a || 0.8) * Math.min(1, a * 6) * Math.pow(1 - a, 1.2); g.drawImage(s, x + (h - 0.5) * (o.w || 8) + (o.dx || 20) * a * a + (h2 - 0.5) * r * 0.8 - r, y - (o.rise || 100) * (1 - Math.pow(1 - a, 1.6)) - r, 2 * r, 2 * r); } g.restore(); };
// ballistic sparks: speed v, spread around angle an (0 = right, -PI/2 = up)
K.sparks = (t, x, y, o) => { const n = o.n || 60, L = o.life || 1.1, G = o.G || 90; g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; for (let b = 0; b < 3; b++) { g.beginPath(); for (let i = b; i < n; i += 3) { const l = L * lerp(0.5, 1.2, K.hash(i * 1.3)), u = t / l + K.hash(i * 9.1), c = Math.floor(u), a = u - c, h = K.hash(i * 2.7 + c * 3.3), h2 = K.hash(i * 4.1 + c * 5.9), an = (o.an ?? -1.57) + (h - 0.5) * (o.sp || 2), v = (o.v || 60) * lerp(0.35, 1.1, h2), q = a * l, vx = Math.cos(an) * v, vy = Math.sin(an) * v, px = x + (h2 - 0.5) * (o.w || 0) + vx * q, py = Math.min(o.floor ?? 1e9, y + vy * q + G * q * q / 2), e = o.len || 0.045; if (a > 0.92) continue; g.moveTo(px, py); g.lineTo(px - vx * e, Math.min(o.floor ?? 1e9, py - (vy + G * q) * e)); } g.lineWidth = (o.lw || 0.8) * [1, 0.7, 1.4][b]; g.strokeStyle = ['rgba(255,214,130,.95)', 'rgba(255,170,70,.85)', 'rgba(255,246,214,.95)'][b]; g.stroke(); } g.restore(); };
// falling liquid metal: ribbon through points, bright core
K.pour = (pts, w, t = 0) => { const go = (lw, c) => { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length - 1; i++) g.quadraticCurveTo(pts[i][0], pts[i][1], (pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2); const e = pts[pts.length - 1]; g.lineTo(e[0], e[1]); g.lineWidth = lw; g.strokeStyle = c; g.stroke(); }; g.save(); g.lineCap = 'round'; go(w * 1.35, '#c8430f'); go(w, '#ff9a2e'); go(w * 0.6, '#ffd873'); go(w * 0.28, '#fffbe3'); g.setLineDash([w * 1.6, w * 2.2]); g.lineDashOffset = -t * 60; go(w * 0.3, 'rgba(255,255,255,.8)'); g.restore(); };
K.arc = (x1, y1, x2, y2, lift = 0, n = 10) => { const a = []; for (let i = 0; i <= n; i++) { const u = i / n; a.push([lerp(x1, x2, 1 - (1 - u) * (1 - u) * 0.35 - (1 - u) * 0.65), lerp(y1, y2, u * u * 0.85 + u * 0.15) - lift * 4 * u * (1 - u)]); } return a; };
// colour of glowing steel by temperature in °C
const TC = [[400, 110, 122, 138], [560, 112, 90, 92], [640, 136, 62, 48], [720, 176, 56, 28], [800, 214, 74, 26], [900, 243, 112, 34], [1000, 255, 146, 48], [1100, 255, 180, 74], [1200, 255, 208, 114], [1300, 255, 230, 160], [1450, 255, 244, 204], [1600, 255, 251, 230]];
K.heat = (c, a = 1) => { let i = 0; if (c <= TC[0][0]) i = 0; else while (i < TC.length - 2 && c > TC[i + 1][0]) i++; const p = TC[i], q = TC[i + 1], u = clamp((c - p[0]) / (q[0] - p[0]), 0, 1); return `rgba(${Math.round(lerp(p[1], q[1], u))},${Math.round(lerp(p[2], q[2], u))},${Math.round(lerp(p[3], q[3], u))},${a})`; };
K.liquid = (x, y, w, h, t = 0, seed = 0) => { g.beginPath(); g.moveTo(x, y + h); for (let i = 0; i <= 12; i++) { const u = i / 12; g.lineTo(x + w * u, y + Math.sin(u * 9 + t * 2.2 + seed) * 0.35); } g.lineTo(x + w, y + h); g.closePath(); g.fillStyle = lin(0, y, 0, y + h, [0, '#fff3c4'], [0.12, '#ffce62'], [0.6, '#ff9a30'], [1, '#e8661a']); g.fill(); };
/* ---------- registration ---------- */
W.add = (layer, x0, y0, x1, y1, fn) => W.parts.push({ layer, x0, y0, x1, y1, fn });
W.main = (x0, y0, x1, y1, fn) => W.add('main', x0, y0, x1, y1, fn);
W.front = (x0, y0, x1, y1, fn) => W.add('front', x0, y0, x1, y1, fn);
W.live = (st, x0, y0, x1, y1, fn, top = false) => W.lives.push({ st, x0, y0, x1, y1, fn, top }); // top: in front of the cut walls
W.K = K;
// a hall sliced open: dark interior (own parallax layer) behind, roof, end walls and floor slab as the cut face
W.hall = (id, x0, x1, eave, ridge, o = {}) => {
  const mid = (x0 + x1) / 2, saw = o.saw, roof = [];
  if (o.flat) roof.push([x0, eave], [x1, eave]); else if (saw) { const n = saw, w = (x1 - x0) / n; for (let i = 0; i < n; i++) roof.push([x0 + i * w, eave], [x0 + (i + 0.5) * w, ridge], [x0 + (i + 1) * w, eave]); } else roof.push([x0, eave], [mid, ridge], [x1, eave]);
  const clip = [[x0, 0], ...roof, [x1, 0]]; W.halls.push({ id, x0, x1, top: Math.min(eave, ridge ?? eave), mid, clip });
  const m = 160;
  W.add('hall:' + id, x0 - m, Math.min(eave, ridge ?? eave), x1 + m, 0, () => {
    const g = K.g, top = Math.min(eave, ridge ?? eave), a = x0 - m, b = x1 + m; g.fillStyle = lin(0, top, 0, 0, [0, '#1a2537'], [0.55, '#25324a'], [1, '#34435c']); g.fillRect(a, top, b - a, -top);
    if (K.det > 0.35) { g.beginPath(); for (let x = a; x < b; x += 5) { g.moveTo(x, top); g.lineTo(x, 0); } stroke(0.25, 'rgba(10,18,32,.55)'); }
    const wy = o.wy ?? eave * 0.82, wh = o.wh || 26; for (let x = a + 12; x < b; x += 26) { g.fillStyle = lin(0, wy, 0, wy + wh, [0, '#8ea3bd'], [1, '#c9bfae']); g.fillRect(x, wy, 19, wh); g.beginPath(); g.moveTo(x + 9.5, wy); g.lineTo(x + 9.5, wy + wh); g.moveTo(x, wy + wh / 2); g.lineTo(x + 19, wy + wh / 2); stroke(0.6, '#1a2537'); }
    const p = o.pitch || 110; for (let x = Math.ceil(a / p) * p; x < b; x += p) { K.rect(x - 5, top, 10, -top, lin(x - 5, 0, x + 5, 0, [0, '#5a6a83'], [0.2, '#3c4b64'], [0.8, '#33415a'], [1, '#1d283b']), 0.5); if (K.det > 0.4) K.lines(Array.from({ length: Math.floor(-top / 20) }, (_, i) => [x - 4, -i * 20, x + 4, -i * 20 - 20]), 0.5, '#16202f'); }
    if (o.crane) { K.rect(a, o.crane, b - a, 5, '#4a5a74', 0.6); g.fillStyle = '#8194b0'; g.fillRect(a, o.crane, b - a, 0.8); }
    if (o.gal) { K.plat(a, b, o.gal, { f: '#45546c' }); for (let x = a + 40; x < b; x += 210) K.man(x, o.gal, x % 3 ? 4 : 1, 'b'); }
    for (let x = x0 + p / 2; x < x1; x += p) K.lampCone(x, o.lamp ?? eave * 0.93, -eave * 0.75, 70, 0.1);
    if (!o.back && K.det > 0.3) { const r = K.rng(Math.round(x0) + 3), py = o.pipes ?? Math.max(eave * 0.52, -240); K.pipe([[a, py], [b, py]], 5, DP, 58); K.pipe([[a, py + 13], [b, py + 13]], 3, DP, 40); K.pipe([[a, py + 21], [b, py + 21]], 2.2, DP, 40); for (let x = a + 14; x < b; ) { const k = r(), w = 18 + r() * 26; if (k < 0.35) { const n = Math.round(w / 9); for (let i = 0; i < n; i++) { K.rect(x + i * 9, -34, 9, 29, '#46566f', 0.4); K.rect(x + i * 9 + 1.6, -30, 5.8, 4, '#2a374c', 0.2); } g.fillStyle = '#c9b77f'; g.fillRect(x + 3, -24, 1, 1); } else if (k < 0.55) { K.rect(x, -44, 14, 39, '#1b2638', 0.5); K.rect(x + 2, -58, 10, 6, '#7f9a86', 0.3); } else if (k < 0.72) { K.motor(x + 4, -20, 22, 13, DP); } else if (k < 0.84) { line(x + 8, py + 21, x + 8, -5, 4.4, '#1b2638'); line(x + 8, py + 21, x + 8, -5, 3, '#55657e'); } x += w + 16 + r() * 34; } for (let x = x0 + p; x < x1; x += p * 2) { K.ladder(x + 9, eave * 0.8, -5); } }
    g.fillStyle = '#4c5a70'; g.fillRect(a, -5, b - a, 5); if (o.back) o.back();
  });
  W.front(x0 - 14, Math.min(eave, ridge ?? eave) - 30, x1 + 14, 8, () => {
    const g = K.g; // roof girders, then the cut skin
    const pr = o.flat ? null : roof; if (pr) for (let i = 0; i < pr.length - 1; i++) { const [ax, ay] = pr[i], [bx, by] = pr[i + 1]; g.beginPath(); const n = Math.max(4, Math.round((bx - ax) / 28)); g.moveTo(ax, eave + 3); g.lineTo(bx, eave + 3); for (let k = 0; k < n; k++) { const x = lerp(ax, bx, k / n), y = lerp(ay, by, k / n), x2 = lerp(ax, bx, (k + 1) / n); g.moveTo(x, y); g.lineTo(x, eave + 3); g.lineTo(x2, lerp(ay, by, (k + 1) / n)); } stroke(1, '#54647e'); }
    else { K.truss(x0, eave + 2, x1, eave + 2, 14, Math.round((x1 - x0) / 16), 0.8, '#54647e'); }
    const rf = roof.map(([x, y], i) => [i === 0 ? x - 3 : i === roof.length - 1 ? x + 3 : x, y - 3]), op = o.open || '', sk = [...(op.includes('l') ? [] : [[x0 - 3, 0]]), ...rf, ...(op.includes('r') ? [] : [[x1 + 3, 0]])]; P(sk, false); stroke(7, INK); stroke(4.6, '#8d9bad'); g.save(); g.setLineDash([1, 3]); P(sk, false); stroke(4, '#66758a'); g.restore();
    if (!o.novent) { const vx = o.flat ? [x0 + (x1 - x0) * 0.3, x0 + (x1 - x0) * 0.7] : saw ? [] : [mid]; for (const v of vx) { const y = (o.flat ? eave : ridge) - 5; K.poly([[v - 26, y], [v - 26, y - 11], [v - 20, y - 16], [v + 20, y - 16], [v + 26, y - 11], [v + 26, y]], '#8d9bad', 1); g.beginPath(); for (let k = 0; k < 4; k++) { g.moveTo(v - 25, y - 2.5 - k * 2.4); g.lineTo(v + 25, y - 2.5 - k * 2.4); } stroke(0.4); } }
  });
};
})();
