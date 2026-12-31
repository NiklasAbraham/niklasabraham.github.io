// Two states against each other: goods, people, exports. Data: trade.json
import { EN, ORDER, GOODS } from './states.js';
export default async function (el, K) {
  const { c, s, h, txt, fmt } = K, D = await K.json('trade.json'), ix = (a) => D.S.indexOf(a); let a = 'BW', b = 'BY', W = 0;
  const opts = [...ORDER].sort((x, y) => EN[x].localeCompare(EN[y])).map((x) => [x, EN[x]]);
  const box = h('div', {}), out = K.readout(), top = h('div', {});
  const ctl = () => top.replaceChildren(K.row(K.select(opts, (v) => { if (v === b) b = a; a = v; ctl(); draw(); }, { value: a, label: 'First state' }), K.button('Swap', () => { [a, b] = [b, a]; ctl(); draw(); }), K.select(opts, (v) => { if (v === a) a = b; b = v; ctl(); draw(); }, { value: b, label: 'Second state' })));
  ctl(); el.append(top, box, out);
  const L = (k, x, y) => D.lorry[k][ix(x)][ix(y)], P = (x, y) => (D.people[x] ? D.people[x][ix(y)] : null);
  function draw() {
    const groups = [['Tonnes by means of transport, million', [['By lorry', L('all', a, b), L('all', b, a)], ['By train (2020)', D.rail[ix(a)][ix(b)], D.rail[ix(b)][ix(a)]], ['By barge', D.ship[ix(a)][ix(b)], D.ship[ix(b)][ix(a)]]]], ['What the lorries carry, million tonnes', GOODS.slice(0, 9).map(([k, n]) => [n, L(k, a, b), L(k, b, a)]).filter((r, i) => i < 6 || r[1] || r[2])], ['People who live in one and work in the other, thousand', [['Commuters', P(a, b), P(b, a)]]]];
    const n = W < 620, mid = n ? 0 : 230, half = (W - mid) / 2, bar = half - 52, rowH = n ? 42 : 27, els = []; let y = 14;
    els.push(txt(half - 4, y, `${n ? a : EN[a]} → ${n ? b : EN[b]}`, { a: 'end', size: 14, w: 700, c: c.a }), txt(half + mid + 4, y, `${n ? b : EN[b]} → ${n ? a : EN[a]}`, { size: 14, w: 700, c: '#9a640c' })); y += 26;
    for (const [t, rows] of groups) {
      els.push(s('line', { x1: 0, x2: W, y1: y - 9, y2: y - 9, stroke: c.line }), txt(W / 2, y + 6, t, { a: 'middle', size: n ? 12.5 : 13, c: c.mut })); y += 26; const mx = Math.max(1, ...rows.flatMap((r) => [r[1] || 0, r[2] || 0]));
      for (const [name, p, q] of rows) {
        const by = n ? y + 14 : y, f = (v) => (v === null || v === undefined ? '–' : v === 0 ? '0' : fmt(v / 1000, v < 950 ? 2 : 1)); els.push(txt(W / 2, n ? y + 2 : y + 9, name, { a: 'middle', size: 13 }));
        const w1 = (bar * (p || 0)) / mx, w2 = (bar * (q || 0)) / mx, g = n ? 2 : 0;
        els.push(s('rect', { x: half - g - w1, y: by, width: w1, height: 17, rx: 2, fill: c.a }), s('rect', { x: half + mid + g, y: by, width: w2, height: 17, rx: 2, fill: c.b }), txt(half - g - w1 - 6, by + 9, f(p), { a: 'end', size: 12.5 }), txt(half + mid + g + w2 + 6, by + 9, f(q), { size: 12.5 })); y += rowH;
      }
      y += 16;
    }
    box.replaceChildren(s('svg', { viewBox: `0 0 ${W} ${y}`, width: '100%', role: 'img', 'aria-label': `Flows between ${EN[a]} and ${EN[b]}` }, els));
    out.set([[`Exports of ${EN[a]} 2025`, fmt(D.exp25[a][0] / 1000, 1) + ' bn €'], [`Exports of ${EN[b]} 2025`, fmt(D.exp25[b][0] / 1000, 1) + ' bn €']]);
  }
  K.fit(el, (w) => { W = w; draw(); });
}
