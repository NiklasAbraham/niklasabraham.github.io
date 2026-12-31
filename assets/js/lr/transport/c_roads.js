// The roads: growth of the network, layers of a motorway, fourth-power law, condition, prestressed bridge.
export async function growth(el, K) {
  const { c } = K, R = (await K.json('c_series.json')).rows, pick = {
    traffic: ['Billion vehicle-km a year on motorways', [['all vehicles', 3, c.a]]],
    km: ['Length of the motorways, km', [['length', 1, c.b]]],
    heavy: ['Billion vehicle-km a year of heavy vehicles (lorries above 3.5 t, buses)', [['heavy vehicles', 5, c.d]]],
  };
  const box = K.h('div'), mk = (k) => { box.replaceChildren(); const [unit, S] = pick[k]; K.chart.line(box, { unit, h: 330, x: [k === 'heavy' ? 1997 : 1975, 2026], xfmt: (v) => String(Math.round(v)), marks: k === 'heavy' ? [{ x: 2009, t: 'financial crisis' }] : [{ x: 1993, t: 'with eastern states' }], series: S.map(([name, i, col]) => ({ name, c: col, points: R.filter((r) => r[i] !== null).map((r) => [r[0], r[i]]) })) }); };
  el.append(K.row(K.seg([['traffic', 'All traffic'], ['km', 'Length'], ['heavy', 'Heavy traffic']], mk, { label: 'What to show' })), box); mk('traffic');
}

export async function zeb(el, K) {
  const { c } = K;
  K.chart.stack(el, { unit: 'Share of motorway sections, per cent (survey 2013/14)', max: 100, parts: [{ key: 'a', name: 'very good', c: c.b }, { key: 'b', name: 'no action needed', c: K.mix(c.mut, '#ffffff', 0.6) }, { key: 'y', name: 'watch and plan (3.5 to 4.5)', c: c.d }, { key: 'r', name: 'act now (above 4.5)', c: c.a }],
    rows: [{ name: 'Use: safety and comfort', values: { a: 10.4, b: 83.9, y: 4.9, r: 0.8 } }, { name: 'Substance: the structure', values: { a: 16.2, b: 66.3, y: 7.4, r: 10.1 } }], fmt: (v) => K.fmt(v, 0) });
}

const poly = (K, P, fill, o = {}) => K.s('path', { d: 'M' + P.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z', fill, stroke: o.stroke || fill, 'stroke-width': o.sw || 0.6, 'stroke-linejoin': 'round' });

export async function layers(el, K) {
  const { c } = K, W = (a, t) => K.mix(a, '#ffffff', t), D = (a, t) => K.mix(a, '#000000', t);
  const L = [ // name, cm, colour, note
    ['Soil, pressed firm', 40, '#b39a7c', 'subgrade'], ['Frost protection: gravel', 41, '#cfc4b0', '41 cm'], ['Asphalt base', 22, '#6d6668', '22 cm'], ['Binder course', 8, '#524b4e', '8 cm'], ['Surface', 4, '#332c2f', '4 cm'],
  ];
  const steps = [
    { t: 'The ground is cut and levelled', d: 'Topsoil is taken away, since roots and humus rot and settle. Hills are cut and hollows filled, so that the slope stays gentle: 40 tonnes climb badly.' },
    { t: 'The soil is pressed firm', d: 'Heavy rollers squeeze the air out of the soil. Weak, wet soil is mixed with lime or cement first. A loaded plate then tests whether it gives way.' },
    { t: 'Frost protection, 41 cm', d: 'Gravel and crushed stone without fine dust. Water runs through it to the side and cannot climb up in it, so no ice can lift the road.' },
    { t: 'Asphalt base, 22 cm', d: 'The thick, strong layer. It bends a little under each axle and spreads the load. Cracks from fatigue begin at its underside, where it is stretched.' },
    { t: 'Binder, 8 cm', d: 'Just below the surface a braking or climbing lorry pushes sideways most strongly. The binder course is made of coarse, angular stone to resist this.' },
    { t: 'Surface, 4 cm', d: 'Stone-mastic asphalt: grip, little noise, and a tight roof against rain. It is the thinnest and dearest layer, and the only one that is replaced regularly.' },
    { t: 'The paver and the roller', d: 'The paver spreads the hot mix evenly, the roller follows at once. The mix must be dense before it cools; the warm colours show where it is still hot.' },
    { t: 'The load spreads downwards', d: 'About 2.9 tonnes stand on one tyre of the driven axle. On top the pressure is about 8 bar. The cone shows how the force reaches an ever larger area, until the soil can bear it.' },
    { t: 'The other design: concrete', d: 'One stiff slab of 27 cm replaces the asphalt layers. Joints are sawn so that it does not crack at random, and steel dowels carry the load across.' },
  ];
  K.stepper(el, { steps, h: 400, draw(stage) {
    let cur = 0; const hold = K.h('div'); stage.append(hold);
    const draw = () => {
      const w = Math.min(860, hold.clientWidth || 800), n = w < 560, H = n ? 350 : 400, cx = n ? w * 0.25 : w * 0.31, u = n ? w * 0.30 / 100 : 2.75, zk = n ? 1.42 : 1.72;
      const P = (x, y, z) => [cx + (x - y) * u * 0.87, H - 28 - (n ? 40 : 62) * 1 - (x + y - 100) * u * 0.30 - z * zk + (n ? 0 : 2)];
      const g = K.s('svg', { viewBox: `0 0 ${w} ${H}`, width: '100%', role: 'img', 'aria-label': steps[cur].t });
      const X = 100, Y = 62, box = (x0, x1, y0, y1, z0, z1, col, op) => { const q = K.s('g', op ? { opacity: op } : {}); q.append(poly(K, [P(x0, y0, z0), P(x1, y0, z0), P(x1, y0, z1), P(x0, y0, z1)], D(col, 0.12)), poly(K, [P(x0, y0, z0), P(x0, y1, z0), P(x0, y1, z1), P(x0, y0, z1)], D(col, 0.28)), poly(K, [P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1)], W(col, 0.12))); return q; };
      const conc = cur === 8, set = conc ? [L[0], L[1], ['Asphalt or bound base', 10, '#6d6668', 'about 10 cm'], ['Concrete slab', 27, '#c9cccd', '27 cm']] : L;
      const count = [1, 1, 2, 3, 4, 5, 5, 5, 4][cur]; let z = 0; const lab = [], tops = [0];
      set.slice(0, count).forEach((q, i) => {
        const hot = cur >= 3 && cur <= 5 && i === count - 1; // each higher layer is set back so that all are seen, like a cut model
        const back = i * (n ? 7 : 8); g.append(box(back * 0.0 + 0, X - back * 1.4, 0, Y, z, z + q[1], hot ? K.mix(q[2], c.a, 0.12) : q[2]));
        // stones on the front face
        if (i === 1 || i === 2 || (conc && i === 3)) { let sd = 7 + i; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647); for (let k = 0; k < (n ? 40 : 90); k++) { const p = P(2 + rnd() * (X - back * 1.4 - 4), 0, z + 2 + rnd() * (q[1] - 4)); g.append(K.s('circle', { cx: p[0], cy: p[1], r: (i === 1 ? 1.2 : 0.9) + rnd() * 1.5, fill: i === 1 ? D(q[2], 0.26) : W(q[2], 0.28) })); } }
        lab.push([q[0], q[3], z + q[1] / 2, X - back * 1.4, i === count - 1]); z += q[1]; tops.push(z);
      });
      if (cur === 0) for (let k = 0; k < 9; k++) { const p = P(8 + k * 10, 6 + (k * 23) % 50, 40); g.append(K.s('path', { d: `M${p[0]} ${p[1]}q-3 -7 -5 -9M${p[0]} ${p[1]}q1 -8 3 -11`, stroke: '#7d8a55', fill: 'none', 'stroke-width': 1.6 })); }
      const cyl = (x, y, r, col) => { const a = P(x, y, z + r), b = P(x, y + 26, z + r), R = r * zk; g.append(K.s('path', { d: `M${b[0]} ${b[1] - R}L${a[0]} ${a[1] - R}A${R * 0.9} ${R} 0 0 1 ${a[0]} ${a[1] + R}L${b[0]} ${b[1] + R}Z`, fill: W(col, 0.2) }), K.s('ellipse', { cx: a[0], cy: a[1], rx: R * 0.9, ry: R, fill: col, stroke: D(col, 0.3) }), K.s('ellipse', { cx: a[0], cy: a[1], rx: R * 0.2, ry: R * 0.22, fill: D(col, 0.4) })); };
      if (cur === 1) { cyl(30, 16, 9, '#8d9297'); g.append(box(36, 56, 16, 42, z + 8, z + 22, c.d)); cyl(60, 16, 8, '#4b4649'); }
      if (cur === 6) {
        const mat = [[0, 22, 60], [22, 34, 110], [34, 46, 160]]; mat.forEach(([a, b, T]) => g.append(poly(K, [P(a, 14, z + 0.4), P(b, 14, z + 0.4), P(b, 50, z + 0.4), P(a, 50, z + 0.4)], K.mix('#332c2f', c.a, (T - 40) / 150))));
        cyl(9, 16, 8, '#8d9297'); g.append(box(12, 26, 16, 42, z + 8, z + 20, c.d)); cyl(27, 16, 8, '#8d9297');
        g.append(box(45, 48, 12, 52, z, z + 6, '#8d9297'), box(48, 62, 16, 48, z + 1, z + 20, c.a));
        const a = P(4, 60, z + (n ? 26 : 24)), b = P(52, 16, z + 33); g.append(K.txt(a[0], a[1], 'roller', { a: 'middle', size: 13, w: 600 }), K.txt(b[0], b[1] - 8, 'paver', { a: 'middle', size: 13, w: 600 }));
      }
      if (cur === 7) {
        const top = P(34, 0, z), bot = P(34, 0, 0), rows = [[z, 5], [z - 12, 10], [z - 34, 22], [z - 75, 42]];
        g.append(K.s('path', { d: 'M' + rows.map(([q, r]) => P(34 - r / 1.5, 0, q).join(' ')).join('L') + 'L' + rows.slice().reverse().map(([q, r]) => P(34 + r / 1.5, 0, q).join(' ')).join('L') + 'Z', fill: c.a, opacity: 0.42 }));
        cyl(34, 0, 17, '#3a3437'); const m = P(34, 0, z + 48); g.append(K.txt(m[0], m[1] - 6, '2.9 t on one tyre', { a: 'middle', w: 600, c: c.a }));
      }
      if (conc) { [22, 44].forEach((x) => { const a = P(x, 0, z), b = P(x, Y, z), d = P(x, 0, z - 9); g.append(K.s('path', { d: `M${b[0]} ${b[1]}L${a[0]} ${a[1]}L${d[0]} ${d[1]}`, stroke: c.ink, fill: 'none', 'stroke-width': 1.6 })); const p = P(x - 5, 0, z - 14), q = P(x + 5, 0, z - 14); g.append(K.s('path', { d: `M${p[0]} ${p[1]}L${q[0]} ${q[1]}`, stroke: c.a, 'stroke-width': 4, 'stroke-linecap': 'round' })); }); const m = P(44, 0, z); g.append(K.txt(m[0], m[1] - (n ? 62 : 86), 'joint and dowel', { a: 'middle', c: c.a, w: 600 })); }
      // labels on the right with leaders, spread so that they never touch
      const lx = P(X, 0, 0)[0] + (n ? 14 : 30), gap = 34; const ys = lab.map((q) => P(q[3], 0, q[2])[1]); for (let i = 1; i < ys.length; i++) ys[i] = Math.min(ys[i], ys[i - 1] - gap); const over = 16 - ys[ys.length - 1]; if (over > 0) for (let i = 0; i < ys.length; i++) ys[i] += over;
      lab.forEach((q, i) => { const p = P(q[3], 0, q[2]), hi = q[4] && cur < 6; g.append(K.s('path', { d: `M${p[0] + 1} ${p[1]}L${lx - 6} ${ys[i]}`, stroke: hi ? c.a : c.mut, 'stroke-width': 1, fill: 'none' }), K.txt(lx, ys[i] - 7, n ? q[0].split(/[:,]/)[0] : q[0], { size: n ? 12 : 13.5, w: 600, c: hi ? c.a : c.ink }), K.txt(lx, ys[i] + 8, q[1], { size: 12, c: c.mut })); });
      hold.replaceChildren(g);
    };
    K.fit(hold, draw); return (i) => { cur = i; draw(); };
  } });
}

export async function axle(el, K) {
  const { c } = K, car = 2 * 0.075 ** 4; let G = 40;
  const loads = (g) => { const f = (g - 14) / 26, a = 5.5 + 1.5 * f, b = 4 + 7.5 * f, t = (g - a - b) / 3; return [a, b, t, t, t]; };
  const hold = K.h('div'), out = K.readout();
  const draw = () => {
    const w = hold.clientWidth || 800, n = w < 560, H = n ? 270 : 360, k = (w - 40) / 16.5, A = loads(G), x = [1.4, 5.1, 11.1, 12.4, 13.7], base = n ? 105 : Math.min(190, 60 + k * 3.2), s = K.s('svg', { viewBox: `0 0 ${w} ${H}`, width: '100%', role: 'img', 'aria-label': 'Lorry with the load and the wear of each axle' }), X = (m) => 20 + m * k, h4 = Math.min(4 * k, base - 12);
    s.append(K.s('rect', { x: X(2.9), y: base - h4, width: 13.6 * k, height: h4 * 0.72, rx: 3, fill: K.mix(c.mut, "#ffffff", 0.75), stroke: c.mut }));
    const f = (G - 14) / 26; s.append(K.s('rect', { x: X(3.05), y: base - h4 + h4 * 0.70 - h4 * 0.62 * f, width: 13.3 * k, height: h4 * 0.62 * f, fill: K.mix(c.b, '#ffffff', 0.45) }));
    s.append(K.s('path', { d: `M${X(0)} ${base - k * 0.5}V${base - h4 * 0.66}Q${X(0.05)} ${base - h4 * 0.9} ${X(0.5)} ${base - h4 * 0.92}H${X(2.4)}V${base - k * 0.5}Z`, fill: c.ink }), K.s('rect', { x: X(0), y: base - k * 0.75, width: 6 * k, height: k * 0.3, fill: c.ink }));
    s.append(K.s('line', { x1: 0, x2: w, y1: base, y2: base, stroke: c.ink, 'stroke-width': 2 }));
    A.forEach((a, i) => { const e = (a / 10) ** 4, hgt = Math.max(1, e / 1.75 * (H - base - 52)); s.append(K.s('circle', { cx: X(x[i]), cy: base - 0.5 * k, r: 0.5 * k, fill: '#3a3437', stroke: '#fff' }), K.txt(X(x[i]), base + 15, a.toFixed(1) + (n ? '' : ' t'), { a: 'middle', size: n ? 12 : 13, w: 600 }), K.s('rect', { x: X(x[i]) - (n ? 9 : 16), y: base + 28, width: n ? 18 : 32, height: hgt, fill: c.a })); });
    s.append(K.txt(X(8.3), H - 12, n ? 'wear per axle' : 'red: wear of the road by each axle', { a: 'middle', c: c.a, size: 13 }));
    const E = A.reduce((t, a) => t + (a / 10) ** 4, 0); hold.replaceChildren(s);
    out.set([['Weight', G.toFixed(0) + ' t'], ['Wear, in passes of a 10 t axle', E.toFixed(2)], ['Equals this many cars', K.fmt(Math.round(E / car / 100) * 100)], ['Share of the driven axle', Math.round((A[1] / 10) ** 4 / E * 100) + ' %']]);
  };
  const sl = K.slider({ label: 'Total weight of the lorry', min: 14, max: 48, step: 1, value: 40, fmt: (v) => v + ' t' + (v > 40 ? ' (overloaded)' : v <= 14 ? ' (empty)' : ''), on: (v) => { G = +v; draw(); } });
  el.append(K.row(sl), hold, out); K.fit(hold, draw);
}

export async function bridge(el, K) {
  const { c } = K, steps = [
    { t: 'A beam bends', d: 'A lorry stands on a concrete beam. The beam sags. Its top is squeezed, its underside is pulled apart.', sag: 1, truck: 1 },
    { t: 'Concrete cannot bear being pulled', d: 'It bears about ten times more squeezing than pulling. Without steel, cracks open at the bottom and the beam breaks.', sag: 1.5, truck: 1, crack: 3 },
    { t: 'Cables are laid inside', d: 'Steel cables run through ducts in the beam, low in the middle and high at the ends.', sag: 0, cable: 1 },
    { t: 'The cables are stretched', d: 'Presses pull the cables with great force and anchor them at the ends. They squeeze the concrete and lift the beam slightly, before any lorry has come.', sag: -0.5, cable: 2 },
    { t: 'Now the lorry comes', d: 'Its weight only takes away part of the squeezing. The underside is still pressed together, and no crack opens.', sag: 0, cable: 2, truck: 1 },
    { t: 'More and heavier lorries', d: 'Built for lorries of 24 to 38 tonnes, the beam now carries 40, and far more of them. Every pass bends steel and concrete a little.', sag: 0.35, cable: 2, truck: 3 },
    { t: 'Wires break unseen', d: 'Damp from the building years starts tiny cracks in sensitive steel. One wire after another snaps inside the duct. On the outside nothing shows.', sag: 0.5, cable: 3, truck: 1 },
    { t: 'The reserve is gone', d: 'When too few wires are left, the squeezing no longer reaches. The beam can give way without much warning. So bridges with such steel are listed, listened to with microphones, and renewed.', sag: 2.2, cable: 4, truck: 0, crack: 4 },
  ];
  K.stepper(el, { steps, h: 300, draw(stage) {
    const hold = K.h('div'); stage.append(hold); let cur = 0, val = 1, to = 1;
    const paint = () => {
      const q = steps[cur], w = hold.clientWidth || 800, n = w < 560, H = n ? 250 : 300, x0 = w * 0.07, x1 = w * 0.93, y0 = n ? 110 : 120, th = n ? 50 : 66, g = K.s('svg', { viewBox: `0 0 ${w} ${H}`, width: '100%', role: 'img', 'aria-label': q.t }), sg = (t) => val * (n ? 13 : 18) * Math.sin(Math.PI * t), pt = (t, d) => [x0 + (x1 - x0) * t, y0 + sg(t) + d], line = (d, a = 0, b = 1) => Array.from({ length: 41 }, (_, i) => pt(a + (b - a) * i / 40, typeof d === 'function' ? d(a + (b - a) * i / 40) : d).map((v) => v.toFixed(1)).join(' ')).join('L');
      [x0 + 14, x1 - 14].forEach((x) => g.append(K.s('path', { d: `M${x - 20} ${y0 + th + 5}h40v${H - y0 - th - 30}h-40Z`, fill: '#b9b3ab' })));
      const back = line(th).split('L').reverse().join('L'); g.append(K.s('path', { d: 'M' + line(0) + 'L' + back + 'Z', fill: '#d5d2cc', stroke: '#8c8683', 'stroke-width': 1.2 }));
      const comp = (d, col, o) => g.append(K.s('path', { d: 'M' + line(d, 0.15, 0.85), stroke: col, 'stroke-width': n ? 7 : 10, fill: 'none', opacity: o }));
      if (q.truck && !q.cable) { comp(8, c.b, 0.75); comp(th - 8, c.a, 0.75); }
      if (q.cable >= 2 && q.cable < 4) comp(th - 9, c.b, q.cable === 3 ? 0.25 : q.truck ? 0.4 : 0.8);
      if (q.cable) { const cb = (o) => (t) => 14 + o + (th - 32) * Math.sin(Math.PI * t); for (let i = 0; i < 3; i++) { const o = i * 4, broken = (q.cable === 3 && i === 1) || (q.cable === 4 && i < 2); if (broken) { g.append(K.s('path', { d: 'M' + line(cb(o), 0, 0.46) + 'M' + line(cb(o), 0.53, 1), stroke: c.a, 'stroke-width': 1.8, fill: 'none' })); } else g.append(K.s('path', { d: 'M' + line(cb(o)), stroke: c.ink, 'stroke-width': 1.8, fill: 'none' })); }
        if (q.cable === 2 && !q.truck) [[x0 - 2, -1], [x1 + 2, 1]].forEach(([x, s]) => { const y = y0 + 18, L = w * 0.05; g.append(K.s('path', { d: `M${x} ${y}h${s * L}m${-s * 7} -5l${s * 7} 5l${-s * 7} 5`, stroke: c.a, 'stroke-width': 2.5, fill: 'none' })); }); }
      for (let i = 0; i < (q.crack || 0); i++) { const t = 0.5 + (i - (q.crack - 1) / 2) * 0.055, p = pt(t, th), m = Math.abs(i - (q.crack - 1) / 2) < 1 ? 0.72 : 0.42; g.append(K.s('path', { d: `M${p[0] - 3} ${p[1] + 1}L${p[0]} ${p[1] - th * m}L${p[0] + 3} ${p[1] + 1}Z`, fill: c.ink })); }
      const S = n ? 5.4 : 8; for (let i = 0; i < (q.truck || 0); i++) { const t = 0.5 + (i - (q.truck - 1) / 2) * (n ? 0.29 : 0.24), p = pt(t, 0), L = 16.5 * S, X = p[0] - L / 2, Y = p[1]; g.append(K.s('g', {}, K.s('rect', { x: X, y: Y - 4 * S, width: 13.4 * S, height: 2.9 * S, rx: 2, fill: K.mix(c.b, '#ffffff', 0.2) }), K.s('path', { d: `M${X + 14 * S} ${Y - S * 0.7}v${-3 * S}h${S * 1.8}q${S * 0.7} 0 ${S * 0.7} ${S}v${2 * S}Z`, fill: c.ink }), [1.6, 2.9, 4.2, 11.6, 15.2].map((m) => K.s('circle', { cx: X + m * S, cy: Y - S * 0.5, r: S * 0.52, fill: '#2f292c' })))); }
      const T = (x, y, s, col) => g.append(K.txt(x, y, s, { a: 'middle', size: n ? 12 : 13.5, w: 600, c: col })), yb = H - 14;
      T(w / 2, yb - 4, ['blue: squeezed · red: pulled', 'cracks open where it is pulled', 'cables in ducts, still loose', 'blue: the concrete is squeezed in advance', 'still squeezed underneath: no cracks', 'the reserve shrinks', 'red: broken wires, hidden from outside', 'cables torn, cracks open, no reserve'][cur], cur === 0 ? c.mut : [1, 6, 7].includes(cur) ? c.a : c.b);
      hold.replaceChildren(g);
    };
    K.fit(hold, paint); K.loop(hold, (t, dt) => { if (Math.abs(to - val) > 0.01) { val += (to - val) * Math.min(1, dt * 4); paint(); } });
    return (i) => { cur = i; to = steps[i].sag; if (K.still()) val = to; paint(); };
  } });
}
