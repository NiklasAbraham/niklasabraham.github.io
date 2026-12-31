// Who controls what: boxes, ties and a text panel. Ties: own (belongs to), watch (law, supervision, approval), pay (money).
const N = {
  eu: ['European Union', 'rules, core network', 'Sets technical rules and defines the trans-European network (TEN-T), whose main corridors must meet common standards. Pays a share of projects that cross a border, such as the Brenner and the Fehmarnbelt.', 'Money: grants for cross-border projects'],
  bt: ['Bundestag', 'law and budget', 'Passes the yearly budget and the lists of new railways, roads and waterways the country needs. Once a line is in the law, later procedures may no longer question the need for it.', 'Money: decides about all of it'],
  bmv: ['Ministry of Transport', '25.35 bn € in 2027', 'Writes the federal transport plan, hands out the money and supervises the authorities and companies below it.', 'Money: own budget of 25.35 billion euros for 2027, plus 17.7 billion from the special fund'],
  bna: ['Bundesnetzagentur', 'rail regulator', 'Checks that every train company gets fair access to the track, and approves what the track costs. It is independent in these decisions, because the network and the biggest train operators belong to the same group.', 'Money: none to give; approved about 8 % higher track charges for 2027'],
  eba: ['Railway Authority EBA', 'safety, plan approval', 'Approves the building plans of federal railways, supervises construction and safety, licenses operators.', 'Money: checks how federal building money is used'],
  balm: ['Logistics Office BALM', 'checks lorries, statistics', 'Checks lorries on the road for rest times, loads and toll. Handles support programmes and publishes figures on tolls and freight.', 'Money: hands out federal support to hauliers'],
  kba: ['Motor Authority KBA', 'vehicle types, register', 'Approves types of vehicles before they may be sold, orders recalls and keeps the central registers of vehicles and drivers.', 'Money: none for networks'],
  infra: ['DB InfraGO', 'tracks and stations', 'Owns and runs most of the railway network and the stations, draws up the timetable of all operators and plans new lines. A company inside Deutsche Bahn, which belongs to the federal state.', 'Money: turnover of about 9 billion euros in 2025, mainly track charges; more than 20 billion invested in 2026'],
  ab: ['Autobahn GmbH', '13,200 km of motorway', 'Plans, builds, runs and maintains the motorways. The Basic Law says it must stay wholly federal.', 'Money: from the federal budget; from 2027 it is to borrow by itself, from 2028 to receive part of the toll'],
  wsv: ['Waterways WSV', '7,300 km of waterway', 'Runs rivers, canals, locks and weirs, marks the channel and directs shipping. An authority with about 12,500 staff.', 'Money: about 1.7 billion euros of investment in 2027'],
  land: ['The 16 states', 'regional trains, roads', 'Order regional trains, manage the federal roads that are not motorways on behalf of the federation, run the traffic police and issue many permits for heavy loads.', 'Money: 100 billion euros over twelve years from the special fund, for all purposes, shared with the towns'],
  city: ['Towns, port firms', 'streets, ports, sidings', 'Own the local streets and, often together with a state, the ports. Private firms own their sidings.', 'Money: port fees, rents, local taxes'],
  user: ['Those who drive', 'trains, lorries, ships', 'Rail freight: DB Cargo with about a third of the transport in 2025 and its competitors with two thirds. Road freight: tens of thousands of hauliers, many from abroad. Ships: many small owners.', 'Money: 13.2 billion euros of lorry toll expected in 2027, plus the track charges'],
};
const T = [['eu', 'bmv', 'watch'], ['bt', 'bmv', 'pay'], ['bmv', 'infra', 'pay'], ['bmv', 'infra', 'own'], ['bmv', 'ab', 'own'], ['bmv', 'ab', 'pay'], ['bmv', 'wsv', 'own'], ['bmv', 'eba', 'watch'], ['bmv', 'balm', 'watch'], ['bmv', 'kba', 'watch'], ['bna', 'infra', 'watch'], ['eba', 'infra', 'watch'], ['balm', 'user', 'watch'], ['kba', 'user', 'watch'], ['bmv', 'land', 'pay'], ['land', 'city', 'pay'], ['user', 'bmv', 'pay'], ['user', 'infra', 'pay']];
const WIDE = { eu: [0, 0], bt: [1.5, 0], bna: [3, 0], bmv: [1.5, 1], eba: [0, 2], balm: [1, 2], kba: [2, 2], land: [3, 2], infra: [0, 3], ab: [1, 3], wsv: [2, 3], city: [3, 3], user: [1.5, 4] };
const TALL = { eu: [0, 0], bt: [1, 0], bna: [0, 1], bmv: [1, 1], eba: [0, 2], balm: [1, 2], kba: [0, 3], land: [1, 3], infra: [0, 4], ab: [1, 4], wsv: [0, 5], city: [1, 5], user: [0.5, 6] };
export default async function (el, K) {
  const { c, s, h, txt, mix } = K, col = { own: c.a, watch: c.b, pay: c.d }, nm = { own: 'belongs to', watch: 'law, supervision', pay: 'money' };
  let sel = 'bmv', kind = 'all'; const box = h('div', {}), info = h('div', { class: 'lr-steptext', style: { minHeight: '128px' }, 'aria-live': 'polite' });
  el.append(K.row(K.seg([['all', 'All ties'], ['own', 'Who owns'], ['watch', 'Who watches'], ['pay', 'Who pays']], (v) => { kind = v; draw(); }, { label: 'Ties' })), K.key(Object.keys(col).map((k) => [nm[k], col[k], 'ln'])), box, info);
  let W = 0; K.fit(box, (w) => { W = w; draw(); });
  function draw() {
    if (!W) return; const n = W < 600, pos = n ? TALL : WIDE, cols = n ? 2 : 4, bw = n ? W / 2 - 9 : Math.min(172, W / 4 - 12), rh = n ? 82 : 96, bh = 52, sx = (W - bw) / (cols - 1), H = (n ? 6 : 4) * rh + bh + 6, xy = (k) => [pos[k][0] * sx, pos[k][1] * rh + 3];
    const sv = s('svg', { viewBox: `0 0 ${W} ${H}`, width: '100%' }), near = new Set([sel]), pairs = {};
    T.forEach(([a, b, t]) => { if ((kind === 'all' || kind === t) && (a === sel || b === sel)) { near.add(a); near.add(b); } });
    const draws = T.map(([a, b, t]) => { const key = [a, b].sort().join(), i = (pairs[key] = (pairs[key] || 0) + 1) - 1; return { a, b, t, i, hot: (a === sel || b === sel) }; }).filter((q) => kind === 'all' || kind === q.t).sort((p, q) => p.hot - q.hot);
    draws.forEach(({ a, b, t, i, hot }) => { const A = xy(a), B = xy(b), o = (i - 0.3) * 9, up = B[1] < A[1], same = A[1] === B[1]; let d;
      if (same) { const l = A[0] < B[0]; d = `M${A[0] + (l ? bw : 0)} ${A[1] + bh / 2 + o}L${B[0] + (l ? 0 : bw)} ${B[1] + bh / 2 + o}`; }
      else { const x1 = A[0] + bw / 2 + o + (a === 'bmv' ? (B[0] - A[0]) * 0.08 : 0), x2 = B[0] + bw / 2 + o, y1 = up ? A[1] : A[1] + bh, y2 = up ? B[1] + bh : B[1], far = Math.abs(B[1] - A[1]) > rh * 1.5; 
        if (far) { const gx = (A[0] + bw / 2 < W / 2 && B[0] <= A[0]) || B[0] < sx * 0.6 ? Math.min(A[0], B[0]) + bw + (n ? 5 : (sx - bw) / 2) : Math.max(A[0], B[0]) - (n ? 5 : (sx - bw) / 2), g2 = gx + o * 0.45; d = `M${x1} ${y1}C${x1} ${y1 + (up ? -22 : 22)} ${g2} ${y1 + (up ? -8 : 8)} ${g2} ${y1 + (up ? -34 : 34)}L${g2} ${y2 + (up ? 34 : -34)}C${g2} ${y2 + (up ? 8 : -8)} ${x2} ${y2 + (up ? 22 : -22)} ${x2} ${y2}`; }
        else d = `M${x1} ${y1}C${x1} ${(y1 + y2) / 2} ${x2} ${(y1 + y2) / 2} ${x2} ${y2}`; }
      sv.append(s('path', { d, fill: 'none', stroke: hot ? col[t] : mix(col[t], c.paper, 0.72), 'stroke-width': hot ? 3 : 1.6 })); });
    for (const k in N) { const [x, y] = xy(k), on = k === sel, nb = near.has(k), g = s('g', { style: { cursor: 'pointer' }, tabindex: 0, role: 'button', 'aria-label': N[k][0], onclick: () => { sel = k; draw(); }, onkeydown: (e) => { if (e.key === 'Enter') { sel = k; draw(); } } }, s('rect', { x, y, width: bw, height: bh, rx: 6, fill: on ? c.ink : nb ? c.paper : c.soft, stroke: on ? c.ink : nb ? c.mut : c.line, 'stroke-width': 1.4 }), txt(x + bw / 2, y + 18, N[k][0], { a: 'middle', w: 650, size: n ? 12.2 : 13, c: on ? c.paper : nb ? c.ink : c.mut }), txt(x + bw / 2, y + 36, N[k][1], { a: 'middle', size: n ? 11.6 : 12.5, c: on ? mix(c.paper, c.ink, 0.15) : c.mut })); sv.append(g); }
    box.replaceChildren(sv);
    const L = [...new Set(T.filter((q) => q[0] === sel || q[1] === sel).map((q) => N[q[0] === sel ? q[1] : q[0]][0]))];
    info.replaceChildren(h('div', { class: 'lr-steph' }, h('b', {}, N[sel][0])), h('p', {}, N[sel][2]), h('p', {}, N[sel][3] + '.'), h('p', { style: { color: c.mut } }, 'Tied to: ' + L.join(', ') + '.'));
  }
}
