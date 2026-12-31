// large firms by state: the statistical office against the graph
const N = { BW: 'Baden-Württemberg', BY: 'Bavaria', BE: 'Berlin', BB: 'Brandenburg', HB: 'Bremen', HH: 'Hamburg', HE: 'Hesse', MV: 'Mecklenburg-Western Pomerania', NI: 'Lower Saxony', NW: 'North Rhine-Westphalia', RP: 'Rhineland-Palatinate', SL: 'Saarland', SN: 'Saxony', ST: 'Saxony-Anhalt', SH: 'Schleswig-Holstein', TH: 'Thuringia' };
export default async function (el, K) {
  const { c, mix, txt } = K, [D, G] = await Promise.all([K.json('a_destatis.json'), K.json('graph-numbers.json')]);
  const V = { real: (k) => D.large[k], rate: (k) => (D.large[k] / D.all[k]) * 1000, graph: (k) => G.states[k][0], share: (k) => (G.states[k][0] / D.large[k]) * 100 };
  const F = { real: (v) => K.fmt(v), rate: (v) => K.fmt(v, 1), graph: (v) => K.fmt(v), share: (v) => K.fmt(v, 1) + ' %' };
  const T = { real: 'Legal entities with 250 or more employees and their seat in the state, 2024: 18,632 in all.', rate: 'Of 1,000 legal entities in the state, how many have 250 or more employees, 2024.', graph: `Companies and groups in the graph with 250 or more employees, by seat: ${K.fmt(G.ge250)} with a known size and state.`, share: 'The second number as a share of the first. The two do not count quite the same thing, so read it as a rough guide.' };
  let m = 'real'; const note = K.readout(), box = K.h('div', {});
  el.append(K.row(K.seg([['real', 'In reality'], ['rate', 'Per 1,000 firms'], ['graph', 'In the graph'], ['share', 'Covered']], (k) => { m = k; paint(); }, { label: 'Measure' })), box, note);
  const M = await K.map(box, { fit: 'de', zoom: false, tip: (id) => { const k = String(id).slice(-2); return `${N[k] || id}\n${K.fmt(D.large[k])} large legal entities in 2024\n${G.states[k][0]} in the graph`; } });
  const key = (id) => String(id).replace('DE-', '').slice(-2), at = { BW: [9.05, 48.55], BY: [11.5, 48.95], BE: [13.4, 52.52], BB: [13.75, 51.95], HB: [8.6, 53.12], HH: [10.05, 53.6], HE: [9.0, 50.6], MV: [12.6, 53.75], NI: [9.35, 52.7], NW: [7.55, 51.5], RP: [7.35, 49.95], SL: [6.95, 49.38], SN: [13.3, 51.05], ST: [11.7, 51.95], SH: [9.75, 54.3], TH: [11.0, 50.9] };
  function paint() {
    const v = V[m], mx = Math.max(...Object.keys(N).map(v)), sz = M.W < 520 ? 12 : 13.5; M.clear();
    for (const id in M.shapes) { const k = key(id); if (N[k]) M.shapes[id].setAttribute('fill', mix('#e6f1ec', c.a, Math.sqrt(v(k) / mx) * 0.75)); }
    for (const k in at) { const [x, y] = M.project(at[k]); M.g.append(txt(x, y, F[m](v(k)), { a: 'middle', size: sz, w: 600, halo: true, c: c.ink })); }
    M.g.style.pointerEvents = 'none'; note.set(T[m]);
  }
  paint();
}
/** one row of legal entities, one of the people in them, by size class */
export async function classes(el, K) {
  const { c, mix } = K;
  K.chart.stack(el, { unit: 'Germany 2025, share of each size class in per cent', share: true, fmt: (v) => K.fmt(v, 1), parts: [{ key: 'a', name: 'under 10 employees', c: mix(c.a, '#ffffff', 0.78) }, { key: 'b', name: '10 to 49', c: mix(c.a, '#ffffff', 0.55) }, { key: 'd', name: '50 to 249', c: mix(c.a, '#ffffff', 0.25) }, { key: 'e', name: '250 and more', c: c.b }],
    rows: [{ name: '3.43 million legal entities', values: { a: 84.5, b: 12.5, d: 2.5, e: 0.5 } }, { name: '40.1 million employees', values: { a: 13.9, b: 21.8, d: 21.0, e: 43.3 } }] });
}
/** GLEIF: why most entities name no parent */
export async function gleif(el, K) {
  const { c } = K;
  K.chart.bars(el, { unit: 'Reason given instead of an ultimate parent, active German companies with an LEI, 31 December 2026', fmt: (v) => K.fmt(v), rows: [
    { name: 'No person known who controls it', value: 141012, c: c.mut }, { name: 'Controlled by natural persons', value: 42273, c: c.mut }, { name: 'Parent draws up no group accounts', value: 31147, c: c.mut }, { name: 'Names its ultimate parent', value: 7503, c: c.a }, { name: 'Parent has no LEI', value: 3486, c: c.mut }, { name: 'Not public', value: 3003, c: c.mut }] });
}
