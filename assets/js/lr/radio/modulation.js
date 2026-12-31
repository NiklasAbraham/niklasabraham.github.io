import { rng, path } from './wave_util.js';
const N = 3200, CAR = 40, BITS = [1, 0, 1, 1, 0, 0, 1, 0], TAU = 6.283185;
const voice = (t) => 0.62 * Math.sin(TAU * 1.5 * t + 0.4) + 0.38 * Math.sin(TAU * 3.7 * t + 1.1) + 0.16 * Math.sin(TAU * 6 * t);
const bit = (t) => BITS[Math.min(7, Math.floor(t * 8))];
const TEXT = {
  voice: { am: 'The height of the wave follows the voice. The receiver traces the outline, and every disturbance of the height goes into the ear.', fm: 'The height stays the same; the swings crowd together where the voice is high and spread out where it is low. The receiver ignores the height.', pm: 'The swings run ahead or fall behind in step with the voice. For speech this looks and behaves much like FM.' },
  bits: { am: 'Strong wave for 1, weak wave for 0. Simple, but fading and noise look much like a weak or strong wave.', fm: 'Fast swings for 1, slow swings for 0. The height does not matter.', pm: 'A 0 turns the wave upside down. Look for the kinks. The two states are as different as they can be, so this survives the most noise.' },
};
export default async function (el, K) {
  const { s, c, txt, mix, h } = K; let msg = 'bits', mod = 'pm', sg = 0.1, seed = 7, W = 0;
  const box = h('div'), ro = K.readout(), note = h('p', { style: { margin: '6px 0 2px', fontSize: '14.5px', color: c.ink } });
  const sl = K.slider({ label: 'Noise', min: 0, max: 5, step: 0.05, value: 0.1, fmt: (v) => (v ? `${v.toFixed(2)} × wave` : 'none'), on: (v) => { sg = v; draw(); } });
  el.append(K.row(K.seg([['bits', 'Bits 10110010'], ['voice', 'A voice']], (v) => { msg = v; draw(); }, { label: 'Message' }), K.seg([['am', 'Height (AM)'], ['fm', 'Frequency (FM)'], ['pm', 'Phase']], (v) => { mod = v; draw(); }, { value: 'pm', label: 'Method' })), K.row(sl, K.button('New noise', () => { seed++; draw(); })), note, box, ro);
  // sliding mean twice, over n samples
  const lp = (x, n) => { for (let r = 0; r < 2; r++) { const o = new Float64Array(x.length); let a = 0; const H = n >> 1, S = new Float64Array(x.length + 1); for (let i = 0; i < x.length; i++) S[i + 1] = S[i] + x[i]; for (let i = 0; i < x.length; i++) { const p = Math.max(0, i - H), q = Math.min(x.length, i + H + 1); o[i] = (S[q] - S[p]) / (q - p); } x = o; } return x; };
  function run() {
    const r = rng(seed), m = new Float64Array(N), w = new Float64Array(N); let ph = 0; const dig = msg === 'bits', dev = dig ? 10 : 14;
    for (let i = 0; i < N; i++) { const t = i / N, v = dig ? bit(t) * 2 - 1 : voice(t); m[i] = v; let a = 1, q = TAU * CAR * t; if (mod === 'am') a = dig ? (v > 0 ? 1.3 : 0.25) : 1 + 0.75 * v; else if (mod === 'fm') { ph += (TAU * dev * v) / N; q += ph; } else q += dig ? (v > 0 ? 0 : Math.PI) : 1.1 * v; w[i] = a * Math.sin(q); }
    const rec = w.map((v) => v + sg * r.g() * 1.6), I = new Float64Array(N), Qd = new Float64Array(N);
    for (let i = 0; i < N; i++) { const q = (TAU * CAR * i) / N; I[i] = 2 * rec[i] * Math.sin(q); Qd[i] = 2 * rec[i] * Math.cos(q); }
    const bw = mod === 'fm' ? 72 : dig ? 160 : 120, a = lp(I, bw), b = lp(Qd, bw); let out = new Float64Array(N);
    if (mod === 'am') for (let i = 0; i < N; i++) out[i] = dig ? (Math.hypot(a[i], b[i]) - 0.775) / 0.525 : (Math.hypot(a[i], b[i]) - 1) / 0.75;
    else if (mod === 'pm' && dig) out = a.slice(); else { let p0 = Math.atan2(b[0], a[0]), acc = p0; const P = new Float64Array(N); for (let i = 0; i < N; i++) { const p = Math.atan2(b[i], a[i]); let d = p - p0; d -= TAU * Math.round(d / TAU); acc += d; p0 = p; P[i] = acc; } if (mod === 'pm') for (let i = 0; i < N; i++) out[i] = P[i] / 1.1; else { for (let i = 1; i < N; i++) out[i] = ((P[i] - P[i - 1]) * N) / TAU / dev; out[0] = out[1]; out = lp(out, dig ? 160 : 110); } }
    const read = BITS.map((_, k) => { let z = 0; for (let i = Math.round((k + 0.15) * N / 8); i < (k + 0.85) * N / 8; i++) z += out[i]; return z > 0 ? 1 : 0; });
    let e = 0, p = 0; for (let i = 80; i < N - 80; i++) { e += (out[i] - m[i]) ** 2; p += m[i] ** 2; }
    return { m, rec, out, read, err: Math.sqrt(e / p) };
  }
  function draw() {
    if (!W) return; const q = run(), n = W < 560, dig = msg === 'bits', H = 400, x0 = 4, x1 = W - 4, X = (i) => x0 + (i / N) * (x1 - x0), rows = [62, 192, 336], lab = (y, t, col) => txt(4, y, t, { size: 13, w: 700, c: col });
    const line = (d, y, a, col, w, st = 6, lim = 1.5) => s('path', { d: path(Array.from({ length: Math.floor(N / st) }, (_, i) => [X(i * st), y - a * Math.max(-lim, Math.min(lim, d[i * st]))])), fill: 'none', stroke: col, 'stroke-width': w, 'stroke-linejoin': 'round' });
    const sv = s('svg', { viewBox: `0 0 ${W} ${H}`, width: '100%', role: 'img', 'aria-label': 'Message, wave with noise, and what the receiver reads' });
    if (dig) for (let k = 0; k <= 8; k++) sv.append(s('line', { x1: X((k * N) / 8), x2: X((k * N) / 8), y1: 34, y2: H - 28, stroke: c.line }));
    sv.append(lab(10, '1  The message', c.d), lab(118, '2  The wave as it arrives' + (sg ? ', with noise' : ''), c.a), lab(272, '3  What the receiver makes of it', c.ink));
    if (dig) BITS.forEach((b, k) => sv.append(txt(X(((k + 0.5) * N) / 8), 32, b, { a: 'middle', size: 15, w: 700, mono: true, c: c.d })));
    sv.append(line(q.m, rows[0] + (dig ? 6 : 0), dig ? 15 : 26, c.d, 2.4, 2));
    sv.append(line(q.rec, rows[1] + 4, 24, c.a, 1.3, n ? 4 : 2, 2.4), line(q.m, rows[2] - 4, dig ? 22 : 30, mix(c.d, c.paper, 0.55), 2, 2), line(q.out, rows[2] - 4, dig ? 22 : 30, c.ink, 2, 6, 1.7));
    let wrong = 0; if (dig) q.read.forEach((b, k) => { const bad = b !== BITS[k]; wrong += bad; const x = X(((k + 0.5) * N) / 8); if (bad) sv.append(s('circle', { cx: x, cy: H - 13, r: 12, fill: c.b })); sv.append(txt(x, H - 12, b, { a: 'middle', size: 15, w: 700, mono: true, c: bad ? c.paper : c.ink })); });
    box.replaceChildren(sv); note.textContent = TEXT[msg][mod];
    ro.set(dig ? [['Bits read wrongly', `${wrong} of 8`], ['Curve', q.err > 0.4 ? 'visibly spoilt' : 'nearly clean'], ['Message', wrong ? 'damaged' : 'arrives perfect']] : [['Disturbance left in the voice', q.err > 1.5 ? 'more than the voice itself' : Math.round(q.err * 100) + ' % of its strength'], ['You would hear', q.err < 0.12 ? 'a clear voice' : q.err < 0.35 ? 'a voice with hiss' : q.err < 0.8 ? 'a voice hard to follow' : 'mostly noise']]);
  }
  K.fit(box, (w) => { W = w; draw(); });
}
