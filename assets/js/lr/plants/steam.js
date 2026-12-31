import { scene, camera, light } from './alib.js';
// Loop with the data of Flamanville 3 (NEI 2010): 75 bar, 290 °C, condenser 46 mbar. Volumes per kg from steam tables.
const S = [
  ['Start with a kilogram of water', 'One litre of very clean water waits at the pump. It has already been round this loop many times and will go round again. The plant loses hardly any of it.', 'pump', [0.046, 31, 'one litre', 'water'], 0.0, [430, 180]],
  ['The pump squeezes it', 'The pump pushes the water into the boiler against a pressure of 75 bar, as much as at 750 metres under the sea. That costs little work, because water takes up so little room.', 'pump', [75, 32, 'one litre', 'water'], 0.07, [330, 180]],
  ['The fire heats it', 'Something hot stands on the other side of the tubes: a coal flame, the water from a reactor, burning wood. For the loop it makes no difference. The water warms up.', 'boiler', [75, 200, 'just over a litre', 'water'], 0.29, [130, 180]],
  ['It boils at 290 degrees', 'Under 75 bar water does not boil at 100 °C but at about 290 °C. As steam the kilogram needs about 25 litres, twenty times the room it had before.', 'boiler', [75, 290, 'about 25 litres', 'steam'], 0.37, [130, 100]],
  ['Through a pipe to the turbine', 'The steam is hot and tightly pressed, and there is only one way out. It leaves through thick pipes. Valves here decide how much power the plant makes.', 'pipe', [75, 290, 'about 25 litres', 'steam'], 0.54, [270, 80]],
  ['The first wheels', 'Fixed blades aim the steam, moving blades are pushed aside by it. Each pair of rows takes a little pressure and turns it into motion of the shaft.', 'turbine', [20, 212, 'about 100 litres', 'steam'], 0.70, [420, 110]],
  ['Room to grow', 'The pressure falls and the steam swells. The wheels have to become larger from row to row. At the last one the kilogram fills about 27 cubic metres, a small room, and has grown a thousandfold.', 'turbine', [0.046, 31, 'about 27,000 litres', 'steam with fine drops'], 0.785, [470, 130]],
  ['The shaft turns the generator', 'All wheels sit on one shaft, and the generator is at its end. Of the heat from the fire, a bit more than 38 per cent leaves here as electricity.', 'gen', [0.046, 31, 'about 27,000 litres', 'steam with fine drops'], 0.79, [620, 110]],
  ['The condenser', 'Below the turbine the steam meets thousands of cool tubes and turns to water. A roomful becomes a litre again. What stays behind is a near vacuum, and it pulls more steam through the turbine.', 'cond', [0.046, 31, 'one litre', 'water'], 0.89, [500, 270]],
  ['Where the rest of the heat goes', 'The tubes are cooled with sea water, here 61 cubic metres every second. It goes back about 11 degrees warmer. It carries away more than half of all the heat that the fire has made.', 'cool', [0.046, 31, 'one litre', 'water'], 0.90, [540, 290]],
  ['And round again', 'The water runs back to the pump. In one round it has carried heat from the fire to the turbine and left the remainder in the condenser. The loop runs day and night without a pause.', null, [0.046, 31, 'one litre', 'water'], 0.98, [390, 180]],
];
export default function (el, K) {
  const c = K.c, out = K.readout();
  const st = K.stepper(el, { steps: S.map(([t, d]) => ({ t, d })), draw: (stage) => scene(stage, K, (w) => {
    const n = w < 600, F = n ? 14.5 : 13, vw = n ? 410 : 780, rat = n ? 0.92 : 0.5, sv = K.s('svg', { width: '100%', role: 'img', 'aria-label': 'Steam loop: boiler, turbine, generator, condenser and pump' }), G = {}, g = (k) => (G[k] = K.s('g', {})), cam = camera(sv, K, rat);
    sv.style.aspectRatio = `1 / ${rat}`; const hot = c.a, steam = K.mix(c.a, c.paper, 0.62), wat = c.b, steel = K.mix(c.line, c.ink, 0.1), dk = K.mix(c.mut, c.ink, 0.25), T = (x, y, t, o) => K.txt(x, y, t, { size: F, w: 600, halo: true, ...o });
    const P = 'M430 338L330 338L330 300L330 338L110 338L110 300L110 70L110 40L330 40L330 92L360 118L470 118L505 170L505 250L505 338L430 338';
    const base = K.s('g', {}, K.s('path', { d: 'M20 372L770 372', stroke: c.line, 'stroke-width': 2 }));
    // pipes
    const pipe = g('pipe'); const pw = (d, col, ww) => [K.s('path', { d, fill: 'none', stroke: dk, 'stroke-width': ww + 3, 'stroke-linejoin': 'round' }), K.s('path', { d, fill: 'none', stroke: col, 'stroke-width': ww, 'stroke-linejoin': 'round' })];
    pipe.append(...pw('M110 62L110 40L330 40L330 96', steam, 13)); const feed = g('feed'); feed.append(...pw('M505 330L505 338L110 338L110 300', K.mix(wat, c.paper, 0.35), 9));
    // boiler
    const b = g('boiler'); b.append(K.s('rect', { x: 50, y: 58, width: 120, height: 250, rx: 26, fill: steel, stroke: dk, 'stroke-width': 1.5 }), K.s('rect', { x: 62, y: 70, width: 96, height: 226, rx: 18, fill: K.mix(steam, c.paper, 0.45) }), K.s('path', { d: 'M62 160H158V278a18 18 0 0 1 -18 18H80a18 18 0 0 1 -18 -18Z', fill: K.mix(wat, c.paper, 0.45) }));
    for (let i = 0; i < 4; i++) b.append(K.s('path', { d: `M${76 + i * 18} 308V${196 - i * 4}a6 6 0 0 1 12 0V308`, fill: 'none', stroke: hot, 'stroke-width': 4 })); const bub = [...Array(12)].map((_, i) => { const q = K.s('circle', { cx: 72 + ((i * 37) % 78), r: 2.4 + (i % 3), fill: c.paper, opacity: 0.85 }); b.append(q); return q; });
    b.append(K.s('path', { d: 'M74 312H150', stroke: hot, 'stroke-width': 7, 'stroke-linecap': 'round' }), T(110, 325, '', {}), T(110, 356, 'heat from any fire', { a: 'middle', c: K.mix(hot, c.ink, 0.2) }), T(180, 90, 'boiler'));
    // condenser
    const cd = g('cond'); cd.append(K.s('path', { d: 'M440 176H570L590 210V318H420V210Z', fill: steel, stroke: dk, 'stroke-width': 1.5 }), K.s('path', { d: 'M449 184H561L580 214V310H430V214Z', fill: K.mix(steam, c.paper, 0.7) }), K.s('rect', { x: 430, y: 294, width: 150, height: 16, fill: K.mix(wat, c.paper, 0.35) }), T(412, 236, 'condenser', { a: 'end' }));
    const cl = g('cool'); for (let i = 0; i < 4; i++) cl.append(K.s('path', { d: `M600 ${226 + i * 17}H430`, stroke: dk, 'stroke-width': 7.5 }), K.s('path', { d: `M690 ${226 + i * 17}H430`, stroke: K.mix(i < 2 ? c.d : wat, c.paper, 0.1), 'stroke-width': 5 })); cl.append(K.s('path', { d: 'M426 222V281', stroke: dk, 'stroke-width': 8 }), K.s('path', { d: 'M686 220H770V300H686Z', fill: K.mix(wat, c.paper, 0.6) }), T(692, 234, 'out, +11 °C'), T(692, 268, 'sea water'), T(692, 286, 'in', { w: 400 }));
    const fl = K.s('path', { d: 'M690 268H434M690 285H434', stroke: c.paper, 'stroke-width': 1.6, 'stroke-dasharray': '6 12' }), fl2 = K.s('path', { d: 'M434 234H690M434 251H690', stroke: c.paper, 'stroke-width': 1.6, 'stroke-dasharray': '6 12' }); cl.append(fl, fl2);
    const drops = [...Array(10)].map((_, i) => { const q = K.s('circle', { cx: 440 + ((i * 47) % 134), r: 2, fill: wat }); cd.append(q); return q; });
    // turbine
    const tb = g('turbine'); tb.append(K.s('path', { d: 'M318 92L342 92L560 44V192L342 146L318 146Z', fill: steel, stroke: dk, 'stroke-width': 1.5 }), K.s('path', { d: 'M326 98L342 98L552 53V183L342 140L326 140Z', fill: K.mix(steam, c.paper, 0.35) }));
    const shaft = g('gen'); shaft.append(K.s('rect', { x: 560, y: 112, width: 46, height: 14, fill: dk }), K.s('rect', { x: 600, y: 74, width: 126, height: 90, rx: 10, fill: steel, stroke: dk, 'stroke-width': 1.5 }), K.s('rect', { x: 612, y: 86, width: 102, height: 14, fill: K.mix(c.d, c.a, 0.3) }), K.s('rect', { x: 612, y: 138, width: 102, height: 14, fill: K.mix(c.d, c.a, 0.3) }), K.s('rect', { x: 620, y: 104, width: 86, height: 30, rx: 3, fill: c.ink }), K.s('path', { d: 'M604 164V176H722V164', fill: steel, stroke: dk }), T(663, 60, 'generator', { a: 'middle' }), K.s('path', { d: 'M726 104H770M726 119H770M726 134H770', stroke: c.d, 'stroke-width': 3 }));
    const gl = [0, 1, 2].map(() => { const q = K.s('rect', { x: 620, width: 86, height: 3, fill: c.mut }); shaft.append(q); return q; });
    tb.append(K.s('rect', { x: 300, y: 112, width: 262, height: 14, fill: dk })); const blades = []; for (let i = 0; i < 9; i++) { const x = 352 + i * 22.5, hh = 16 + (x - 342) * 0.222; tb.append(K.s('rect', { x: x - 9, y: 119 - hh - 3, width: 5, height: hh * 2 + 6 - 0, fill: K.mix(c.mut, c.paper, 0.35) }), K.s('rect', { x, y: 119 - hh, width: 9, height: hh * 2, rx: 2, fill: c.ink })); const ln = [0, 1, 2, 3].map(() => { const q = K.s('rect', { x, width: 9, height: 1.6, fill: c.line }); tb.append(q); return q; }); blades.push([hh, ln]); } tb.append(K.s('rect', { x: 300, y: 114, width: 262, height: 10, fill: dk }), T(395, 62, 'turbine', { a: 'middle' }));
    // pump
    const pm = g('pump'), imp = K.s('path', { d: 'M0 -13V13M-13 0H13', stroke: c.ink, 'stroke-width': 3.5, 'stroke-linecap': 'round' }); pm.append(K.s('circle', { cx: 330, cy: 338, r: 21, fill: steel, stroke: dk, 'stroke-width': 1.5 }), K.s('circle', { cx: 330, cy: 338, r: 15.5, fill: K.mix(wat, c.paper, 0.5) }), K.s('g', { transform: 'translate(330 338)' }, imp), T(330, 304, 'pump', { a: 'middle' }));
    const path = K.s('path', { d: P.replace('L330 300L330 338', ''), fill: 'none', stroke: 'none' }), kg = K.s('g', {}, K.s('circle', { r: 12, fill: c.paper, stroke: c.ink, 'stroke-width': 2.5 }), K.txt(0, 0.5, 'kg', { a: 'middle', size: 13, w: 700 }));
    if (n) kg.lastChild.setAttribute('font-size', 14); const flow = [...Array(26)].map(() => K.s('circle', { r: 2.6, fill: c.paper, opacity: 0.95 }));
    sv.append(base, feed, cd, cl, pipe, b, tb, shaft, pm, path, ...flow, kg); stage.replaceChildren(sv);
    const LEN = path.getTotalLength(); let pos = null, goal = 0;
    K.loop(sv, (t, dt) => {
      bub.forEach((q, i) => q.setAttribute('cy', 290 - ((t * 38 + i * 31) % 128))); drops.forEach((q, i) => q.setAttribute('cy', 250 + ((t * 40 + i * 23) % 44))); fl.setAttribute('stroke-dashoffset', t * 26); fl2.setAttribute('stroke-dashoffset', -t * 26);
      blades.forEach(([hh, ln], j) => ln.forEach((q, i) => { const a = t * 2.4 + j * 0.3 + (i * Math.PI) / 4 * 1; q.setAttribute('y', 119 + hh * 0.97 * Math.cos((a % Math.PI))); })); gl.forEach((q, i) => q.setAttribute('y', 118 + 14 * Math.cos((t * 2.4 + (i * Math.PI) / 3) % Math.PI))); imp.setAttribute('transform', `rotate(${t * 110})`);
      flow.forEach((q, i) => { const p = path.getPointAtLength((((i / 26) * LEN + t * 34) % LEN)); q.setAttribute('cx', p.x); q.setAttribute('cy', p.y); });
      if (pos === null || K.still()) pos = goal; else pos += (goal - pos) * Math.min(1, dt * 3); const p = path.getPointAtLength(pos * LEN); kg.setAttribute('transform', `translate(${p.x} ${p.y})`);
    });
    return (i) => { const s = S[i]; goal = s[4]; const p = path.getPointAtLength(goal * LEN); if (pos === null || K.still()) { pos = goal; kg.setAttribute('transform', `translate(${p.x} ${p.y})`); } light(G, s[2] ? [s[2], s[2] === 'cool' ? 'cond' : '', s[2] === 'pump' ? 'feed' : '', s[2] === 'gen' ? 'turbine' : ''] : null, 0.3); const [bar, deg, vol, state] = s[3];
      cam.to(n ? [Math.max(0, Math.min(780 - vw, s[5][0] - vw / 2)), 6, vw] : [0, 0, 780]); out.set([['Pressure', bar < 1 ? '0.046 bar' : bar + ' bar'], ['Temperature', deg + ' °C'], ['Room for one kilogram', vol], ['It is', state]]); };
  }) });
  st.stage.after(out);
}
