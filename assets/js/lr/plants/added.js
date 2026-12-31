import { KC, KINDS } from './pal70.js';
export default async function (el, K) {
  const D = await K.json('70_added.json'), C = KC(K), A = ['China', 'EU', 'United States', 'India'], Y = Object.keys(D.areas.China), ord = [0, 1, 2, 3, 4, 7, 5, 6];
  let sel = 'all', yi = Y.length - 1; const box = K.h('div', {}), out = K.readout();
  const opts = [['all', 'All'], ['6', 'Solar'], ['5', 'Wind'], ['0', 'Coal'], ['1', 'Gas'], ['3', 'Nuclear'], ['4', 'Hydro']];
  el.append(K.row(K.seg(opts, (v) => { sel = v; draw(box.clientWidth); }, { label: 'Kind' })), box, out, K.h('div', { class: 'lr-key' }, ord.map((i) => K.h('span', {}, K.h('i', { style: { background: C[KINDS[i][0]] } }), KINDS[i][1]))));
  const use = () => (sel === 'all' ? ord : [+sel]), net = (a, y) => use().reduce((t, i) => t + D.areas[a][y][i], 0);
  function draw(w) {
    if (!w) return; const n = w < 620, cols = n ? 2 : 4, gap = 12, L = 40, cw = (w - L - gap * (cols - 1)) / cols, ph = n ? 215 : 300, H = (n ? 2 : 1) * (ph + 46);
    let hi = 0, lo = 0; A.forEach((a) => Y.forEach((y) => { let p = 0, m = 0; use().forEach((i) => { const v = D.areas[a][y][i]; v > 0 ? (p += v) : (m += v); }); hi = Math.max(hi, p); lo = Math.min(lo, m); }));
    const step = [1, 2, 5, 10, 20, 50, 100, 200].find((q) => (hi - lo) / q <= 6), g = K.s('svg', { viewBox: `0 0 ${w} ${H}`, width: '100%', role: 'img', 'aria-label': 'Net capacity added per year' }); hi *= 1.05;
    A.forEach((a, q) => { const x0 = L + (q % cols) * (cw + gap), y0 = Math.floor(q / cols) * (ph + 46) + 26, sy = (v) => y0 + ((hi - v) / (hi - lo)) * ph, bw = cw / Y.length;
      g.append(K.txt(x0, y0 - 13, a, { size: 14, w: 700 }));
      for (let v = Math.ceil(lo / step) * step; v <= hi; v += step) { g.append(K.s('line', { x1: x0, x2: x0 + cw, y1: sy(v), y2: sy(v), stroke: v === 0 ? K.c.mut : K.c.line })); if (q % cols === 0) g.append(K.txt(L - 6, sy(v), v, { a: 'end', size: 12, c: K.c.mut })); }
      Y.forEach((y, j) => { let p = 0, m = 0; use().forEach((i) => { const v = D.areas[a][y][i]; if (!v) return; const t = v > 0 ? p + v : m; g.append(K.s('rect', { x: x0 + j * bw + bw * 0.1, y: sy(t), width: bw * 0.8, height: Math.max(0.4, (Math.abs(v) / (hi - lo)) * ph), fill: C[KINDS[i][0]], opacity: j === yi ? 1 : 0.72 })); v > 0 ? (p += v) : (m += v); });
        const hit = K.s('rect', { x: x0 + j * bw, y: y0, width: bw, height: ph, fill: 'transparent' }); hit.addEventListener('pointerdown', () => { yi = j; draw(w); }); hit.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && yi !== j) { yi = j; say(); } }); g.append(hit); });
      g.append(K.txt(x0, y0 + ph + 13, Y[0], { size: 12, c: K.c.mut }), K.txt(x0 + cw, y0 + ph + 13, Y[Y.length - 1], { a: 'end', size: 12, c: K.c.mut })); });
    box.replaceChildren(K.h('div', { class: 'lr-unit' }, 'Net change of capacity in gigawatts a year'), g); say();
  }
  const say = () => out.set([['Year', Y[yi]], ...A.map((a) => [a, `${net(a, Y[yi]).toFixed(0).replace('-', '−')} GW`])]);
  K.fit(box, draw);
}
