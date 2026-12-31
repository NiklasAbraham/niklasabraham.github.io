// Part c: selected closings (0) and openings (1). [kind, year, place, lon, lat, who, what, jobs, job note]
const X = [
  [0, 2025, 'Saarlouis', 6.75, 49.32, 'Ford', 'Car production ended in November 2025. The plant now makes parts and components only.', 1400, 'moved to a transfer company; 840 still work there'],
  [0, 2025, 'Dresden', 13.75, 51.04, 'Volkswagen', 'Car production ended in December 2025. A research campus with the technical university is planned.', 230, 'staff at the site in December 2025'],
  [0, 2025, 'Magdeburg', 11.63, 52.08, 'Intel', 'Plan for chip plants given up in July 2025.', 3000, 'hoped-for jobs that will not come'],
  [0, 2027, 'Osnabrück', 8.05, 52.27, 'Volkswagen', 'Car production ends in 2027. A letter of intent foresees parts for missile defence, with up to 1,400 jobs kept.', 1800, 'staff today'],
  [0, 2027, 'Nauen', 12.88, 52.61, 'BSH (Bosch)', 'The washing machine plant closes on 30 June 2027.', 440, 'jobs affected'],
  [0, 2028, 'Bretten', 8.71, 49.04, 'BSH (Bosch)', 'Cookers and cooker hoods end in early 2028; a partner is being sought.', 980, 'jobs affected'],
  [0, 2027, 'Böhlen and Schkopau', 12.2, 51.3, 'Dow', 'Steam cracker, chlorine and vinyl plants close at the end of 2027.', 550, 'jobs affected'],
  [0, 2027, 'Gifhorn', 10.55, 52.48, 'Continental', 'Air supply systems for cars end by the end of 2027.', null, ''],
  [0, 2028, 'Bochum', 7.22, 51.48, 'thyssenkrupp Steel', 'One site in Bochum closes in 2028.', null, ''],
  [1, 2025, 'Unterlüß', 10.29, 52.85, 'Rheinmetall', 'Plant for up to 350,000 artillery shells a year, opened in September 2025.', 500, 'new jobs planned, at most'],
  [1, 2026, 'Irlbach-Straßkirchen', 12.73, 48.82, 'BMW', 'High-voltage batteries for the German car plants, opened on 1 October 2026.', null, ''],
  [1, 2027, 'Dresden', 13.72, 51.13, 'ESMC (TSMC, Bosch, Infineon, NXP)', 'Chips for cars and industry. Production planned for autumn 2027.', 2000, 'jobs planned in the end'],
  [1, 2027, 'Frankfurt and Offenbach', 8.75, 50.11, 'Siemens', 'Switchgear for data centres and power grids; the supplier plant in Offenbach starts in spring 2027.', 700, 'new jobs by 2030'],
];
export default async function (el, K) {
  const c = K.c, col = (k) => (k ? c.a : c.b); let f = 'all', pick = null;
  const wide = el.clientWidth > 700, out = K.seg([['all', 'Both'], ['0', 'Closing'], ['1', 'Opening']], (v) => { f = v; pick = null; paint(); }, { label: 'Show' }); el.append(K.row(out, K.key([['closing or cancelled', c.b], ['opening', c.a]])));
  const grid = K.h('div', { style: { display: 'grid', gridTemplateColumns: wide ? '0.9fr 1.1fr' : '1fr', gap: '16px', alignItems: 'start' } }), a = K.h('div', {}), b = K.h('div', {}); el.append(grid); grid.append(a, b);
  const M = await K.map(a, { fit: 'de', zoom: false, h: wide ? 540 : 400 });
  function paint() {
    const R = X.filter((x) => f === 'all' || +f === x[0]); M.clear();
    [...R].sort((p, q) => (q[7] || 0) - (p[7] || 0)).forEach((x) => { const p = M.project([x[3], x[4]]), on = pick === x; M.g.append(K.tip(K.s('circle', { cx: p[0], cy: p[1], r: 5 + Math.sqrt(x[7] || 60) / 4.5, fill: col(x[0]), 'fill-opacity': pick && !on ? 0.2 : 0.7, stroke: on ? c.ink : c.paper, 'stroke-width': on ? 2.5 : 1.2, style: 'cursor:pointer', onclick: () => { pick = on ? null : x; paint(); } }), `${x[5]}, ${x[2]}\n${x[7] ? x[7].toLocaleString('en-GB') + ' ' + x[8] : 'number of jobs not published in the source'}`)); });
    if (pick) { const p = M.project([pick[3], pick[4]]), r = p[0] > M.W * 0.55; M.g.append(K.txt(p[0] + (r ? -1 : 1) * (12 + Math.sqrt(pick[7] || 60) / 4.5), p[1], pick[2], { w: 700, halo: true, a: r ? 'end' : 'start' })); }
    b.replaceChildren(...[...R].sort((p, q) => p[1] - q[1] || p[0] - q[0]).map((x) => K.h('button', { type: 'button', 'aria-pressed': pick === x, onclick: () => { pick = pick === x ? null : x; paint(); }, style: { display: 'grid', gridTemplateColumns: '44px 1fr', gap: '10px', width: '100%', textAlign: 'left', font: 'inherit', color: c.ink, background: pick === x ? c.soft : 'transparent', border: 0, borderLeft: `4px solid ${col(x[0])}`, borderBottom: `1px solid ${c.line}`, padding: '7px 8px', cursor: 'pointer', fontSize: '13.5px', lineHeight: 1.35 } }, K.h('b', {}, String(x[1])), K.h('span', {}, K.h('b', {}, `${x[2]}, ${x[5]}`), K.h('br'), x[6], x[7] ? K.h('span', { style: { color: c.mut } }, ` ${x[7].toLocaleString('en-GB')} ${x[8]}.`) : ''))));
  }
  paint();
}
