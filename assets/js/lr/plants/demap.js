import { KC } from './pal70.js';
const N = { lignite: 'Lignite', coal: 'Hard coal', gas: 'Gas', pumped: 'Pumped storage', hydro: 'Hydro', battery: 'Battery', bio: 'Biomass, waste', other: 'Oil, other', wind: 'Wind', solar: 'Solar farms' };
export default async function (el, K) {
  const D = await K.json('70_de.json'), C = KC(K), out = K.readout(), hold = K.h('div', { style: { maxWidth: '640px', margin: '0 auto' } }); let on = new Set(['lignite', 'coal', 'wind']), nodes = [], m;
  const chips = K.chips(Object.keys(N).map((k) => [k, N[k], C[k]]), (S) => { on = S; draw(); }, { value: [...on] }), set = (a) => [...chips.children].forEach((b, i) => { const k = Object.keys(N)[i]; if (a.includes(k) !== on.has(k)) b.click(); });
  el.append(K.row(K.button('Coal', () => set(['lignite', 'coal'])), K.button('Wind and sun', () => set(['wind', 'solar'])), K.button('Gas and storage', () => set(['gas', 'pumped', 'battery']))), chips, hold, out);
  m = await K.map(hold, { fit: 'de', max: 12 });
  const F = m.W / 640;
  const put = (f, x, y, R, col, op, tip) => { const q = K.s('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: R / Math.sqrt(m.k()), fill: col, 'fill-opacity': op, stroke: '#fff', 'stroke-width': 0.5, 'vector-effect': 'non-scaling-stroke' }); q._r = R; if (tip) K.tip(q, tip); nodes.push(q); f.append(q); };
  function draw() { m.clear(); nodes = []; const f = document.createDocumentFragment(), sum = [];
    for (const k of ['wind', 'solar']) if (on.has(k)) { let t = 0; const sh = k === 'solar' ? 3 * F : 0; for (const [lo, la, mw, n] of D[k]) { t += mw; const [x, y] = m.project([lo, la]); if (mw >= 2) put(f, x + sh, y, Math.max(0.9, Math.sqrt(mw) * 0.36 * F), C[k], 0.6, `${N[k]}, this square\n${Math.round(mw).toLocaleString('en-GB')} MW, ${n.toLocaleString('en-GB')} ${k === 'wind' ? 'turbines' : 'solar farms'}`); } sum.push([N[k], t]); }
    const by = {}; for (const [lo, la, mw, k, n, u] of D.pts) { if (!on.has(k)) continue; by[k] = (by[k] || 0) + mw; const [x, y] = m.project([lo, la]); if (x < 0 || y < 0 || x > m.W || y > m.H) continue; put(f, x, y, Math.max(1.6, Math.sqrt(mw) * 0.42 * F), C[k], 0.78, `${N[k]}: ${mw.toLocaleString('en-GB')} MW\n${u === 1 ? n : `${u} units, the largest: ${n}`}`); }
    for (const k in by) sum.push([N[k], by[k]]); m.g.append(f); out.set(sum.length ? sum.map(([a, b]) => [a, (b / 1000).toFixed(1) + ' GW']) : 'Switch on a kind to see its plants.'); }
  m.onzoom((k) => nodes.forEach((q) => q.setAttribute('r', q._r / Math.sqrt(k)))); draw();
}
