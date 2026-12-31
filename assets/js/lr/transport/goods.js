// Part 40 "How a thing gets from here to there": modal split, goods, journeys, choice. Data: goods.json (bin/transport_article/40_data.py)
const CAR = (K) => [['Road', K.c.a], ['Rail', K.c.b], ['Inland ship', K.c.d], ['Oil pipeline', K.c.ink], ['Air', K.mix(K.c.mut, '#ffffff', 0.35)]];

export async function modal(el, K) {
  const D = (await K.json('goods.json')).modal, car = CAR(K), box = K.h('div');
  const show = (m) => {
    box.replaceChildren(); const sum = (r) => r.slice(1).reduce((a, b) => a + b, 0);
    if (m === 'abs') K.chart.line(box, { unit: 'Billion tonne-kilometres a year in Germany', h: 340, x: [2000, el.clientWidth < 560 ? 2027 : 2025], xticks: [2000, 2005, 2010, 2015, 2020, 2025], series: car.slice(0, 4).map(([n, c], i) => ({ name: n, c, points: D.map((r) => [r[0], +r[i + 1].toFixed(1)]) })) });
    else K.chart.stack(box, { unit: 'Share of all tonne-kilometres, %', max: 100, share: true, fmt: (v) => v.toFixed(1), parts: car.map(([name, c], i) => ({ key: 'k' + i, name, c })), rows: D.filter((r) => r[0] % 5 === 0 || r[0] === 2022).map((r) => ({ name: String(r[0]), values: Object.fromEntries(car.map((_, i) => ['k' + i, (r[i + 1] / sum(r)) * 100])), note: `road ${Math.round((r[1] / sum(r)) * 100)} %, rail ${Math.round((r[2] / sum(r)) * 100)} %` })) });
  };
  el.append(K.row(K.seg([['abs', 'Amount'], ['share', 'Shares']], show)), box); show('abs');
}

export async function what(el, K) {
  const D = (await K.json('goods.json')).what, car = CAR(K), box = K.h('div');
  const show = (m) => { box.replaceChildren(); const S = (r) => r[m][0] + r[m][1] + r[m][2]; K.chart.stack(box, { unit: m === 't' ? 'Million tonnes, 2025' : 'Billion tonne-kilometres, 2025', fmt: (v) => K.chart && (m === 't' ? v.toFixed(0) : v.toFixed(1)), parts: car.slice(0, 3).map(([name, c], i) => ({ key: 'k' + i, name: i ? name : 'German lorries', c })), rows: [...D].sort((a, b) => S(b) - S(a)).slice(0, 13).map((r) => ({ name: r.n, values: { k0: r[m][0], k1: r[m][1], k2: r[m][2] } })) }); };
  el.append(K.row(K.seg([['t', 'Tonnes'], ['k', 'Tonne-kilometres']], show)), box); show('t');
}

const P = { shop: [11.58, 48.16], asch: [11.715, 48.155], hhc: [10.06, 53.51], hhd: [9.96, 53.56], reg: [12.10, 49.0], nied: [9.63, 50.79], bre: [8.80, 53.05], swf: [10.22, 50.03], brl: [8.93, 53.05], aug: [10.90, 48.37], riem: [11.69, 48.145], bill: [10.09, 53.52], lub: [10.72, 53.87], burg: [12.83, 48.17], mucn: [11.53, 48.2], masch: [10.04, 53.40], port: [9.93, 53.52], korn: [9.18, 48.86], stu: [9.10, 48.69] };
// step: [clock, km so far, vehicle, euro so far, title, text, leg (road:key | rail:key | sea:suez), place name, place]
const J = {
  parcel: { n: 'Parcel', cost: 'one parcel of 4 kg', s: [
    ['Mon 17:00', 0, 'on foot', 0, 'Handed in at a shop in Munich', 'The label is scanned. From now on the parcel is a number with a place and a time.', '', 'Munich', P.shop],
    ['Mon 19:30', 15, 'van and lorry', 0.7, 'Collected and taken to the parcel centre', 'A driver empties all the shops nearby. At Aschheim the box lands on a belt with thousands of others.', 'road:munh', 'Aschheim', P.asch],
    ['Mon 20:15', 15, 'sorter', 1.0, 'Sorted by region', 'A camera reads the label, a tray carries the box round a loop and tips it into the chute for Hamburg: up to 72,000 an hour, 20 per second.', '', 'Aschheim', P.asch],
    ['Mon 22:00', 15, 'swap body', 1.1, 'Waiting for departure', 'The container behind the chute is full, about 1,200 parcels. A lorry takes it to the terminal at Riem.', '', 'München-Riem', P.riem],
    ['Tue 06:00', 790, 'parcel train', 1.7, 'Through the night on rails', 'At up to 140 km/h. By road it is 776 km, more than ten hours at the wheel: too far for one driver and too late for the morning.', 'rail:par', 'Hamburg-Billwerder', P.bill],
    ['Tue 07:00', 795, 'sorter', 2.0, 'Sorted again, by delivery base', 'The second centre sorts by district. Here a late train costs a whole day: the vans do not wait.', '', 'Hamburg', P.hhc],
    ['Tue 09:30', 806, 'van', 2.2, 'Loaded into the van', 'With 150 others, in the order of the round.', 'road:par2', 'Hamburg', P.hhd],
    ['Tue 13:10', 812, 'van and stairs', 4.2, 'At the door', 'One parcel about every three minutes. These last kilometres cost about as much as all the steps before.', '', 'Hamburg', P.hhd]] },
  pallet: { n: 'Pallet', cost: 'one pallet of 310 kg', s: [
    ['Mon 14:00', 0, 'small lorry', 0, 'Picked up in Regensburg', 'One stop of about twenty on the collection round. The driver takes the pallet and the consignment note.', '', 'Regensburg', P.reg],
    ['Mon 17:00', 40, 'forklift', 28, 'Bundled at the depot', 'The pallet is scanned and measured. For Bremen alone there is no full lorry tonight, so it goes to the hub.', '', 'Regensburg', P.reg],
    ['Mon 23:15', 375, 'articulated lorry', 45, 'To the middle of the country', 'About 30 pallets for all of Germany share the lorry. 335 km, within one shift.', 'road:palA', 'Niederaula', P.nied],
    ['Tue 01:00', 375, 'forklift', 52, 'Across the hall', 'At this hour the hub is at its busiest: 110 lorries and 6,000 packages a night. The pallet moves from one door to another.', '', 'Niederaula', P.nied],
    ['Tue 06:00', 720, 'articulated lorry', 70, 'On to Bremen', 'With pallets from 30 other towns. The lorry from Regensburg drives home full as well.', 'road:palB', 'Bremen', P.bre],
    ['Tue 10:30', 745, 'small lorry', 98, 'Delivered', 'Tail lift, pallet truck, a signature. The empty pallet is exchanged for this one.', '', 'Bremen', P.bre]] },
  factory: { n: 'Car part', cost: 'one lorry load, 24 t', s: [
    ['Mon 05:30', 0, 'forklift', 0, 'Loaded in Schweinfurt', 'Wheel bearings in crates, one crate type per variant. The order came as a data message days ago, with a time slot for unloading.', '', 'Schweinfurt', P.swf],
    ['Mon 13:00', 456, 'articulated lorry', 1060, 'By motorway to Bremen', 'Six hours at the wheel and a break. A late lorry loses its slot at the ramp.', 'road:fac', 'Bremen', P.brl],
    ['Mon 15:00', 456, 'warehouse', 1160, 'Stock for three to five days', 'The logistics centre close to the plant takes in 9,000 consignments a day (2018).', '', 'Bremen', P.brl],
    ['Thu 10:00', 456, 'computer', 1160, 'The call from the line', 'The plant knows the order of the next cars and asks for exactly these parts. One hour is left.', '', 'Bremen', P.brl],
    ['Thu 10:25', 456, 'picker', 1200, 'Put in sequence', 'Workers place the parts in a rack in the order of the cars on the line.', '', 'Bremen', P.brl],
    ['Thu 11:00', 462, 'shuttle lorry', 1230, 'At the line', 'Ten minutes by lorry. The first part in the rack fits the next car.', '', 'Bremen', P.bre]] },
  combi: { n: 'Lorry and train', cost: 'one semi-trailer, 24 t', s: [
    ['Mon 15:00', 0, 'lorry', 0, 'Loaded in Augsburg', 'A trailer with reinforced edges for the crane.', '', 'Augsburg', P.aug],
    ['Mon 16:45', 83, 'lorry', 200, 'To the terminal', 'The lorry drops the trailer at Riem, takes another one and is home for dinner.', 'road:kvA', 'München-Riem', P.riem],
    ['Mon 18:30', 83, 'gantry crane', 240, 'Lifted onto the wagon', 'About three minutes per lift by my estimate. The whole train takes hours, so there is a closing time.', '', 'München-Riem', P.riem],
    ['Tue 10:30', 860, 'freight train', 1015, 'Through the night', 'One driver pulls thirty or more trailers. Drivers and sometimes locomotives change on the way.', 'rail:par', 'Hamburg-Billwerder', P.bill],
    ['Tue 12:30', 860, 'gantry crane', 1055, 'Lifted off', 'The other lorry has a time window and a pick-up number.', '', 'Hamburg-Billwerder', P.bill],
    ['Tue 14:30', 928, 'lorry', 1240, 'Delivered in Lübeck', 'By road alone: 804 km and about 1,760 euros. Greenhouse gases for 24 t: about 0.6 t like this, 1.9 t by road.', 'road:kvB', 'Lübeck', P.lub]] },
  wagon: { n: 'Single wagon', cost: 'one tank wagon, 60 t', s: [
    ['Mon 14:00', 0, 'shunting engine', 0, 'Fetched from the siding', 'A chemical plant near Burghausen has filled one wagon. A small engine collects it with a few others.', '', 'Burghausen', P.burg],
    ['Tue 02:00', 110, 'local freight train', 900, 'To the first yard', 'The wagon arrives in Munich in a short, expensive train.', 'rail:w1', 'München Nord', P.mucn],
    ['Tue 14:00', 110, 'hump', 1050, 'Over the hump', 'It rolls into the track for the north and waits until enough wagons stand behind it.', '', 'München Nord', P.mucn],
    ['Wed 08:00', 865, 'long-distance freight train', 2500, 'North', '35 wagons with 20 different customers, one long night.', 'rail:w2', 'Maschen', P.masch],
    ['Wed 20:00', 865, 'hump', 2650, 'Sorted in Maschen', 'The second hump, the second wait. The yard sorts about 4,000 wagons a day.', '', 'Maschen', P.masch],
    ['Thu 09:00', 880, 'shunting engine', 3300, 'To the last siding', 'Of 67 hours the wagon has rolled about 16. A block train would have gone straight through.', 'rail:w3', 'Hamburg', P.port]] },
  sea: { n: 'Container', cost: 'one 40-foot container', s: [
    ['Day 0', 0, 'container ship', 1200, 'Loaded in Shanghai', 'Packed in a factory, sealed, trucked to the port. The ship carries up to 24,000 TEU.', '', 'Shanghai', [121.8, 31.2], 1],
    ['Day 33', 20000, 'container ship', 4900, 'Through the Suez Canal', '30 to 40 days at sea. The dashed way round Africa takes one to two weeks more.', 'sea:suez', 'Hamburg', P.port, 1],
    ['Day 34', 20000, 'quay crane', 5150, 'Unloaded in Hamburg', 'One of thousands of boxes from the same ship. It is put into a stack; customs checks the data.', '', 'Hamburg', P.port],
    ['Day 38', 20000, 'rail crane', 5200, 'Onto the port railway', 'About 210 freight trains run in the port every day.', '', 'Hamburg', P.port],
    ['Day 39', 20655, 'container train', 5850, 'Overnight to the south', 'A daily train to Kornwestheim, just north of Stuttgart.', 'rail:ctr', 'Kornwestheim', P.korn],
    ['Day 40', 20694, 'lorry', 6200, 'The bolt is cut', '39 km by lorry to a warehouse. The empty box goes back to the shipping line.', 'road:last', 'Stuttgart', P.stu]] },
};
const SUEZ = [[121.8, 31.2], [122.5, 28], [118, 22], [111, 12], [105.5, 4], [103.8, 1.2], [98, 5.5], [80, 5.5], [60, 11], [51, 12.6], [43.4, 12.5], [38, 20], [32.6, 29.9], [32.3, 31.4], [24, 33.8], [11, 37.6], [0, 36.8], [-5.6, 35.9], [-9.8, 37], [-10, 43.5], [-5, 48.8], [1.5, 51], [4, 53.3], [8, 54], [9.93, 53.52]];
const CAPE = [[80, 5.5], [55, -15], [32, -34], [18, -36], [0, -15], [-18, 12], [-16, 30], [-10, 43.5]];

export async function journeys(el, K) {
  const D = await K.json('goods.json'), box = K.h('div'), { s, h } = K, col = { road: K.c.a, rail: K.c.b, sea: K.c.d };
  const len = (p) => { const L = [0]; for (let i = 1; i < p.length; i++) L.push(L[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); return L; };
  let token = 0;
  const show = async (key) => {
    const my = ++token, j = J[key], wrap = h('div'), read = K.readout(), mde = h('div'), mw = h('div'); read.style.margin = '0 0 8px'; read.style.boxSizing = 'border-box'; box.replaceChildren(wrap); wrap.append(mde, mw);
    const narrow = el.clientWidth < 520, de = await K.map(mde, { fit: 'de', zoom: false, h: narrow ? 400 : 520 }), wo = key === 'sea' ? await K.map(mw, { fit: 'world', zoom: false }) : null;
    if (my !== token) return; wrap.remove();
    const legs = j.s.map((q) => { const [m, k] = q[6].split(':'); if (!m) return null; const M = q[9] ? wo : de, p = (m === 'sea' ? SUEZ : m === 'road' ? D.road[k].l : D.rail[k].l).map(M.project), line = s('polyline', { points: p.map((a) => a.join(',')).join(' '), fill: 'none', stroke: col[m], 'stroke-width': 3.2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', opacity: 0.25 }); M.g.append(line); return { p, L: len(p), line, m }; });
    if (wo) { wo.g.append(s('polyline', { points: CAPE.map(wo.project).map((a) => a.join(',')).join(' '), fill: 'none', stroke: K.c.mut, 'stroke-width': 1.6, 'stroke-dasharray': '4 5' })); const c = wo.project([18, -36]); wo.g.append(K.txt(c[0] - 8, c[1] + 12, 'round Africa', { a: 'end', size: 12.5, c: K.c.mut })); }
    const names = new Map(); j.s.forEach((q) => { const M = q[9] ? wo : de; names.set(q[7] + (q[9] || ''), [M, q[8], q[7]]); });
    const lab = {}; [...names].forEach(([id, [M, ll, n]]) => { const [x, y] = M.project(ll), near = [...names.values()].some((o) => o[0] === M && o[2] !== n && Math.abs(M.project(o[1])[1] - y) < 24 && M.project(o[1])[0] > x && M.project(o[1])[0] - x < 110), left = near || x > M.W * 0.72; lab[id] = [s('circle', { cx: x, cy: y, r: 4, fill: K.c.paper, stroke: K.c.ink, 'stroke-width': 1.6 }), K.txt(x + (left ? -9 : 9), y, n, { a: left ? 'end' : 'start', size: 13, w: 600, halo: true })]; M.g.append(...lab[id]); });
    const dot = s('circle', { r: 7, stroke: K.c.paper, 'stroke-width': 2, fill: K.c.a }); let cur = null, t = 0;
    const at = (g, f) => { const d = f * g.L[g.L.length - 1]; let i = 1; while (i < g.L.length - 1 && g.L[i] < d) i++; const u = (d - g.L[i - 1]) / (g.L[i] - g.L[i - 1] || 1); return [0, 1].map((q) => g.p[i - 1][q] + (g.p[i][q] - g.p[i - 1][q]) * u); };
    const put = (p) => { dot.setAttribute('cx', p[0]); dot.setAttribute('cy', p[1]); };
    K.stepper(box, { steps: j.s.map((q) => ({ t: q[4], d: q[5] })), draw(stage) {
      stage.append(read, wrap);
      return (i) => { const q = j.s[i], M = q[9] ? wo : de; mde.style.display = q[9] ? 'none' : ''; mw.style.display = q[9] ? '' : 'none'; M.g.append(dot);
        legs.forEach((g, k) => { if (g) g.line.setAttribute('opacity', k === i ? 1 : k < i ? 0.6 : 0.18); });
        for (const id in lab) { const on = id === q[7] + (q[9] || ''); lab[id][0].setAttribute('fill', on ? K.c.ink : K.c.paper); lab[id][1].setAttribute('font-weight', on ? 750 : 500); }
        const seen = [], id0 = q[7] + (q[9] || ''); [id0, ...Object.keys(lab).filter((x) => x !== id0)].forEach((id) => { const c = lab[id][0], x = +c.getAttribute('cx'), y = +c.getAttribute('cy'), hit = seen.some((o) => Math.hypot(o[0] - x, o[1] - y) < 26); lab[id].forEach((n) => { n.style.display = hit ? 'none' : ''; }); if (!hit) seen.push([x, y]); });
        cur = legs[i]; t = 0; dot.setAttribute('fill', cur ? col[cur.m] : K.c.ink); put(M.project(names.get(id0)[1]));
        read.set([['Clock', q[0]], ['So far', K.fmt(q[1], 0) + ' km'], ['By', q[2]], ['Cost so far', '€' + (q[3] < 10 ? q[3].toFixed(2) : K.fmt(q[3], 0))]]); };
    } });
    K.loop(wrap, (_, dt) => { if (!cur) return; t += dt; const f = Math.min(1, t / 3.2); put(at(cur, f * f * (3 - 2 * f))); if (t > 5.5) t = 0; });
  };
  el.append(K.row(K.seg(Object.entries(J).map(([k, v]) => [k, v.n]), show)), box); await show('parcel');
}

export async function choice(el, K) {
  const col = { road: K.c.a, comb: K.mix(K.c.a, K.c.b, 0.55), rail: K.c.b, ship: K.c.d }, st = { d: 600, t: 24, h: 48 };
  const model = ({ d, t }) => {
    const n = Math.ceil(t / 24), dr = d / 72, rest = Math.floor(Math.max(0, dr - 0.01) / 9), tr = Math.ceil(t / 1500), sh = Math.ceil(t / 2500);
    return [
      { k: 'road', n: 'Lorry', cost: n * (150 + 2 * d), h: 2 + dr + rest * 11 + Math.floor(dr / 4.5) * 0.75, co2: 0.101 * d * t, units: n + (n > 1 ? ' lorries' : ' lorry') },
      { k: 'comb', n: 'Lorry and train', cost: n * (440 + d), h: 5 + d / 55, co2: 0.101 * 100 * t + 0.014 * d * t, units: n + (n > 1 ? ' boxes' : ' box'), no: d < 100 ? 'too short: the two lorry trips are already 100 km' : '' },
      { k: 'rail', n: 'Block train', cost: tr * (6000 + 35 * d), h: 8 + d / 50, co2: 0.014 * d * t, units: tr + (tr > 1 ? ' trains' : ' train'), no: t < 500 ? 'needs at least some 500 t' : '' },
      { k: 'ship', n: 'Inland ship', cost: t * (5 + 0.03 * d * 1.3), h: 24 + (d * 1.3) / 12, co2: 0.032 * d * 1.3 * t, units: sh + (sh > 1 ? ' ships' : ' ship'), no: t < 300 ? 'needs at least some 300 t' : '' }];
  };
  const read = K.readout(), box = K.h('div'), eur = (v) => '€' + K.fmt(v >= 1e4 ? Math.round(v / 100) * 100 : Math.round(v / 10) * 10, 0), dur = (h) => (h < 48 ? Math.round(h) + ' h' : (h / 24).toFixed(1) + ' days'), kg = (v) => (v < 1000 ? Math.round(v) + ' kg' : K.fmt(v / 1000, 1) + ' t');
  const TT = [5, 12, 24, 72, 240, 500, 1000, 1500, 2500, 5000];
  const draw = () => {
    const M = model(st), okay = M.filter((m) => !m.no && m.h <= st.h), best = okay.sort((a, b) => a.cost - b.cost)[0]; box.replaceChildren();
    const w = el.clientWidth, nar = w < 560, max = (f) => Math.max(...M.filter((m) => !m.no).map((m) => m[f])), cols = [['cost', 'Cost', eur], ['h', 'Time, door to door', dur], ['co2', 'Greenhouse gases', kg]], mx = cols.map((c) => max(c[0]));
    M.forEach((m) => { const late = !m.no && m.h > st.h, dim = m.no || late;
      box.append(K.h('div', { style: { display: 'grid', gridTemplateColumns: nar ? '1fr 1fr 1fr' : '150px 1fr 1fr 1fr', gap: '4px 14px', padding: '10px 8px', borderTop: `1px solid ${K.c.line}`, background: best && m.k === best.k ? K.c.soft : '', opacity: dim ? 0.55 : 1, fontSize: '14px', color: K.c.ink } },
        K.h('div', { style: { gridColumn: nar ? '1 / -1' : '' } }, K.h('b', {}, m.n), K.h('div', { style: { fontSize: '12.5px', color: K.c.mut } }, m.no ? '' : late ? m.units + ', too late' : best && m.k === best.k ? m.units + ', cheapest in time' : m.units)),
        m.no ? K.h('div', { style: { gridColumn: nar ? '1 / -1' : '2 / -1', color: K.c.mut } }, m.no) : cols.map(([f, l, fm], i) => K.h('div', {}, K.h('div', { style: { fontSize: '12.5px', color: K.c.mut } }, nar ? l.split(',')[0].replace('Greenhouse gases', 'CO₂e') : l), K.h('b', {}, fm(m[f])), K.h('div', { style: { height: '7px', width: Math.max(1.5, (m[f] / mx[i]) * 100) + '%', background: col[m.k], borderRadius: '2px', marginTop: '3px' } })))));
    });
    read.set(best ? [['Cheapest in time', best.n], ['Per tonne', '€' + K.fmt(best.cost / st.t, best.cost / st.t < 100 ? 1 : 0)], ['Per tonne-km', K.fmt((best.cost / st.t / st.d) * 100, 1) + ' cents'], ['CO₂e per tonne-km', Math.round((best.co2 / st.t / st.d) * 1000) + ' g']] : 'Nothing is fast enough. A courier van with two drivers, or a plane, would be the way out.');
  };
  el.append(K.row(K.slider({ label: 'Distance', min: 50, max: 1000, step: 10, value: st.d, fmt: (v) => v + ' km', on: (v) => { st.d = v; draw(); } }), K.slider({ label: 'Load', min: 0, max: TT.length - 1, step: 1, value: 2, fmt: (v) => K.fmt(TT[v], 0) + ' t', on: (v) => { st.t = TT[v]; draw(); } }), K.slider({ label: 'Needed within', min: 6, max: 168, step: 6, value: st.h, fmt: (v) => (v < 48 ? v + ' h' : v / 24 + ' days').replace(/(\.\d)\d+/, '$1'), on: (v) => { st.h = v; draw(); } })), read, box);
  K.fit(el, draw);
}
