// From the sofa to a server in America: twelve steps, one direction.
const S = [
  { t: 'The phone writes a letter', m: 'chip in the phone', f: 'none', km: 0, ms: 1, d: 'You tap a link. The phone looks up the number that belongs to the name of the site, a kind of telephone book called DNS. Then it writes a short request, puts it into a packet of at most about 1,500 bytes, and encrypts it. On the outside stand two addresses: to whom, and from whom.' },
  { t: 'Five metres of air', m: 'air (Wi-Fi)', f: '5 GHz', km: 0.005, ms: 2, d: 'The only stretch by radio. The wave needs 17 billionths of a second. The rest of the 2 milliseconds is manners: the phone listens whether the channel is free, draws a waiting number and waits for the receipt.' },
  { t: 'The router changes the return address', m: 'chip in the router', f: 'none', km: 0, ms: 0.5, d: 'All devices in the flat share one address towards the outside. The router writes this shared address on the packet, and notes in a table which device it came from, so that it can deliver the answer later.' },
  { t: 'Through the wall on copper', m: 'copper pair (DSL)', f: 'up to 17 or 35 MHz', km: 0.3, ms: 5, d: 'The modem spreads the bits over hundreds of small carriers on the old telephone wire. The trip to the grey cabinet in the street takes about a millionth of a second. The protection against crackling takes much longer: bits are mixed over several milliseconds, so that one spark cannot destroy a whole piece. With glass into the house, this step shrinks to a fraction.' },
  { t: 'The cabinet turns current into light', m: 'glass fibre', f: '229 or 193 THz (light)', km: 10, ms: 0.1, d: 'In the cabinet a laser takes over. It flashes in the rhythm of the bits, in invisible infrared. From here to the server the message is light, and becomes electricity only for moments, where it has to be sorted.' },
  { t: 'The provider\u2019s own motorway', m: 'glass fibre', f: '193 THz (light)', km: 200, ms: 1.2, d: 'Through ducts along railways and motorways to a large node. Dozens of colours of light travel in one fibre side by side, each with its own data, like stations on the radio dial.' },
  { t: 'Changing networks in Frankfurt', m: 'switches in data centres', f: 'light and current', km: 0.1, ms: 0.01, d: 'The provider hands the packet to a network that has a road to America. This happens at an exchange such as DE-CIX, or over a direct cable between two companies. A router reads the address and picks the way out, millions of times a second.' },
  { t: 'Across Europe to the coast', m: 'glass fibre', f: '193 THz (light)', km: 1000, ms: 5.2, d: 'About 1,000 kilometres to a beach in the west of France or England. Every 80 kilometres or so an amplifier freshens the light, without ever turning it into electricity.' },
  { t: 'A plain building behind the beach', m: 'landing station', f: 'light', km: 0.5, ms: 0.1, d: 'Here land cable and sea cable are joined. The station also sends electricity out to sea, at several thousand volts, since the amplifiers on the sea floor have no other supply.' },
  { t: 'Over the floor of the Atlantic', m: 'sea cable', f: '193 THz (light)', km: 6600, ms: 33, d: 'The longest step, and the one that nobody can shorten: 6,600 kilometres, down to several thousand metres, in a cable as thick as a garden hose. In 33 thousandths of a second. An aeroplane needs about eight hours.' },
  { t: 'From the American beach to the data centre', m: 'glass fibre', f: '193 THz (light)', km: 500, ms: 2.7, d: 'Again a landing station, again ducts beside a road, then a hall without windows near New York.' },
  { t: 'The server answers', m: 'computer in the data centre', f: 'none', km: 0, ms: 10, d: 'The computer reads the request, takes the page from its memory and sends it off in many packets, back along the whole way. There and back, with the server\u2019s 10 milliseconds, makes about 112. Before the first line of the page can come, phone and server have to greet each other and agree on a key. That costs two more trips, so about a third of a second passes until something appears.' },
];
export default async function (el, K) {
  const { c, s, h, txt, mix } = K; const out = K.readout(); Object.assign(out.style, { margin: '8px 0 0', boxSizing: 'border-box', width: '100%' });
  let cur = 0, dot = null, seg = null;
  const st = K.stepper(el, { steps: S.map((q) => ({ t: q.t, d: q.d })), h: 330, draw(stage) {
    const box = h('div', {}); stage.append(box, out); let paint = () => {};
    K.fit(box, (w) => {
      const n = w < 560, u = w / 100, rh = n ? 150 : 175, H = rh * 2 + 62, sky = mix(c.soft, c.paper, 0.2), gnd = mix(c.line, c.soft, 0.4), sea = mix(c.d, '#ffffff', 0.78), wall = mix(c.mut, '#ffffff', 0.8), mid = mix(c.mut, '#ffffff', 0.35);
      const g1 = rh * 0.7, y2 = rh, g2 = y2 + rh * 0.42;
      const G = {}; const grp = (i, ...k) => { const g = s('g', {}, ...k); (G[i] ||= []).push(g); return g; };
      const R = (x, y, ww, hh, f, r = 0, o = {}) => s('rect', { x, y, width: ww, height: hh, rx: r, fill: f, ...o });
      const house = n ? 34 * u : 30 * u, cab = n ? 45 * u : 44 * u, ex = 66 * u, fr = n ? 88 * u : 88 * u;
      const svg = s('svg', { viewBox: `0 0 ${w} ${H}`, width: '100%', role: 'img', 'aria-label': 'The way of a packet from a sofa to a server' },
        R(0, 0, w, rh - 6, sky, 8), R(0, g1, w, rh - 6 - g1, gnd), R(0, y2, w, rh, sky, 8));
      // house in section
      const hx = 2 * u, hw = house - 4 * u, ht = g1 - (n ? 98 : 106);
      svg.append(s('path', { d: `M${hx - 4} ${ht + 24}L${hx + hw / 2} ${ht}L${hx + hw + 4} ${ht + 24}Z`, fill: mid }), R(hx, ht + 24, hw, g1 - ht - 24, '#ffffff', 0, { stroke: mid, 'stroke-width': 2.5 }));
      const px = hx + hw * 0.27, py = g1 - 24, rx = hx + hw * 0.8, ry = g1 - 40;
      svg.append(R(hx + hw * 0.08, g1 - 13, hw * 0.4, 10, mix(c.b, '#ffffff', 0.6), 3), R(hx + hw * 0.06, g1 - 24, 6, 21, mix(c.b, '#ffffff', 0.45), 3));
      grp(0, R(px - 6, py - 11, 12, 21, c.ink, 2.5), R(px - 4.4, py - 8.5, 8.8, 15, mix(c.a, '#ffffff', 0.55), 1)); svg.append(G[0][0]);
      grp(2, R(rx - 11, ry, 22, 9, c.ink, 2), s('path', { d: `M${rx - 7} ${ry}V${ry - 12}M${rx + 7} ${ry}V${ry - 12}`, stroke: c.ink, 'stroke-width': 2 }), s('path', { d: `M${rx - 13} ${ry + 10}h26`, stroke: mid, 'stroke-width': 2 })); svg.append(G[2][0]);
      const waves = grp(1, [7, 11, 15].map((r) => s('path', { d: `M${px + 5 + r * 0.7} ${py - 12 - r * 0.7}A${r} ${r} 0 0 1 ${px + 5 + r} ${py - 4}`, fill: 'none', stroke: c.b, 'stroke-width': 1.6, 'stroke-linecap': 'round' }))); svg.append(waves);
      // cabinet, local node, Frankfurt
      const cg = grp(4, R(cab - 9, g1 - 26, 18, 26, mix(c.mut, '#ffffff', 0.15), 1.5), s('path', { d: `M${cab} ${g1 - 24}v22M${cab - 6} ${g1 - 20}h3M${cab + 3} ${g1 - 20}h3`, stroke: '#fff', 'stroke-width': 1.2 })); svg.append(cg);
      const bld = (x, ww, hh, base, rows, col) => [R(x - ww / 2, base - hh, ww, hh, wall, 1, { stroke: mid, 'stroke-width': 1.5 }), Array.from({ length: rows }, (_, i) => R(x - ww / 2 + 5, base - hh + 7 + i * 13, ww - 10, 6, col || mix(c.a, '#ffffff', 0.72), 1))];
      const eg = grp(5, bld(ex, n ? 32 : 46, 44, g1, 2)); svg.append(eg);
      const fg = grp(6, bld(fr - (n ? 15 : 24), n ? 20 : 32, 74, g1, 5, mix(c.a, '#ffffff', 0.45)), bld(fr + (n ? 9 : 16), n ? 22 : 38, 52, g1, 3, mix(c.a, '#ffffff', 0.45))); svg.append(fg);
      // sea row
      const L = 13 * u, Rr = 74 * u, wl = g2 + 3, deep = y2 + rh - 20;
      const floor = `C${L + 9 * u} ${g2 + 10} ${L + 9 * u} ${deep} ${L + 18 * u} ${deep}L${43 * u} ${deep}C${46 * u} ${deep} ${46 * u} ${deep - 24} ${49 * u} ${deep - 24}S${52 * u} ${deep} ${55 * u} ${deep}L${Rr - 16 * u} ${deep}C${Rr - 8 * u} ${deep} ${Rr - 8 * u} ${g2 + 10} ${Rr} ${g2}`;
      svg.append(R(L - 2, wl, Rr - L + 4, deep - wl + 10, sea), s('path', { d: `M0 ${g2}L${L} ${g2}${floor}L${w} ${g2}V${y2 + rh}H0Z`, fill: gnd }));
      const lg = grp(8, bld(L - 6 * u, n ? 26 : 36, 26, g2, 1)); svg.append(lg);
      svg.append(...bld(Rr + 5 * u, n ? 22 : 34, 26, g2, 1).flat());
      const dc = grp(11, R(w - (n ? 60 : 118), g2 - 52, n ? 54 : 106, 52, wall, 1, { stroke: mid, 'stroke-width': 1.5 }), Array.from({ length: n ? 4 : 8 }, (_, i) => [R(w - (n ? 55 : 111) + i * 12.3, g2 - 42, 9, 37, c.ink, 1), [0, 1, 2, 3].map((k) => R(w - (n ? 53 : 109) + i * 12.3, g2 - 38 + k * 8, 5, 2.5, k % 2 ? c.d : mix(c.a, '#ffffff', 0.4)))])); svg.append(dc);
      const ship = s('path', { d: `M${36 * u} ${wl - 2}l4 7h22l5 -7zM${36 * u + 8} ${wl - 2}v-8h9v8z`, fill: mid }); svg.append(ship);
      // the wire: one path per step
      const ug = g1 + 16, p = {
        1: `M${px + 6} ${py - 6}Q${(px + rx) / 2} ${py - 34} ${rx - 10} ${ry + 2}`,
        3: `M${rx} ${ry + 9}V${ug}H${cab}V${g1}`, 4: `M${cab + 5} ${g1}V${ug}H${ex - 5}V${g1}`, 5: `M${ex + 5} ${g1}V${ug}H${fr - (n ? 15 : 24)}V${g1}`, 6: `M${fr - (n ? 15 : 24)} ${g1 - 28}H${fr + (n ? 9 : 16)}`,
        7: `M${fr + (n ? 9 : 16)} ${g1}V${ug}H${w - 3}M3 ${g2 + 13}H${L - 6 * u}V${g2}`, 8: `M${L - 6 * u} ${g2 - 12}V${g2 + 6}H${L - 2}`, 9: `M${L} ${g2 + 2}${floor}`, 10: `M${Rr + 5 * u} ${g2}V${g2 + 13}H${w - (n ? 34 : 60)}V${g2 - 3}`,
      }, wires = {};
      for (const i in p) { wires[i] = s('path', { d: p[i], fill: 'none', stroke: i === '3' ? '#b8722e' : c.a, 'stroke-width': 2.4, 'stroke-linejoin': 'round', 'stroke-dasharray': i === '1' ? '2 5' : null, 'stroke-linecap': 'round' }); svg.append(wires[i]); }
      const amps = grp(9, [0.12, 0.27, 0.42, 0.57, 0.72, 0.87].map((q) => { const a = wires[9].getPointAtLength ? q : q; return s('circle', { r: 3.6, fill: '#fff', stroke: c.a, 'stroke-width': 2, 'data-q': a }); })); svg.append(amps);
      const names = [[px + (n ? 4 : 0), ht + 24 + 10, 'phone', 0], [rx - (n ? 4 : 0), ry - 21, 'router', 2], [cab, g1 - 36, 'cabinet', 4], [ex, g1 - 54, 'local node', 5], [fr, g1 - 86, 'Frankfurt', 6], [Math.max(L - 6 * u, n ? 26 : 36), g2 - 38, n ? 'station' : 'landing station', 8], [43 * u, wl + 15, 'Atlantic', 9], [w - (n ? 33 : 65), g2 - 63, 'data centre', 11]];
      names.forEach(([x, y, t, i]) => { const e = txt(x, y, t, { a: 'middle', size: n ? 11.5 : 12.5, c: c.mut }); e.dataset.i = i; svg.append(e); });
      // time bar
      const by = rh * 2 + 24, sum = S.slice(0, 11).reduce((a, q) => a + q.ms, 0), segs = []; let bx = 0; S.slice(0, 11).forEach((q, i) => { const ww = (q.ms / sum) * w; const e = R(bx, by, Math.max(1, ww - 1), 14, mix(c.line, c.mut, 0.15), 1); segs.push([e, bx, ww]); svg.append(e); bx += ww; });
      svg.append(txt(0, by - 11, 'time so far, one way', { size: n ? 11.5 : 12.5, c: c.mut })); const tl = txt(w, by - 11, '', { a: 'end', size: 13, w: 700 }), tick = txt(0, by + 27, '', { size: 12, c: c.mut }); svg.append(tl);
      const d = s('circle', { r: 5.5, fill: c.b, stroke: '#fff', 'stroke-width': 2 }); svg.append(d); box.replaceChildren(svg);
      amps.childNodes.forEach((e) => { const q = wires[9].getPointAtLength(wires[9].getTotalLength() * +e.dataset.q); e.setAttribute('cx', q.x); e.setAttribute('cy', q.y); });
      const spot = { 0: [px, py], 2: [rx, ry + 4], 11: [w - (n ? 34 : 60), g2 - 20] };
      paint = (i) => {
        for (const k in wires) { wires[k].style.opacity = +k === i ? 1 : 0.28; wires[k].setAttribute('stroke-width', +k === i ? 4 : 2.2); }
        for (const k in G) G[k].forEach((g) => { g.style.opacity = +k === i || (k !== '1' && k !== '9' && ![0, 2, 4, 5, 6, 8, 11].includes(i)) ? 1 : k === '1' ? 0 : k === '9' ? 0.4 : 0.62; });
        svg.querySelectorAll('text[data-i]').forEach((t) => { const on = +t.dataset.i === i; t.setAttribute('fill', on ? c.ink : c.mut); t.setAttribute('font-weight', on ? 700 : 400); });
        segs.forEach(([e], k) => e.setAttribute('fill', k === i ? c.b : k < i || i === 11 ? c.a : mix(c.line, c.mut, 0.15)));
        tl.textContent = `${K.fmt(Math.round(S.slice(0, Math.min(11, i + 1)).reduce((a, q) => a + q.ms, 0) * 10) / 10)} ms`;
        seg = wires[i] || null; dot = d; const q = spot[i]; if (q) { d.setAttribute('cx', q[0]); d.setAttribute('cy', q[1]); }
      }; paint(cur);
    });
    const last = { at: 0 };
    K.loop(stage, (t) => { if (!dot) return; if (!seg) { dot.setAttribute('r', 5.5 + Math.sin(t * 3) * 1.2); return; } dot.setAttribute('r', 5.5); const L = seg.getTotalLength(), v = Math.min(1, ((t - last.at) % 3.4) / 2.6), q = seg.getPointAtLength(L * (0.5 - Math.cos(v * Math.PI) / 2)); dot.setAttribute('cx', q.x); dot.setAttribute('cy', q.y); });
    return (i) => { cur = i; paint(i); const q = S[i], km = q.km; out.set([['Travels in', q.m], ['Frequency', q.f], ['Distance', km === 0 ? 'none' : km < 1 ? `${Math.round(km * 1000)} m` : `${km.toLocaleString('en-GB')} km`], ['Takes about', `${q.ms} ms`]]); };
  } });
}
