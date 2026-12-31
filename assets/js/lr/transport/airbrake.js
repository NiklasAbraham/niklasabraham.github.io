const STEPS = [
  { t: 'Fill the train with air', d: 'Before departure the locomotive’s compressor pumps air into the main pipe, a tube that runs through every wagon and is joined by hoses. The pipe reaches 5 bar, five times the pressure of the air around us. Through a valve in each wagon the air also fills that wagon’s own reservoir.' },
  { t: 'Running: pressure holds the brakes off', d: 'Pipe and reservoir both stand at 5 bar. The valve compares the two, finds no difference, and keeps the brake cylinder open to the outside. The shoes hang free of the wheels.' },
  { t: 'The driver lets air out', d: 'To brake, the driver opens the pipe and lets the pressure fall, here to 4.5 bar. That drop is the message. It runs along the train at roughly the speed of sound, so the first wagon hears it before the last.' },
  { t: 'Each wagon brakes with its own air', d: 'The valve now finds less in the pipe than in the reservoir. It lets reservoir air into the brake cylinder, the piston moves out and presses the shoe on the wheel. The lower the pipe falls, the harder the push. At 3.5 bar the brake is fully on.' },
  { t: 'Release: fill the pipe again', d: 'The driver pumps the pipe back up to 5 bar. The valves swing over, the cylinders empty with a hiss, the shoes let go and the reservoirs refill. That takes time. Someone who brakes and releases too often in a row on a long slope can run out of air.' },
  { t: 'The hose tears', d: 'If the train breaks in two, the hose rips and the pipe falls to zero in both parts. Every wagon does what it always does when the pressure drops: it brakes, as hard as it can, with nobody touching anything. That is why the brake is built the wrong way round.' },
];
export default function (el, K) {
  const c = K.c; K.stepper(el, { steps: STEPS, h: 300, draw(stage) {
    let i = 0, p = [0, 0], res = 0, cyl = [0, 0], t0 = 0, W = 0, wheel = 0, spin = 0, parts = null; const box = K.h('div', {}); stage.append(box);
    const goal = () => [[5, 5, 5, 0], [5, 5, 5, 0], [4.5, 4.5, 5, 0], [3.5, 3.5, 3.6, 1], [5, 5, 5, 0], [0, 0, 1.5, 1]][i];
    const build = (w) => { W = w; const n = w < 560, H = n ? 300 : 320, Lw = n ? w * 0.2 : w * 0.18, g = n ? 10 : 22, B = (w - Lw - g * 2 - 4) / 2, sv = K.s('svg', { viewBox: `0 0 ${w} ${H}`, width: '100%', role: 'img', 'aria-label': 'Air brake schematic' }), y0 = 70, yB = 200, yP = 214, yR = H - 24, r = n ? 16 : 24; const pa = { pipe: [], res: [], cyl: [], shoe: [], sp: [], tx: [], rt: [], air: [] };
      sv.append(K.s('rect', { x: 0, y: yR, width: w, height: 4, fill: c.mut }));
      const whl = (x) => { const e = K.s('g', { transform: `translate(${x} ${yR - r})` }); const q = K.s('g', {}, [0, 60, 120].map((a) => K.s('line', { x1: -r + 4, x2: r - 4, y1: 0, y2: 0, stroke: c.mut, 'stroke-width': 2, transform: `rotate(${a})` }))); e.append(K.s('circle', { r, fill: c.paper, stroke: c.ink, 'stroke-width': 3 }), q); pa.sp.push(q); sv.append(e); };
      sv.append(K.s('path', { d: `M2 ${yB}V${y0 + 34}L${Lw * 0.35} ${y0}H${Lw}V${yB}Z`, fill: K.mix(c.a, '#ffffff', 0.1) }), K.txt(Lw * 0.56, y0 + 22, n ? 'Engine' : 'Locomotive', { a: 'middle', size: 12.5, w: 600, c: '#ffffff' }));
      const comp = K.s('g', {}, K.s('rect', { x: Lw * 0.2, y: yB - 62, width: Lw * 0.64, height: 34, rx: 6, fill: c.paper }), K.txt(Lw * 0.52, yB - 45, n ? 'Pump' : 'Compressor', { a: 'middle', size: 12 })); sv.append(comp, K.s('line', { x1: Lw * 0.52, x2: Lw * 0.52, y1: yB - 28, y2: yP, stroke: c.paper, 'stroke-width': 3 })); whl(Lw * 0.28); whl(Lw * 0.76);
      for (let k = 0; k < 2; k++) { const x = Lw + g + k * (B + g), rx = x + B * 0.08, rw = B * 0.34, cx = x + B * 0.66;
        sv.append(K.s('rect', { x, y: y0, width: B, height: yB - y0, rx: 4, fill: c.soft, stroke: c.ink, 'stroke-width': 1.5 }), K.txt(x + 8, y0 + 16, k ? 'Last wagon' : 'First wagon', { size: 12.5, w: 600 }));
        whl(x + B * 0.2); whl(x + B * 0.8);
        // reservoir
        const ry = y0 + 46, rh = 42, fill = K.s('rect', { x: rx, y: ry, width: rw, height: rh, rx: 9, fill: c.b }), rt = K.txt(rx + rw / 2, ry + rh / 2, '', { a: 'middle', size: 12.5, w: 700, c: '#ffffff' });
        sv.append(K.s('rect', { x: rx, y: ry, width: rw, height: rh, rx: 9, fill: c.paper, stroke: c.ink, 'stroke-width': 1.5 }), fill, rt, K.txt(rx, ry + rh + 14, n ? 'Tank' : 'Reservoir', { size: 12 })); pa.res.push(fill); pa.rt.push(rt);
        // valve
        const vx = x + B * 0.52, vy = ry + rh / 2; const l1 = K.s('line', { x1: rx + rw, x2: vx, y1: vy, y2: vy, stroke: c.b, 'stroke-width': 4 }), l2 = K.s('line', { x1: vx, x2: vx, y1: vy, y2: yP, stroke: c.b, 'stroke-width': 4 }), l3 = K.s('line', { x1: vx, x2: x + B * 0.62, y1: vy, y2: vy, stroke: c.line, 'stroke-width': 4 });
        sv.append(l2, l1, l3, K.s('circle', { cx: vx, cy: vy, r: 9, fill: c.d, stroke: c.ink, 'stroke-width': 1.5 }), K.txt(vx, vy - (n ? 30 : 18), 'Valve', { a: 'middle', size: 12 })); pa.air.push(l3); pa.pipe.push([k, l2]);
        // cylinder with piston, rod and shoe
        const cw = B * 0.3, cyx = x + B * 0.62, cf = K.s('rect', { x: cyx, y: vy - 13, width: 1, height: 26, fill: c.a }); const rod = K.s('g', {}, K.s('rect', { x: cyx + 2, y: vy - 12, width: 4, height: 24, fill: c.ink }), K.s('path', { d: `M${cyx + 6} ${vy}H${cyx + cw * 0.52}`, stroke: c.ink, 'stroke-width': 3, fill: 'none' }));
        sv.append(K.s('rect', { x: cyx, y: vy - 14, width: cw, height: 28, rx: 3, fill: c.paper, stroke: c.ink, 'stroke-width': 1.5 }), cf, rod, K.txt(cyx, vy + 28, n ? 'Brake' : 'Cylinder', { size: 12 }));
        const R2 = r, wx = x + B * 0.8, sh = K.s('path', { d: `M${wx - R2 - 9} ${yR - r - 13}q-6 13 0 26h6q-6 -13 0 -26z`, fill: c.a, stroke: c.ink, 'stroke-width': 1 }); sv.append(sh); pa.cyl.push([cf, rod, cw]); pa.shoe.push(sh); }
      // main pipe in two halves
      const hx = Lw + g + B + g / 2, a = K.s('line', { x1: Lw * 0.3, x2: hx, y1: yP, y2: yP, stroke: c.b, 'stroke-width': 7 }), b = K.s('line', { x1: hx, x2: w - 14, y1: yP, y2: yP, stroke: c.b, 'stroke-width': 7 }); sv.append(a, b); pa.pipe.push([0, a], [1, b]);
      pa.gap = K.s('g', { visibility: 'hidden' }, K.s('rect', { x: hx - 5, y: yP - 7, width: 10, height: 14, fill: c.paper }), K.s('path', { d: `M${hx - 6} ${yP - 20}l5 9M${hx + 6} ${yP - 20}l-5 9M${hx} ${yP - 24}v11`, stroke: c.a, 'stroke-width': 2.5 })); sv.append(pa.gap);
      pa.tx = K.txt(w / 2, 24, '', { a: 'middle', size: 15, w: 700 }); pa.sub = K.txt(w / 2, 46, '', { a: 'middle', size: 13, c: c.mut }); sv.append(pa.tx, pa.sub); box.replaceChildren(sv); parts = pa; paint(); };
    const colr = (v) => K.mix(c.line, c.b, Math.max(0, (v - 1) / 4));
    const paint = () => { if (!parts) return; const a = parts; a.pipe.forEach(([k, l]) => l.setAttribute('stroke', colr(p[k]))); a.res.forEach((f, k) => { f.setAttribute('fill', colr(res)); a.rt[k].textContent = K.fmt(res, 1); a.rt[k].setAttribute('fill', res > 2.6 ? '#ffffff' : c.ink); });
      a.cyl.forEach(([f, rod, cw], k) => { const d = cyl[k] * cw * 0.4; f.setAttribute('width', Math.max(0.5, d)); rod.setAttribute('transform', `translate(${d} 0)`); a.shoe[k].setAttribute('transform', `translate(${-5 + cyl[k] * 5} 0)`); a.shoe[k].setAttribute('fill', cyl[k] > 0.6 ? c.a : c.mut); a.air[k].setAttribute('stroke', cyl[k] > 0.05 ? c.a : c.line); });
      a.sp.forEach((q) => q.setAttribute('transform', `rotate(${wheel})`)); a.gap.setAttribute('visibility', i === 5 ? 'visible' : 'hidden');
      a.tx.textContent = i === 5 ? 'Main pipe: torn, 0 bar' : `Main pipe: ${K.fmt(p[0], 1)} bar in front, ${K.fmt(p[1], 1)} at the end`; a.sub.textContent = cyl[0] > 0.5 ? (cyl[1] > 0.5 ? 'Brakes on' : 'Brakes on in front, not yet at the end') : 'Brakes off'; };
    K.fit(stage, build);
    const run = K.loop(stage, (t, dt) => { t0 += dt; const g = goal(); p[0] += (g[0] - p[0]) * Math.min(1, dt * 1.6); if (t0 > 0.9) p[1] += (g[1] - p[1]) * Math.min(1, dt * 1.6); res += (g[2] - res) * Math.min(1, dt * 1.1); [0, 1].forEach((k) => { if (t0 > 0.6 + k * 1.1) cyl[k] += (g[3] - cyl[k]) * Math.min(1, dt * 2); }); const sp = [0, 140, 140, 0, 30, 0][i]; spin += (sp - spin) * Math.min(1, dt * 0.8); wheel += spin * dt; paint(); });
    return (k) => { i = k; t0 = 0; if (k === 0 ) { p = [1, 1]; res = 1; cyl = [0, 0]; spin = 0; } if (K.still()) { const g = goal(); p = [g[0], g[1]]; res = g[2]; cyl = [g[3], g[3]]; } paint(); };
  } });
}
