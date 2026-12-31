export default async function (el, K) {
  const { s, h, c, mix, txt } = K, E = 210000, al = 1.15e-5, A = 7650; let T = 60, N = 23;
  const box = h('div', {}), out = K.readout(), sT = K.slider({ label: 'Rail temperature', min: -30, max: 70, step: 1, value: T, fmt: (v) => v + ' °C', on: (v) => { T = v; go(); } }), sN = K.slider({ label: 'Fixed at', min: 0, max: 40, step: 1, value: N, fmt: (v) => v + ' °C', on: (v) => { N = v; go(); } });
  let go = () => {}; const seg = K.seg([['s', 'Hot summer day'], ['n', 'Neutral'], ['w', 'Winter night']], (k) => { T = k === 's' ? 60 : k === 'n' ? N : -20; sT.set(T, true); go(); });
  el.append(K.row(seg), K.row(sT, sN), box, out);
  K.fit(box, (w) => {
    const n = w < 560, H = n ? 252 : 274, sv = s('svg', { viewBox: `0 0 ${w} ${H}`, width: '100%', role: 'img', 'aria-label': 'Track under heat or cold', style: 'display:block' }), L = 14, R = w - 14, mid = n ? 92 : 100, gau = n ? 44 : 56, g = s('g', {}), b = s('g', {}); sv.append(g, b); box.replaceChildren(sv);
    go = () => {
      const dT = T - N, sig = E * al * dT, F = (sig * A) / 1000, hot = dT > 0, amp = dT > 25 ? Math.min(1, (dT - 25) / 25) * (n ? 20 : 30) : 0, X = (u) => L + (R - L) * u, bend = (u) => { const q = (u - 0.5) / 0.2; return Math.abs(q) < 1 ? amp * Math.sin(q * Math.PI * 1.5 + Math.PI / 2) * (1 - q * q) : 0; }, col = Math.abs(dT) < 1 ? '#8b949e' : mix('#aeb4ba', hot ? c.a : c.b, Math.min(1, Math.abs(dT) / 45)), kids = [];
      kids.push(s('rect', { x: 0, y: mid - gau, width: w, height: gau * 2, fill: mix(c.soft, '#b9b4b1', 0.45), rx: 4 }));
      const M = n ? 17 : 34; for (let i = 0; i < M; i++) { const u = (i + 0.5) / M, y = mid + bend(u); kids.push(s('rect', { x: X(u) - (n ? 3.5 : 4), y: y - gau * 0.86, width: n ? 7 : 8, height: gau * 1.72, fill: '#e4e1dd', stroke: '#a8a29d', 'stroke-width': 0.7 })); }
      for (const d of [-1, 1]) { let q = ''; for (let i = 0; i <= 120; i++) { const u = i / 120; q += (i ? 'L' : 'M') + X(u).toFixed(1) + ' ' + (mid + d * gau * 0.5 + bend(u)).toFixed(1); } kids.push(s('path', { d: q, fill: 'none', stroke: mix(c.ink, col, 0.35), 'stroke-width': 7.5 }), s('path', { d: q, fill: 'none', stroke: col, 'stroke-width': 4.5 })); }
      const m = Math.min(1, Math.abs(dT) / 45), len = (n ? 34 : 70) * m; if (len > 3) [0, 1].forEach((i) => { const x = i ? R - 8 : L + 8, dir = (i ? -1 : 1) * (hot ? 1 : -1), x0 = hot ? x : x + (i ? -1 : 1) * len, x1 = x0 + dir * len; kids.push(s('path', { d: `M${x0} ${mid}H${x1}m${-dir * 9} -7l${dir * 9} 7l${-dir * 9} 7`, fill: 'none', stroke: hot ? c.a : c.b, 'stroke-width': 4, 'stroke-linejoin': 'round' })); });
      kids.push(txt(w / 2, 16, Math.abs(dT) < 1 ? 'no force: the rail rests' : hot ? (dT > 33 ? 'the rail pushes: danger of a buckle' : 'the rail pushes') : 'the rail pulls: a crack could open', { a: 'middle', size: 14, w: 600, c: Math.abs(dT) < 1 ? c.ink : hot ? c.a : c.b })); g.replaceChildren(...kids);
      // scale of stress against what the steel can bear
      const y = mid + gau + 58, sx = (v) => L + ((v + 160) / 320) * (R - L), t = [txt(L, y - 26, 'Stress in the rail, N/mm² (R260 steel tears at about 880)', { size: n ? 11.6 : 13, c: c.mut }), s('rect', { x: L, y, width: R - L, height: 16, fill: c.soft, stroke: c.line })]; t.push(s('rect', { x: Math.min(sx(0), sx(sig)), y, width: Math.max(1, Math.abs(sx(sig) - sx(0))), height: 16, fill: hot ? c.a : c.b })); [-150, -100, -50, 0, 50, 100, 150].forEach((v) => t.push(s('line', { x1: sx(v), x2: sx(v), y1: y + 16, y2: y + 21, stroke: c.mut }), txt(sx(v), y + 31, String(v).replace('-', '−'), { a: 'middle', size: 12, c: c.mut })));
      t.push(txt(sx(-155), y + 54, 'pull (tension)', { size: 12.5, c: c.b, w: 600 }), txt(sx(155), y + 54, 'push (compression)', { size: 12.5, a: 'end', c: c.a, w: 600 })); b.replaceChildren(...t);
      const f = (v, d) => K.fmt(Math.abs(v), d); out.set([['Difference', (dT > 0 ? '+' : dT < 0 ? '−' : '') + Math.abs(dT) + ' °C'], ['Stress', f(sig, 0) + ' N/mm²'], ['Force, both rails', f(2 * F, 0) + ' kN'], ['As a weight', f((2 * F) / 9.81, 0) + ' t'], ['A free 120 m rail would change by', f(al * dT * 120000, 0) + ' mm']]);
    }; go();
  });
}
