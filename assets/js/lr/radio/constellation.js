import { rng, Q, bps } from './wave_util.js';
const M = [[2, 'BPSK'], [4, 'QPSK'], [16, '16-QAM'], [64, '64-QAM'], [256, '256-QAM'], [1024, '1024-QAM']];
const pop = (x) => { let n = 0; while (x) { n += x & 1; x >>= 1; } return n; }, gray = (i) => i ^ (i >> 1);
export default async function (el, K) {
  const { c, h, mix } = K; let m = 16, snr = 18, W = 0;
  const cv = h('canvas', { role: 'img', 'aria-label': 'Constellation with received symbols' }), box = h('div', { style: { display: 'flex', justifyContent: 'center' } }, cv), ro = K.readout(), sl = K.slider({ label: 'Signal above noise', min: 0, max: 42, step: 0.5, value: 18, fmt: (v) => v + ' dB', on: (v) => { snr = v; draw(); } });
  el.append(K.row(K.seg(M.map(([k, l]) => [k, l]), (v) => { m = v; draw(); }, { value: 16, label: 'Number of states' })), K.row(sl), box, ro);
  function draw() {
    if (!W) return; const S = Math.min(W, 420), dpr = Math.min(2, devicePixelRatio || 1); cv.width = cv.height = S * dpr; cv.style.width = cv.style.height = S + 'px'; const g = cv.getContext('2d'); g.scale(dpr, dpr); g.fillStyle = c.paper; g.fillRect(0, 0, S, S);
    const b = Math.log2(m), one = m === 2, L = one ? 2 : Math.sqrt(m), A = one ? 1 : Math.sqrt(3 / (2 * (m - 1))), lv = (i) => (2 * i - L + 1) * A, sd = Math.sqrt(10 ** (-snr / 10) / 2), P = (x) => S / 2 + x * S * 0.36, dec = (v) => Math.max(0, Math.min(L - 1, Math.round((v / A + L - 1) / 2)));
    g.strokeStyle = c.line; g.lineWidth = 1; g.beginPath(); for (let i = 1; i < L; i++) { const p = P((2 * i - L) * A); g.moveTo(p, 0); g.lineTo(p, S); if (!one) { g.moveTo(0, p); g.lineTo(S, p); } } g.stroke();
    const r = rng(42), T = 30000, show = m >= 256 ? 5000 : 2000; let err = 0, ok = [], bad = [];
    for (let k = 0; k < T; k++) { const i = Math.floor(r.u() * L), j = one ? 0 : Math.floor(r.u() * L), x = lv(i) + sd * r.g(), y = (one ? 0 : lv(j)) + sd * r.g(), di = dec(x), dj = one ? 0 : dec(y), e = pop(gray(i) ^ gray(di)) + (one ? 0 : pop(gray(j) ^ gray(dj))); err += e; if (k < show) (e ? bad : ok).push([x, y]); }
    g.globalAlpha = 0.5; const dot = m >= 256 ? 1.2 : 1.8; for (const [set, col] of [[ok, c.a], [bad, c.b]]) { g.fillStyle = col; g.globalAlpha = col === c.b ? 0.9 : 0.45; for (const [x, y] of set) { g.beginPath(); g.arc(P(x), P(-y), dot, 0, 7); g.fill(); } }
    g.globalAlpha = 1; g.fillStyle = c.ink; const pr = m >= 1024 ? 1 : m >= 256 ? 1.5 : m >= 64 ? 2.4 : 3.6; for (let i = 0; i < L; i++) for (let j = 0; j < (one ? 1 : L); j++) { g.beginPath(); g.arc(P(lv(i)), one ? P(0) : P(lv(j)), pr, 0, 7); g.fill(); }
    if (m <= 16) { g.font = `600 12.5px ${getComputedStyle(el).fontFamily}`; g.textAlign = 'center'; g.lineWidth = 3.5; g.strokeStyle = c.paper; const bin = (v, n) => v.toString(2).padStart(n, '0'); for (let i = 0; i < L; i++) for (let j = 0; j < (one ? 1 : L); j++) { const t = one ? String(i) : bin(gray(i), b / 2) + bin(gray(j), b / 2), x = P(lv(i)), y = (one ? P(0) : P(-lv(j))) - 9; g.strokeText(t, x, y); g.fillText(t, x, y); } }
    const s = 10 ** (snr / 10), th = one ? Q(Math.sqrt(2 * s)) : (4 / b) * (1 - 1 / L) * Q(Math.sqrt((3 * s) / (m - 1))), f = (p) => (p < 1e-9 ? 'practically none' : p < 1e-5 ? '1 in more than 100,000' : p > 0.2 ? `${Math.round(p * 100)} in 100` : '1 in ' + (+(1 / p).toPrecision(2)).toLocaleString('en-GB'));
    ro.set([['Bits per symbol', b], ['Rate with 20 million symbols a second', bps(b * 2e7)], ['Wrong bits, counted', err ? f(err / (T * b)) : `none in ${(T * b).toLocaleString('en-GB')}`], ['Wrong bits, formula', f(th)], ['Verdict', th < 1e-3 ? 'good, the code repairs the rest' : th < 0.03 ? 'only with strong error correction' : 'too crowded for this noise']]);
  }
  K.fit(box, (w) => { W = w; draw(); });
}
