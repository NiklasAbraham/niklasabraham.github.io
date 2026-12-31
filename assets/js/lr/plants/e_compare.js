// Choose up to three plant kinds, compare seven measures. Sources in the caption and in notes/50.md.
// full use %, cost ct/kWh, CO2 g/kWh (IPCC median, min, max), land ha per TWh a year (Lovering), life years, electric efficiency
const P = {
  lignite: { n: 'Lignite', uses: 'Brown coal', out: 'AC', size: '800–1,000 MW per site', cf: [49, 72], cost: [15.1, 25.7], co2: [820, 740, 910], land: 1000, life: [40, 40], eff: 38, start: '4–6 h hot, 8–10 h cold', good: 'steady power, fuel in the yard, heavy spinning mass', bad: 'most CO2, slow to start' },
  coal: { n: 'Hard coal', uses: 'Hard coal', out: 'AC', size: '600–800 MW per site', cf: [34, 59], cost: [17.3, 29.3], co2: [820, 740, 910], land: 1000, life: [30, 30], eff: 39, start: '2.5–3 h hot, 5–10 h cold', good: 'fuel can be piled up, heavy spinning mass', bad: 'most CO2, slow to start' },
  ccgt: { n: 'Gas, combined cycle', uses: 'Natural gas', out: 'AC', size: '400–600 MW per site', cf: [34, 72], cost: [10.9, 18.1], co2: [490, 410, 650], land: 410, life: [30, 30], eff: 60, start: '1–1.5 h hot, 3–4 h cold', good: 'best use of fuel, fills long gaps', bad: 'CO2, imported fuel' },
  gt: { n: 'Gas turbine alone', uses: 'Natural gas', out: 'AC', size: '200 MW', cf: [6, 34], cost: [15.4, 32.6], co2: null, land: 410, life: [30, 30], eff: 40, start: '5–11 minutes', good: 'there within minutes, small', bad: 'wastes more than half of the fuel' },
  nuclear: { n: 'Nuclear', uses: 'Uranium', out: 'AC', size: '1,200 MW', cf: [91, 91], cost: [13.6, 49], co2: [12, 3.7, 110], land: 7.1, life: [45, 45], eff: 35, start: 'more than 12 hours', good: 'little CO2, least land, runs nearly always', bad: 'dear and slow to build, waste' },
  hydro: { n: 'Water', uses: 'Falling water', out: 'AC', size: 'under 1 to 22,500 MW', cf: [43, 43], cost: [6.2, 6.2], co2: [24, 1, 2200], land: 650, life: [30, 80], eff: 90, start: 'under 10 minutes', good: 'quick, long-lived, starts after a blackout', bad: 'needs mountains and rain, drowns valleys', usd: 1 },
  onshore: { n: 'Wind on land', uses: 'Wind', out: 'AC, through an inverter', size: '2–5 MW each', cf: [36, 36], cost: [4.3, 9.2], co2: [11, 7, 56], land: 130, life: [25, 25], eff: null, start: 'only when the wind blows', good: 'cheap, strong in winter', bad: 'comes when it wants. The park itself spreads over far more land (12,000 ha)' },
  offshore: { n: 'Wind at sea', uses: 'Wind', out: 'AC, through an inverter', size: 'parks of hundreds of MW', cf: [41, 41], cost: [5.5, 10.3], co2: [12, 8, 35], land: null, life: [25, 25], eff: null, start: 'only when the wind blows', good: 'steadier and stronger wind', bad: 'dear to build and to connect' },
  solar: { n: 'Solar field', uses: 'Light', out: 'DC, then inverter', size: 'from 1 MW', cf: [16, 16], cost: [4.1, 6.9], co2: [48, 18, 180], land: 2000, life: [30, 30], eff: null, start: 'only by day', good: 'cheapest, quickly built', bad: 'no night, little winter' },
  biogas: { n: 'Biogas', uses: 'Maize, slurry', out: 'AC', size: '0.5 MW', cf: [49, 72], cost: [20.2, 32.5], co2: null, land: 58000, life: [25, 25], eff: 40, start: 'minutes (estimate)', good: 'can be stored, gives heat too', bad: 'dear; land value is for crops grown to be burnt' },
  wood: { n: 'Wood', uses: 'Wood chips', out: 'AC', size: 'from 0.5 MW', cf: [49, 72], cost: [11.5, 23.5], co2: [230, 130, 420], land: 130, life: [25, 25], eff: 33, start: 'hours (estimate)', good: 'can be stored, gives heat too', bad: 'wood is limited. Land value is for residues' },
  geo: { n: 'Geothermal', uses: 'Heat of the ground', out: 'AC', size: 'a few to some 100 MW', cf: [85, 85], cost: [8.9, 8.9], co2: [38, 6, 79], land: 45, life: null, eff: 10, start: 'hours (estimate)', good: 'steady day and night', bad: 'good places are rare', usd: 1 },
};
const M = [
  ['cost', 'Cost of a new plant', 50, (v, p) => rng(v) + (p.usd ? ' US ct/kWh (world)' : ' ct/kWh')],
  ['co2', 'CO2 over the whole life', 950, (v) => `${v[0]} g/kWh (${v[1]}–${v[2].toLocaleString('en-GB')})`],
  ['cf', 'Share of the year at full power', 100, (v) => rng(v) + ' %'],
  ['eff', 'Electric efficiency', 100, (v) => 'about ' + v + ' %'],
  ['land', 'Land (a fifth more bar = ten times more)', 1e5, (v) => v.toLocaleString('en-GB') + ' ha per TWh a year'],
  ['life', 'Lifetime', 80, (v) => rng(v) + ' years'],
];
const rng = (v) => (v[0] === v[1] ? `${v[0]}` : `${v[0]}–${v[1]}`);
export default async function (el, K) {
  const { h, s, c } = K, col = [c.a, c.b, c.d]; let sel = ['nuclear', 'onshore', 'ccgt'];
  const pick = h('div', { class: 'lr-chips', role: 'group', 'aria-label': 'Plant kinds, up to three' }), out = h('div', {});
  const btn = Object.entries(P).map(([k, p]) => { const b = h('button', { type: 'button', onclick: () => { if (sel.includes(k)) { if (sel.length > 1) sel = sel.filter((x) => x !== k); } else { sel = [...sel, k].slice(-3); } draw(); } }, p.n); b._k = k; pick.append(b); return b; });
  el.append(h('p', { style: { margin: '0 0 8px', fontSize: '14px', color: c.mut } }, 'Choose up to three. A fourth replaces the one you chose first.'), pick, out);
  function draw() {
    btn.forEach((b) => { const i = sel.indexOf(b._k); b.classList.toggle('on', i >= 0); b.setAttribute('aria-pressed', i >= 0); b.style.boxShadow = i >= 0 ? `inset 0 -3px 0 ${col[i]}` : ''; });
    const w = el.clientWidth, n = w < 640;
    const head = h('div', { style: { display: 'grid', gridTemplateColumns: n ? '1fr' : `repeat(${sel.length},1fr)`, gap: '12px 22px', margin: '16px 0 18px' } }, sel.map((k, i) => { const p = P[k], li = (a, b) => h('div', { style: { fontSize: '13.5px', lineHeight: 1.45 } }, h('span', { style: { color: c.mut } }, a + ' '), b);
      return h('div', { style: { borderTop: `3px solid ${col[i]}`, paddingTop: '8px' } }, h('b', { style: { fontSize: '16px' } }, p.n), li('Uses:', p.uses), li('Gives:', p.out), li('Size:', p.size), li('Start:', p.start), li('Good:', p.good), li('Weak:', p.bad)); }));
    const bars = h('div', { style: { display: 'grid', gridTemplateColumns: n ? '1fr' : '1fr 1fr', gap: '16px 32px' } }, M.map(([key, name, max, f]) => h('div', {}, h('div', { style: { fontWeight: 600, fontSize: '14px', marginBottom: '4px' } }, name), sel.map((k, i) => {
      const p = P[k], v = p[key], W = 300, a = Array.isArray(v), x = (q) => Math.max(3, Math.min(W, key === 'land' ? (Math.log10(q) / 5) * W : (q / max) * W)), point = !a || v[0] === v[1];
      const sv = s('svg', { viewBox: `0 0 ${W} 12`, preserveAspectRatio: 'none', width: '100%', height: 12, style: 'display:block' }, s('rect', { width: W, height: 12, fill: c.soft }));
      if (v !== null && v !== undefined) { if (key === 'co2' || point) sv.append(s('rect', { width: x(a ? v[0] : v), height: 12, fill: col[i] })); else sv.append(s('rect', { width: x(v[0]), height: 12, fill: K.mix(col[i], '#ffffff', 0.62) }), s('rect', { x: x(v[0]), width: Math.max(3, x(v[1]) - x(v[0])), height: 12, fill: col[i] })); }
      return h('div', { style: { marginBottom: '6px' } }, h('div', { style: { display: 'flex', justifyContent: 'space-between', gap: '10px', fontSize: '13px' } }, h('span', { style: { color: c.mut } }, p.n), h('span', {}, v === null || v === undefined ? (key === 'eff' ? 'no fuel to save' : 'no value in the source') : f(v, p))), sv); }))));
    out.replaceChildren(head, bars);
  }
  K.fit(el, draw);
}
