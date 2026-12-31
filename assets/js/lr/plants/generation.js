import { KC, KINDS } from './pal70.js';
export default async function (el, K) {
  const D = await K.json('70_gen.json'), C = KC(K), order = [0, 1, 2, 3, 4, 7, 8, 5, 6], names = Object.keys(D.areas);
  let area = 'China', mode = 'twh', yi = 0;
  const top = ['World', 'EU', 'China', 'United States', 'India', 'Germany'], rest = names.filter((n) => !top.includes(n)).sort();
  const box = K.h('div', {}), out = K.readout();
  el.append(K.row(K.select([...top, ...rest].map((n) => [n, n]), (v) => { area = v; reset(); }, { value: area, label: 'Country' }), K.seg([['twh', 'Terawatt-hours'], ['pct', 'Share']], (v) => { mode = v; draw(box.clientWidth); }, { label: 'Unit' })), box, out);
  const key = K.h('div', { class: 'lr-key' }, order.map((i) => K.h('span', {}, K.h('i', { style: { background: C[KINDS[i][0]] } }), KINDS[i][1]))); el.append(key);
  const reset = () => { yi = D.areas[area].v[0].length - 1; draw(box.clientWidth); };
  function draw(w) {
    if (!w) return; const A = D.areas[area], n = A.v[0].length, sum = (j) => A.v.reduce((t, r) => t + r[j], 0), max = mode === 'pct' ? 100 : Math.max(...A.v[0].map((_, j) => sum(j))) * 1.03;
    const H = w < 560 ? 290 : 350, L = 52, R = w - 6, T = 12, B = H - 26, X = (j) => L + (j / (n - 1)) * (R - L), Y = (v) => B - (v / max) * (B - T);
    let st = 10 ** Math.floor(Math.log10(max / 4)); st = [1, 2, 2.5, 5, 10].map((m) => m * st).find((v) => max / v <= 5.5);
    const g = K.s('svg', { viewBox: `0 0 ${w} ${H}`, width: '100%', role: 'img', 'aria-label': `Electricity generation of ${area} by kind since 2000` }), low = Array(n).fill(0);
    for (let v = 0; v <= max; v += st) g.append(K.s('line', { x1: L, x2: R, y1: Y(v), y2: Y(v), stroke: K.c.line }), K.txt(L - 7, Y(v), K.fmt ? K.fmt(v) : v.toLocaleString('en-GB'), { a: 'end', size: 12, c: K.c.mut }));
    order.forEach((i) => { const f = (j) => A.v[i][j] * (mode === 'pct' ? 100 / (sum(j) || 1) : 1), lo = low.slice(); for (let j = 0; j < n; j++) low[j] += f(j); let d = 'M'; for (let j = 0; j < n; j++) d += X(j).toFixed(1) + ' ' + Y(low[j]).toFixed(1) + 'L'; for (let j = n - 1; j >= 0; j--) d += X(j).toFixed(1) + ' ' + Y(lo[j]).toFixed(1) + (j ? 'L' : 'Z'); g.append(K.s('path', { d, fill: C[KINDS[i][0]], stroke: '#fff', 'stroke-width': 0.5 })); });
    for (let j = 0; j < n; j += w < 560 ? 10 : 5) g.append(K.txt(X(j), B + 15, String(A.y0 + j), { a: j === 0 ? 'start' : j > n - 3 ? 'end' : 'middle', size: 12, c: K.c.mut }));
    const cur = K.s('line', { y1: T, y2: B, stroke: K.c.ink, 'stroke-width': 1.4 }), hit = K.s('rect', { x: L, y: T, width: R - L, height: B - T, fill: 'transparent' }); g.append(cur, hit);
    const at = (j) => { yi = Math.max(0, Math.min(n - 1, j)); cur.setAttribute('x1', X(yi)); cur.setAttribute('x2', X(yi)); const t = sum(yi), r = KINDS.map((k, i) => [k[1], A.v[i][yi]]).sort((a, b) => b[1] - a[1]).slice(0, 4); out.set([[`${area}, ${A.y0 + yi}`, Math.round(t).toLocaleString('en-GB') + ' TWh'], ...r.map(([k, v]) => [k, `${Math.round((v / t) * 100)} %`])]); };
    const mv = (e) => { const q = g.getBoundingClientRect(); at(Math.round((((e.clientX - q.left) * w) / q.width - L) / (R - L) * (n - 1))); }; hit.addEventListener('pointermove', mv); hit.addEventListener('pointerdown', mv);
    box.replaceChildren(K.h('div', { class: 'lr-unit' }, mode === 'pct' ? 'Share of generation in per cent' : 'Generation in terawatt-hours a year'), g); at(yi);
  }
  yi = 25; K.fit(box, draw);
}
