// Loading a web page: waiting for round trips against waiting for bits. One connection, TLS 1.3, start window of 10 packets that doubles each round (RFC 6928), two rounds in which the page discovers further files (assumption). 2.36 MB = median mobile home page, July 2025 (HTTP Archive). Own calculation.
export const load = (mbit, rtt, sleep) => { // seconds
  const B = 2.362e6, bps = mbit * 1e6, r = rtt / 1000, parts = []; if (sleep) parts.push(['Waking the radio', 0.6, 'w']);
  parts.push(['Name of the site', r, 'r'], ['Hello', r, 'r'], ['Keys', r, 'r'], ['First request', r, 'r']);
  let win = 14600, sent = 0, t = 0; const cap = (bps / 8) * r; while (sent < B) { if (win >= cap) { t += ((B - sent) * 8) / bps; sent = B; } else { const q = Math.min(win, B - sent); sent += q; t += sent >= B ? (q * 8) / bps : r; win *= 2; } }
  const pure = (B * 8) / bps; parts.push(['Further files found', 2 * r, 'r'], ['Speeding up', Math.max(0, t - pure), 'r'], ['The bits themselves', pure, 'b']); return { parts, total: parts.reduce((a, p) => a + p[1], 0) };
};
export default function (el, K) {
  const { c, s, h, txt } = K, stage = h('div', {}), out = K.readout(), st = { m: 71, r: 40, z: 0 }; let W = 0;
  const sm = K.slider({ label: 'Speed', min: 0, max: 2.7, step: 0.01, value: Math.log10(71), fmt: (v) => { const m = 10 ** v; return (m < 10 ? m.toFixed(1) : Math.round(m)) + ' Mbit/s'; }, on: (v) => { st.m = 10 ** v; draw(); } }), sr = K.slider({ label: 'Round trip', min: 10, max: 300, step: 5, value: 40, fmt: (v) => v + ' ms', on: (v) => { st.r = v; draw(); } }), sz = K.seg([[0, 'Phone awake'], [1, 'Asleep']], (k) => { st.z = +k; draw(); }, { value: 0, label: 'State of the phone' });
  el.append(stage, K.row(sz, sm, sr), out);
  function draw() { if (!W) return; const w = W, n = w < 560, q = load(st.m, st.r, st.z), P = q.parts, mx = [0.5, 1, 2, 3, 5, 8, 12, 20, 30].find((v) => v >= q.total) || Math.ceil(q.total), L = n ? 4 : 138, g = n ? 35 : 24, R = w - (n ? 8 : 64), H = P.length * g + 62, X = (v) => L + (v / mx) * (R - L), sv = s('svg', { viewBox: `0 0 ${w} ${H}`, width: '100%', role: 'img', 'aria-label': 'Time for each part of loading a page' });
    K.nice(0, mx, n ? 4 : 6).forEach((v) => sv.append(s('line', { x1: X(v), x2: X(v), y1: 2, y2: P.length * g + 4, stroke: c.line }), txt(X(v), P.length * g + 15, +v.toFixed(2) + ' s', { a: v ? 'middle' : 'start', size: 12, c: c.mut }))); let t = 0;
    P.forEach(([name, d, k], i) => { const y = i * g + (n ? 17 : 4), col = k === 'b' ? c.a : k === 'w' ? c.d : c.b, lb = Math.round(d * 1000) + ' ms', wd = Math.max(1.5, X(t + d) - X(t)), right = X(t) + wd + 52 < w; sv.append(txt(n ? 2 : L - 9, n ? y - 8 : y + 8, name, { a: n ? 'start' : 'end', size: 13 }), s('rect', { x: X(t), y, width: wd, height: 16, rx: 2, fill: col }), txt(right ? X(t) + wd + 6 : X(t) - 6, y + 8, lb, { size: 12.5, c: c.mut, a: right ? 'start' : 'end', halo: true })); t += d; });
    sv.append(txt(L, H - 14, `On the screen after ${q.total.toFixed(1)} seconds`, { size: 15, w: 700 })); stage.replaceChildren(sv);
    const a = q.total - load(st.m * 2, st.r, st.z).total, b = q.total - load(st.m, st.r / 2, st.z).total, f = (v) => (v < 0.095 ? Math.round(v * 1000) + ' ms' : v.toFixed(2) + ' s'); out.set([['Waiting for answers', Math.round((1 - P[P.length - 1][1] / q.total) * 100) + ' %'], ['Twice the speed saves', f(a)], ['Half the round trip saves', f(b)]]); }
  K.fit(stage, (w) => { W = w; draw(); });
}
