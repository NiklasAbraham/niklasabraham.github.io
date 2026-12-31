// Part c: map of plants. Presets: default (all groups), siemens, defence.
const HQ = { 'mercedes-benz-group': [9.24, 48.78, 'Stuttgart'], 'daimler-truck': [9.13, 48.68, 'Leinfelden-Echterdingen'], 'bmw-group': [11.56, 48.18, 'Munich'], volkswagen: [10.79, 52.43, 'Wolfsburg'], traton: [11.58, 48.14, 'Munich'], 'robert-bosch': [8.99, 48.83, 'Gerlingen'], siemens: [11.57, 48.145, 'Munich'], 'siemens-energy': [11.6, 48.12, 'Munich'], 'siemens-healthineers': [11.0, 49.6, 'Erlangen'], 'zf-friedrichshafen': [9.48, 47.65, 'Friedrichshafen'], airbus: [1.36, 43.63, 'Toulouse'], rheinmetall: [6.78, 51.25, 'Düsseldorf'], basf: [8.44, 49.49, 'Ludwigshafen'], bayer: [6.98, 51.03, 'Leverkusen'], miele: [8.38, 51.91, 'Gütersloh'], schaeffler: [10.88, 49.57, 'Herzogenaurach'], continental: [9.74, 52.38, 'Hanover'], liebherr: [7.06, 46.62, 'Bulle'], trumpf: [9.07, 48.83, 'Ditzingen'], 'evonik-industries': [7.01, 51.45, 'Essen'], hensoldt: [11.62, 48.05, 'Taufkirchen'], thyssenkrupp: [7.01, 51.46, 'Essen'], knds: [4.9, 52.37, 'Amsterdam'], thales: [2.25, 48.89, 'Meudon near Paris'], diehl: [11.08, 49.45, 'Nuremberg'], 'tkms-group': [10.14, 54.32, 'Kiel'], infineon: [11.63, 48.08, 'Neubiberg'], 'carl-zeiss': [10.1, 48.79, 'Oberkochen'], claas: [8.23, 51.96, 'Harsewinkel'], voith: [10.15, 48.68, 'Heidenheim'], krones: [12.2, 48.98, 'Neutraubling'], festo: [9.33, 48.73, 'Esslingen'], mahle: [9.21, 48.81, 'Stuttgart'] };
const EU = [-9.8, 36.6, 33, 60.4];
async function build(el, K, P) {
  const [D, R] = await Promise.all([K.json('c_sites.json'), P.base === false ? null : K.json('c_prtr.json')]), c = K.c, S = D.sites.map((r) => ({ lon: r[0], lat: r[1], g: r[2], s: r[3], co: r[4], p: r[5], cc: r[6], pr: r[7], n: r[8], y: r[9] })).filter((r) => !P.only || P.only(D.gid[r.g].slice(4), D.sectors[r.s]));
  let grp = -1, sec = -1, area = 'de', M = null, dots = [], extra = null, over = null, grey = null, showBase = P.base !== false, gen = 0;
  const cnt = (f) => S.filter(f).length, groups = D.groups.map((n, i) => [i, n, cnt((r) => r.g === i)]).filter((x) => x[2]).sort((a, b) => b[2] - a[2]), secs = D.sectors.map((n, i) => [i, n, cnt((r) => r.s === i)]).filter((x) => x[2]).sort((a, b) => b[2] - a[2]);
  const gs = K.select([[-1, `All ${groups.length} groups`], ...groups.map((x) => [x[0], `${x[1]} (${x[2]})`])], (v) => { grp = +v; sec = -1; ss.value = '-1'; paint(); }, { label: 'Group' }), ss = K.select([[-1, 'All sectors'], ...secs.map((x) => [x[0], `${x[1]} (${x[2]})`])], (v) => { sec = +v; grp = -1; gs.value = '-1'; paint(); }, { label: 'Sector' });
  const view = K.seg([['de', 'Germany'], ['eu', 'Europe']], (v) => { area = v; make(); }, { label: 'Area', value: 'de' }), row = [gs];
  if (!P.nosec) row.push(ss); row.push(view); el.append(K.row(...row));
  if (R) { const b = K.button('Hide other industrial sites', () => { showBase = !showBase; b.textContent = showBase ? 'Hide other industrial sites' : 'Show other industrial sites'; if (grey) grey.style.display = showBase ? '' : 'none'; }); row[row.length - 1].after(b); }
  const out = K.readout(), holder = K.h('div', {}), list = K.h('div', { style: { maxHeight: '230px', overflow: 'auto', borderTop: `1px solid ${c.line}`, marginTop: '8px', fontSize: '14px' } });
  el.append(out, holder, list);
  const on = (r) => (grp < 0 || r.g === grp) && (sec < 0 || r.s === sec), col = (r) => (P.col ? P.col(D.gid[r.g].slice(4), c) : c.a), sel = () => grp >= 0 || sec >= 0, rad = (r) => (r.n ? 3.2 + Math.sqrt(r.n) / 22 : P.list ? 4.4 : 3.2) * (M && M.W < 520 ? 0.85 : 1);
  const label = (r) => `${r.co}, ${r.p}\n${r.pr}${r.n ? `\n${K.fmt ? K.fmt(r.n, 0) : r.n.toLocaleString('en-GB')} employees${r.y ? ' (' + r.y + ')' : ''}` : ''}`;
  async function make() {
    const id = ++gen, box = K.h('div', {}); holder.replaceChildren(box);
    const m = await K.map(box, area === 'de' ? { fit: 'de' } : { fit: 'europe', box: EU, max: 20 }); if (id !== gen) { box.remove(); return; } M = m;
    if (R) { grey = K.s('path', { d: R.rows.map((r) => { const p = m.project([r[0], r[1]]); return `M${p[0].toFixed(1)} ${p[1].toFixed(1)}h0`; }).join(''), fill: 'none', stroke: K.mix(c.mut, c.paper, 0.5), 'stroke-width': area === 'de' ? 2.4 : 1.3, 'stroke-linecap': 'round', 'vector-effect': 'non-scaling-stroke' }); grey.style.display = showBase ? '' : 'none'; m.g.append(grey); }
    extra = K.s('g', {}); m.g.append(extra);
    const seen = {}; dots = [];
    [...S].sort((a, b) => b.n - a.n).forEach((r) => { let [x, y] = m.project([r.lon, r.lat]); if (x < 0 || y < 0 || x > m.W || y > m.H) return; const k = `${Math.round(x / 2)}|${Math.round(y / 2)}`, q = (seen[k] = (seen[k] || 0) + 1) - 1; if (q) { const a = q * 2.4, d = 3.2 + q * 0.55; x += Math.cos(a) * d; y += Math.sin(a) * d; } const e = K.s('circle', { cx: x, cy: y, stroke: c.paper, 'stroke-width': 1, 'vector-effect': 'non-scaling-stroke' }); K.tip(e, label(r)); dots.push({ e, r, x, y }); m.g.append(e); });
    over = K.s('g', { 'pointer-events': 'none' }); m.g.append(over); m.onzoom(() => size()); paint();
  }
  function size() {
    if (!M) return; const k = M.k() || 1, f = Math.max(0.12, 1 / k ** 0.85), z = M.W < 520 ? 11.5 : 12.5;
    dots.forEach((d) => d.e.setAttribute('r', (rad(d.r) * (sel() && on(d.r) ? 1.35 : 1) * f).toFixed(2)));
    over.querySelectorAll('[data-r]').forEach((e) => e.setAttribute('r', e.dataset.r * f)); over.querySelectorAll('.pl').forEach((e) => e.remove());
    over.querySelectorAll('text').forEach((q) => { q.setAttribute('font-size', 13 / k); q.setAttribute('stroke-width', 3.5 / k); });
    // names of the places, only where there is room at this zoom
    const act = dots.filter((d) => on(d.r)); if (!(sel() || P.list) || (act.length > 60 && k < 2)) return;
    const w = (s) => s.length * z * 0.57, used = [], hq = over.querySelector('text'); if (hq) { const x = +hq.getAttribute('x') * k, y = +hq.getAttribute('y') * k, l = hq.textContent.length * 7.6; used.push(hq.getAttribute('text-anchor') === 'end' ? [x - l, y - 9, x, y + 9] : [x, y - 9, x + l, y + 9]); }
    const seen = new Set();
    for (const d of [...act].sort((a, b) => b.r.n - a.r.n)) { const n = d.r.p.replace(/ (am|an der|im|in der|ob der|auf|bei) .*/, ''); if (seen.has(n)) continue; const x = d.x * k, y = d.y * k, o = rad(d.r) * f * k * 1.35 + 4;
      for (const s of [1, -1]) { const b = s > 0 ? [x + o, y - 8, x + o + w(n), y + 8] : [x - o - w(n), y - 8, x - o, y + 8]; if (b[0] < 0 || b[2] > M.W * k || used.some((u) => b[0] < u[2] && b[2] > u[0] && b[1] < u[3] && b[3] > u[1]) || act.some((q) => q !== d && q.x * k > b[0] - 3 && q.x * k < b[2] + 3 && Math.abs(q.y * k - y) < 9)) continue; used.push(b); seen.add(n); const T = K.txt((x + s * o) / k, d.y, n, { size: z / k, w: 550, halo: true, a: s > 0 ? 'start' : 'end', cls: 'pl' }); T.setAttribute('stroke-width', 3 / k); over.append(T); break; } }
  }
  function paint() {
    if (!M) return; const act = S.filter(on), de = act.filter((r) => r.cc === 'DE').length, jobs = act.filter((r) => r.n);
    dots.forEach((d) => { const o = on(d.r); d.e.setAttribute('fill', o ? col(d.r) : K.mix(c.mut, c.paper, 0.72)); d.e.setAttribute('fill-opacity', o ? 0.88 : 0.55); d.e.style.pointerEvents = o ? '' : 'none'; if (o && sel()) M.g.append(d.e); }); M.g.append(over);
    if (sel()) { const first = dots.find((d) => on(d.r)); if (first) M.g.insertBefore(extra, first.e); }
    extra.replaceChildren(); over.replaceChildren(); const h = grp >= 0 && HQ[D.gid[grp].slice(4)];
    if (h) { const p = M.project(h), inside = p[0] > 0 && p[1] > 0 && p[0] < M.W && p[1] < M.H; if (inside) { dots.filter((d) => on(d.r)).forEach((d) => extra.append(K.s('line', { x1: p[0], y1: p[1], x2: d.x, y2: d.y, stroke: c.b, 'stroke-width': 1, 'stroke-opacity': 0.55, 'vector-effect': 'non-scaling-stroke' }))); const ring = K.s('circle', { cx: p[0], cy: p[1], fill: 'none', stroke: c.b, 'stroke-width': 2.5, 'vector-effect': 'non-scaling-stroke' }); ring.dataset.r = 9; over.append(ring); const right = p[0] > M.W * 0.7; over.append(K.txt(p[0] + (right ? -13 : 13), p[1] - 14, `Head office: ${h[2]}`, { size: 13, w: 700, halo: true, a: right ? 'end' : 'start' })); } }
    size();
    out.set([['Shown', grp >= 0 ? D.groups[grp] : sec >= 0 ? D.sectors[sec] : P.name || 'all groups'], ['Plants', `${act.length} (${de} in Germany)`], ['With a published headcount', jobs.length ? `${jobs.length}, together ${jobs.reduce((a, r) => a + r.n, 0).toLocaleString('en-GB')}` : 'none']]);
    const rows = sel() || P.list ? [...act].sort((a, b) => (b.n || 0) - (a.n || 0) || a.p.localeCompare(b.p)) : [];
    list.style.display = rows.length ? '' : 'none';
    list.replaceChildren(...rows.map((r) => K.h('div', { style: { display: 'grid', gridTemplateColumns: 'minmax(110px,1.1fr) 2.2fr 52px', gap: '10px', padding: '5px 4px', borderBottom: `1px solid ${c.line}` } }, K.h('span', {}, K.h('b', { style: { color: col(r) } }, r.p), r.cc === 'DE' ? '' : ` (${r.cc})`, K.h('br'), K.h('span', { style: { color: c.mut, fontSize: '13px' } }, r.co)), K.h('span', {}, r.pr), K.h('span', { style: { textAlign: 'right', whiteSpace: 'nowrap' } }, r.n ? r.n.toLocaleString('en-GB') : ''))));
  }
  await make();
}
export default (el, K) => build(el, K, {});
const SI = { siemens: 'a', 'siemens-energy': 'b', 'siemens-healthineers': 'd' };
export const siemens = (el, K) => { el.append(K.key ? K.key([['Siemens AG, Mobility', K.c.a], ['Siemens Energy (Omterra), Gamesa', K.c.b], ['Siemens Healthineers', K.c.d]]) : ''); return build(el, K, { base: false, nosec: true, list: true, name: 'all three', only: (g) => g in SI, col: (g, c) => c[SI[g]] }); };
export const defence = (el, K) => build(el, K, { base: false, nosec: true, list: true, name: 'all defence groups', only: (g, s) => s === 'Defence' });
