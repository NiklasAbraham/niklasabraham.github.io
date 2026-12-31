import { KC, KINDS } from './pal70.js';
export default async function (el, K) {
  const D = await K.json('70_world.json'), C = KC(K); let on = new Set(['coal', 'nuclear', 'hydro']), min = 300, m = null, reg = 'world', run = 0;
  const out = K.readout(), hold = K.h('div', {}), chips = K.chips(KINDS.map(([k, n]) => [k, n, C[k]]), (S) => { on = S; draw(); }, { value: [...on] });
  el.append(K.row(K.seg([['world', 'World'], ['europe', 'Europe']], (v) => { reg = v; load(); }, { label: 'Region' }), K.slider({ label: 'Smallest plant shown', min: 80, max: 3000, step: 20, value: min, fmt: (v) => v.toLocaleString('en-GB') + ' MW', on: (v) => { min = v; draw(); } })), chips, hold, out);
  let nodes = [];
  function draw() { if (!m) return; const z = m.k(), F = Math.sqrt(m.W) / (reg === 'world' ? 700 : 300) ; m.clear(); nodes = []; let n = 0, gw = 0; const [W, H] = [m.W, m.H], f = document.createDocumentFragment();
    for (const r of D.rows) { if (r[2] < min) break; const k = KINDS[r[3]][0]; if (!on.has(k)) continue; const [x, y] = m.project([r[0] / 100, r[1] / 100]); if (x < 0 || y < 0 || x > W || y > H) continue; n++; gw += r[2] / 1000; const R = Math.max(1.1, Math.sqrt(r[2]) * F * 2.4), q = K.s('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: R / Math.sqrt(z), fill: C[k], 'fill-opacity': 0.62, stroke: '#fff', 'stroke-width': 0.4, 'vector-effect': 'non-scaling-stroke' }); q._r = R; K.tip(q, `${r[4] || 'Power plant'}\n${KINDS[r[3]][1]}, ${r[2].toLocaleString('en-GB')} MW`); nodes.push(q); f.append(q); }
    m.g.append(f); out.set([['Plants shown', n.toLocaleString('en-GB')], ['Together', Math.round(gw).toLocaleString('en-GB') + ' GW'], ['State', '2021']]); }
  async function load() { const id = ++run; hold.replaceChildren(); const t = await K.map(hold, { fit: reg, max: 14 }); if (id !== run) { t.box.remove(); return; } m = t; m.onzoom((k) => nodes.forEach((q) => q.setAttribute('r', q._r / Math.sqrt(k)))); draw(); }
  await load();
}
