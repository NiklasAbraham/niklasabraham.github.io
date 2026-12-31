import { scene } from './alib.js';
const TAU = Math.PI * 2, D = Math.PI / 180;
const STEPS = [
  ['A magnet on a shaft', 'In the middle sits a magnet with a north pole (N) and a south pole (S). The thin lines are its magnetism. It leaves at N, passes through the steel ring outside and comes back at S. Nothing moves yet, so nothing is generated.', 0, ['f'], 0],
  ['One coil in the ring', 'A copper wire runs through the ring on one side and comes back on the other. You see it cut through, so it appears as two dots. The magnet is still at rest, so there is no voltage yet. Only a change counts, however strong the magnet is.', 0, ['A'], 0],
  ['The north pole passes the wire', 'Now the rotor turns. When the north pole sweeps past the upper wire, the magnetism there is strongest and the push on the electrons is greatest. The voltage is at its peak.', 0, ['A'], 1],
  ['A quarter turn later: nothing', 'The poles are now a quarter turn away from the wire. No magnetism cuts through it, and for an instant the voltage is zero.', 90, ['A'], 1],
  ['Half a turn: the other way', 'The south pole passes the same wire. The push is as strong as before and points the other way. This is why the current alternates: nobody planned it, the turning magnet does it.', 180, ['A'], 1],
  ['One turn, one wave', 'After a full turn everything is as it was at the start. In a European power plant with this kind of rotor it takes a fiftieth of a second: 50 turns and 50 waves per second, or 3,000 turns per minute.', 330, ['A'], 2],
  ['Two more coils', 'There is room in the ring. A second and a third coil sit a third of a turn further on. The same magnet passes them one after the other, so they give the same wave, each a third of a turn later.', 120, ['A', 'B', 'C'], 2],
  ['The three always add up to nothing', 'Pick any angle and add the three voltages: the sum is zero. This is why three wires are enough and no fourth is needed for the way back, as long as all three are loaded alike.', 40, ['A', 'B', 'C'], 2],
  ['A magnet that can be turned up', 'In a real plant the magnet is a coil too. Direct current from the exciter flows through the copper on the rotor. More of this current makes a stronger magnet and a higher voltage. Try the slider.', 40, ['A', 'B', 'C', 'X'], 2],
  ['The brake', 'As soon as a customer draws current, the coils in the ring become magnets themselves and pull against the rotor. To keep it turning, the turbine has to push. All the fuel of a power plant is spent against this pull.', 60, ['A', 'B', 'C', 'P'], 2],
];
export default function (el, K) {
  const c = K.c, col = { A: c.a, B: c.b, C: c.d }, ph = { A: 0, B: 120, C: 240 }; let ang = 0, exc = 1, mode = 0, paint = () => {}, wake = () => {}, setFor = -1;
  const out = K.readout();
  const sA = K.slider({ label: 'Turn the rotor', min: 0, max: 360, step: 1, value: 0, fmt: (v) => K.fmt(v, 0) + '°', on: (v) => { mode = 0; ang = v; play.textContent = 'Let it turn'; paint(); } }), sX = K.slider({ label: 'Exciter current', min: 0, max: 120, step: 5, value: 100, fmt: (v) => v + ' %', on: (v) => { exc = v / 100; paint(); } });
  const play = K.button('Let it turn', () => { mode = mode ? 0 : 2; play.textContent = mode ? 'Stop' : 'Let it turn'; wake(); });
  const st = K.stepper(el, { steps: STEPS.map(([t, d]) => ({ t, d })), draw: (stage) => scene(stage, K, (w) => {
    const n = w < 600, R = n ? Math.min(138, w * 0.4) : 160, W = w, H = n ? R * 2 + 210 : 372, cx = n ? w / 2 : R + 14, cy = R + 10, X0 = n ? 34 : 2 * R + 76, X1 = w - 12, Y = n ? 2 * R + 112 : 176, A = n ? 66 : 108;
    const sv = K.s('svg', { viewBox: `0 0 ${W} ${H}`, width: '100%', role: 'img', 'aria-label': 'Generator seen from the end of the shaft, with the voltages' }), ri = R * 0.68, rr = R * 0.6;
    sv.append(K.s('circle', { cx, cy, r: R, fill: K.mix(c.line, c.ink, 0.12), stroke: c.mut, 'stroke-width': 1 }), K.s('circle', { cx, cy, r: ri, fill: c.paper, stroke: c.mut, 'stroke-width': 0.8 }));
    for (let i = 0; i < 36; i++) { const a = i * 10 * D; sv.append(K.s('line', { x1: cx + ri * Math.sin(a), y1: cy - ri * Math.cos(a), x2: cx + (ri + R * 0.05) * Math.sin(a), y2: cy - (ri + R * 0.05) * Math.cos(a), stroke: c.mut, 'stroke-width': 0.8 })); }
    const rot = K.s('g', {}), fl = K.s('g', { fill: 'none', stroke: c.mut, 'stroke-width': 1.1, opacity: 0.7 });
    for (const q of [-1, 1]) for (const k of [0.16, 0.36, 0.56]) { const x = q * k * rr, o = q * (ri + (R - ri) * (0.35 + 0.8 * k)); fl.append(K.s('path', { d: `M${x} ${-rr * 0.9}L${x * 1.25} ${-ri * 0.99}C${x * 1.7} ${-R * 0.9} ${o} ${-R * 0.62} ${o} 0C${o} ${R * 0.62} ${x * 1.7} ${R * 0.9} ${x * 1.25} ${ri * 0.99}L${x} ${rr * 0.9}` })); }
    const xs = rr * 0.72, ys = Math.sqrt(rr * rr - xs * xs), half = (u) => `M${-xs} 0L${-xs} ${-u * ys}A${rr} ${rr} 0 0 ${u > 0 ? 1 : 0} ${xs} ${-u * ys}L${xs} 0Z`;
    const wd = K.s('g', {}); for (const q of [-1, 1]) for (let k = 0; k < 4; k++) wd.append(K.s('circle', { cx: q * (xs + 5 + (k % 2) * 7), cy: (k < 2 ? -1 : 1) * R * 0.06, r: R * 0.032, fill: K.mix(c.d, c.a, 0.45), stroke: c.paper, 'stroke-width': 0.7 }));
    rot.append(fl, K.s('path', { d: half(1), fill: c.ink }), K.s('path', { d: half(-1), fill: K.mix(c.mut, c.paper, 0.35) }), wd, K.s('circle', { r: R * 0.11, fill: K.mix(c.line, c.ink, 0.25), stroke: c.paper, 'stroke-width': 1.5 }));
    const tN = K.txt(0, 0, 'N', { a: 'middle', size: 18, w: 700, c: c.paper }), tS = K.txt(0, 0, 'S', { a: 'middle', size: 18, w: 700, c: c.ink }); sv.append(rot, tN, tS);
    const wires = {}, curves = {}, dots = {}; const rw = (ri + R) / 2;
    for (const k of 'ABC') { const g = K.s('g', {}); wires[k] = [0, 180].map((o) => { const a = (ph[k] + o) * D, x = cx + rw * Math.sin(a), y = cy - rw * Math.cos(a), r = R * 0.085, m = K.s('g', { stroke: c.paper, 'stroke-width': 2, 'stroke-linecap': 'round' }), dot = K.s('circle', { cx: x, cy: y, r: r * 0.32, fill: c.paper }), cr = K.s('path', { d: `M${x - r * 0.45} ${y - r * 0.45}l${r * 0.9} ${r * 0.9}M${x + r * 0.45} ${y - r * 0.45}l${-r * 0.9} ${r * 0.9}` }); m.append(cr); g.append(K.s('circle', { cx: x, cy: y, r, fill: col[k], stroke: c.paper, 'stroke-width': 1.5 }), dot, m); return { dot, cr, s: o ? -1 : 1 }; }); wires[k].g = g; sv.append(g); }
    const sx = (a) => X0 + (a / 360) * (X1 - X0);
    sv.append(K.txt(X0, Y - A - 20, 'Voltage in each coil', { size: 13, w: 600 }), K.s('line', { x1: X0, x2: X1, y1: Y, y2: Y, stroke: c.mut }), ...[0, 90, 180, 270, 360].map((a) => [K.s('line', { x1: sx(a), x2: sx(a), y1: Y - A, y2: Y + A, stroke: c.line }), K.txt(sx(a), Y + A + 15, ['0', '¼', '½', '¾', '1 turn'][a / 90], { a: a === 360 ? 'end' : 'middle', size: 12.5, c: c.mut })]).flat(), K.txt(X0 - 8, Y - A * 0.85, '+', { a: 'end', size: 15, c: c.mut }), K.txt(X0 - 8, Y + A * 0.85, '−', { a: 'end', size: 15, c: c.mut }));
    const cur = K.s('line', { y1: Y - A, y2: Y + A, stroke: c.ink, 'stroke-width': 1 }); sv.append(cur);
    for (const k of 'ABC') { curves[k] = [K.s('path', { fill: 'none', stroke: col[k], 'stroke-width': 1.4, opacity: 0.35 }), K.s('path', { fill: 'none', stroke: col[k], 'stroke-width': 3 })]; dots[k] = K.s('circle', { r: 5.5, fill: col[k], stroke: c.paper, 'stroke-width': 1.5 }); sv.append(...curves[k], dots[k]); }
    const brake = K.s('g', { fill: 'none', stroke: c.ink, 'stroke-width': 3, 'stroke-linecap': 'round' }); const ar = rr * 0.42; brake.append(K.s('path', { d: `M${cx + ar} ${cy}A${ar} ${ar} 0 0 0 ${cx} ${cy - ar}`, stroke: c.d }), K.s('path', { d: `M${cx + 9} ${cy - ar - 8}L${cx} ${cy - ar}L${cx + 9} ${cy - ar + 8}`, stroke: c.d })); sv.append(brake);
    const P = (a, k, e = exc) => 0.8 * e * Math.cos((a - ph[k]) * D);
    let shown = ['f'], step = 0;
    paint = () => {
      const a = ((ang % 360) + 360) % 360; rot.setAttribute('transform', `translate(${cx} ${cy}) rotate(${a})`); const q = rr * 0.62; tN.setAttribute('x', cx + q * Math.sin(a * D)); tN.setAttribute('y', cy - q * Math.cos(a * D)); tS.setAttribute('x', cx - q * Math.sin(a * D)); tS.setAttribute('y', cy + q * Math.cos(a * D)); fl.setAttribute('opacity', 0.25 + 0.5 * exc); cur.setAttribute('x1', sx(a)); cur.setAttribute('x2', sx(a));
      const still = step < 2; for (const k of 'ABC') { const on = shown.includes(k), v = still ? 0 : P(a, k); wires[k].g.style.opacity = on ? 1 : 0; curves[k].forEach((p) => (p.style.opacity = on && !still ? '' : 0)); dots[k].style.opacity = on ? 1 : 0; if (!on) continue;
        const line = (to) => { let d = ''; for (let x = 0; x <= to; x += 4) d += (d ? 'L' : 'M') + sx(x).toFixed(1) + ' ' + (Y - A * P(x, k)).toFixed(1); return d; }; curves[k][0].setAttribute('d', line(360)); curves[k][1].setAttribute('d', line(a) || 'M0 0'); dots[k].setAttribute('cx', sx(a)); dots[k].setAttribute('cy', Y - A * v);
        wires[k].forEach((q) => { const u = v * q.s; q.dot.setAttribute('opacity', u > 0.03 ? Math.min(1, 0.25 + u) : 0); q.cr.setAttribute('opacity', u < -0.03 ? Math.min(1, 0.25 - u) : 0); }); }
      const vs = 'ABC'.split('').filter((k) => shown.includes(k)).map((k) => [`Coil ${'ABC'.indexOf(k) + 1}`, `${K.fmt(still ? 0 : (P(a, k) / 0.8) * 100, 0)} %`]); if (vs.length === 3) vs.push(['Sum', '0 %']); out.set(vs.length ? vs : 'The magnet stands still. No coil, no voltage.');
    };
    stage.replaceChildren(sv);
    const L = K.loop(sv, (t, dt) => { if (mode && dt) { ang = (ang + dt * 60) % 360; sA.set(Math.round(ang), true); paint(); } }); wake = () => L.play(true);
    return (i) => { step = i; const s = STEPS[i]; shown = s[3]; if (setFor !== i) { setFor = i; ang = s[2]; mode = s[4] === 2 ? 2 : 0; if (i !== 8) { exc = 1; sX.set(100, true); } sA.set(ang, true); play.textContent = mode ? 'Stop' : 'Let it turn'; } sA.style.display = play.style.display = i > 1 ? '' : 'none'; sX.style.display = i === 8 ? '' : 'none'; wd.setAttribute('opacity', shown.includes('X') || i > 7 ? 1 : 0.35); brake.style.opacity = shown.includes('P') ? 1 : 0; paint(); };
  }) });
  st.stage.after(K.row(sA, play, sX), out);
}
