// Packets of speech and the waiting room (jitter buffer). 20 ms per packet; delay on the way = fixed part + random part (exponential tail, seeded). Losses counted over 4,000 packets. Own calculation.
const rng = (a) => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const make = (j) => { const r = rng(7), o = []; for (let i = 0; i < 4000; i++) o.push(Math.min(9 * j, -j * Math.log(1 - r() * 0.9999))); return o; };
export default function (el, K) {
  const { c, s, h, txt } = K, stage = h('div', {}), out = K.readout(), st = { j: 12, b: 20 }; let W = 0, D = make(12), x0 = 0, t0 = 0, parts = [];
  const sj = K.slider({ label: 'Uneven delay', min: 1, max: 60, step: 1, value: 12, fmt: (v) => v + ' ms', on: (v) => { st.j = v; D = make(v); draw(); } }), sb = K.slider({ label: 'Waiting room', min: 0, max: 200, step: 10, value: 20, fmt: (v) => v + ' ms', on: (v) => { st.b = v; draw(); } });
  const sg = K.seg([['n', 'Network call'], ['w', 'App, poor Wi-Fi'], ['g', 'Wait longer']], (k) => { const q = { n: [5, 40], w: [25, 40], g: [25, 120] }[k]; sj.set(q[0], 1); sb.set(q[1], 1); st.j = q[0]; st.b = q[1]; D = make(st.j); draw(); }, { value: 'n', label: 'Examples' }); st.j = 5; st.b = 40; D = make(5); sj.set(5, 1); sb.set(40, 1);
  el.append(K.row(sg), stage, K.row(sj, sb), out);
  function draw() { if (!W) return; const w = W, n = w < 560, M = n ? 13 : 24, L = 8, span = M * 20 + 160 + 120, X = (ms) => L + (ms / span) * (w - L - 10), rows = [26, 104, 182], H = 222, sv = s('svg', { viewBox: `0 0 ${w} ${H}`, width: '100%', role: 'img', 'aria-label': 'Speech packets sent, arriving and played' });
    [0, 1, 2].forEach((i) => sv.append(s('line', { x1: L, x2: w - 6, y1: rows[i] + 22, y2: rows[i] + 22, stroke: c.line })));
    const pw = Math.max(5, X(20) - X(0) - 2), fix = 40; parts = []; let gaps = 0;
    for (let i = 0; i < M; i++) { const a = i * 20, b = a + fix + D[i + 40], p = a + fix + st.b, late = b > p; if (late) gaps++; const col = late ? c.b : c.a, dim = K.mix(col, '#ffffff', 0.55);
      sv.append(s('path', { d: `M${X(a) + pw / 2} ${rows[0] + 20}L${X(b) + pw / 2} ${rows[1]}`, stroke: dim, 'stroke-width': 1.1 })); if (!late) sv.append(s('path', { d: `M${X(b) + pw / 2} ${rows[1] + 20}L${X(p) + pw / 2} ${rows[2]}`, stroke: dim, 'stroke-width': 1.1 }));
      sv.append(s('rect', { x: X(a), y: rows[0], width: pw, height: 20, rx: 1.5, fill: K.mix(c.a, '#ffffff', 0.3) }), s('rect', { x: X(b), y: rows[1], width: pw, height: 20, rx: 1.5, fill: late ? c.b : K.mix(c.a, '#ffffff', 0.3) }), late ? s('rect', { x: X(p), y: rows[2], width: pw, height: 20, rx: 1.5, fill: c.paper, stroke: c.b, 'stroke-width': 1.5, 'stroke-dasharray': '3 2' }) : s('rect', { x: X(p), y: rows[2], width: pw, height: 20, rx: 1.5, fill: c.a })); }
    ['You say', n ? 'Arrives' : 'Arrives at the other phone', 'Is played'].forEach((q, i) => sv.append(txt(w - 6, rows[i] + 10, q, { size: 12.5, c: c.mut, a: 'end', halo: true })));
    sv.append(s('path', { d: `M${X(0)} ${H - 8}H${X(fix + st.b)}M${X(0)} ${H - 12}V${H - 4}M${X(fix + st.b)} ${H - 12}V${H - 4}`, stroke: c.ink, fill: 'none', 'stroke-width': 1.2 }), txt(X(fix + st.b) + 7, H - 8, `${fix + st.b} ms later`, { size: 12.5, halo: true }));
    stage.replaceChildren(sv); const lost = D.filter((v) => v > st.b).length / D.length, tot = 60 + fix + st.b;
    out.set([['Syllables lost', lost < 0.001 ? 'under 0.1 %' : (lost * 100).toFixed(lost < 0.1 ? 1 : 0) + ' %'], ['Mouth to ear', tot + ' ms'], ['How it feels', lost > 0.1 ? 'broken, words missing' : lost > 0.02 ? 'crackling' : tot > 300 ? 'clear, but you interrupt each other' : tot > 200 ? 'clear, slightly slow' : 'clear and close']]); }
  K.fit(stage, (w) => { W = w; draw(); });
}
