// Exports by state and by customer. States: trade.json; customers: IHK / StMWi, January to September 2026, typed in below (refs ebwp, eby26)
import { EN } from './states.js';
const BW = [['United States', 24.2, 2.3], ['Switzerland', 20.3, 15.7], ['France', 14.0, 0.5], ['Netherlands', 12.7, 5.2], ['United Kingdom', 10.3, 22.3], ['Italy', 9.5, 2.6], ['China', 8.7, -15.3], ['Austria', 8.5, 1.8], ['Poland', 7.7, 3.3], ['Spain', 6.5, 6.3]];
const BY = [['United States', 19.661, -2.1], ['Austria', 14.352, 13.0], ['France', 12.706, 10.7], ['Italy', 12.177, 7.6], ['Poland', 11.409, 17.2], ['China', 9.131, -11.1], ['United Kingdom', 8.948, 0.6], ['Netherlands', 7.507, 3.7], ['Czechia', 7.086, 16.5], ['Spain', 6.601, 4.7]];
export default async function (el, K) {
  const { c, s, h, txt, fmt } = K, D = await K.json('trade.json'); let v = 's25', W = 0; const box = h('div', {});
  const st = (o) => Object.entries(o).map(([k, [x, d]]) => [EN[k], x / 1000, d]).sort((a, b) => b[1] - a[1]);
  const V = { s25: ['Exports of each state 2025, billion euros, and change on 2024', st(D.exp25)], s26: ['Exports of each state, January to September 2026, billion euros, and change on a year before', st(D.exp26)], bw: ['Customers of Baden-Württemberg, January to September 2026, billion euros, and change', BW], by: ['Customers of Bavaria, January to September 2026, billion euros, and change', BY] };
  const draw = () => {
    const [t, rows] = V[v], n = W < 560, L = n ? 0 : 200, R = 74, H = n ? 40 : 28, mx = Math.max(...rows.map((r) => r[1])), sc = (W - L - R - 58) / mx, els = [txt(W, 8, 'change', { a: 'end', size: 12.5, c: c.mut })];
    rows.forEach(([name, x, d], i) => { const y = 20 + i * H, by = n ? y + 15 : y; els.push(txt(n ? 0 : L - 10, n ? y + 6 : y + 10, name, { a: n ? 'start' : 'end', size: 13 }), s('rect', { x: L, y: by, width: x * sc, height: 19, rx: 2, fill: c.a }), txt(L + x * sc + 7, by + 10, fmt(x, 1), { size: 13, w: 600 }), txt(W, by + 10, `${d > 0 ? '+' : d < 0 ? '−' : ''}${fmt(Math.abs(d), 1)} %`, { a: 'end', size: 13, w: d < 0 ? 700 : 400, c: d < 0 ? '#9a640c' : c.ink })); });
    box.replaceChildren(h('div', { class: 'lr-unit' }, t), s('svg', { viewBox: `0 0 ${W} ${24 + rows.length * H}`, width: '100%', role: 'img', 'aria-label': t }, els));
  };
  el.append(K.row(K.seg([['s25', 'States 2025'], ['s26', 'States 2026'], ['bw', 'Customers of BW'], ['by', 'Customers of Bavaria']], (x) => { v = x; draw(); }, { value: v, label: 'View' })), box); K.fit(el, (w) => { W = w; draw(); });
}
