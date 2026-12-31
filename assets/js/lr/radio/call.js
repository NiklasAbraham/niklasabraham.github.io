// One call between two sleeping phones over 4G. Total 3.71 s measured (UiTM field trial, both idle); caller asleep adds 0.62 s, other phone asleep 1.35 s. Split into steps: own estimate.
const S = [
  { ms: 0, p: [0], t: 'You press call', d: 'Your phone is asleep. It hears its mast now and then, but holds no connection. First it has to wake its radio.' },
  { ms: 20, p: [0, 1], t: 'The phone knocks', d: 'It sends a short burst, one of 64 possible ones, at a moment open to everybody. The mast answers: I heard you, here is a tile of air for your request.' },
  { ms: 300, p: [0, 1, 2], t: 'It gets a connection', d: 'The phone says who it is. The core checks the subscriber and sets up a connection with encryption. For a sleeping phone this takes about 600 milliseconds in all.' },
  { ms: 640, p: [0, 1, 2, 3], t: 'The invitation leaves', d: 'Now the phone sends the real wish: a small text message called INVITE, with the number you want to reach. It passes the mast, the fibre and the core and arrives at the exchange computers, the IMS.' },
  { ms: 800, p: [3], t: 'Whose number is it?', d: 'The exchange checks your contract and looks up which operator the number belongs to. Numbers can be taken along when changing operator, so a database is asked each time.' },
  { ms: 900, p: [3, 4], t: 'Over to the other network', d: 'The invitation goes to the exchange of the other operator. It asks its own core: where is this phone? The answer is only an area with dozens of cells.' },
  { ms: 1000, p: [4, 5, 6], all: 1, t: 'Paging: calling out the number', d: 'All masts of the area call out the temporary number of the phone. The phone sleeps between its listening moments, often 1.28 seconds apart. On average half of that passes before it hears the call.' },
  { ms: 1700, p: [6, 5, 4], t: 'The other phone wakes', d: 'It recognises its number, knocks at its mast in the same way and gets a connection. From now on the network knows exactly in which cell it is.' },
  { ms: 2350, p: [6, 5, 4, 3, 2, 1, 0], t: 'The phones agree on a language', d: 'The invitation is delivered. The other phone answers with a list of the speech coders it knows. Both pick the best one they share.' },
  { ms: 2900, p: [0, 1, 2, 3, 4, 5, 6], t: 'A lane for speech', d: 'Both networks reserve a lane with right of way for the speech packets, all the way through. Only when it stands may the phone ring, so that nobody picks up and hears silence.' },
  { ms: 3710, p: [6, 5, 4, 3, 2, 1, 0], t: 'It rings', d: 'The other phone rings and reports it back. You hear the ringing tone. 3.7 seconds have passed with both phones asleep, 1.7 if both had been awake.' },
  { ms: null, p: [6, 5, 4, 3, 2, 1, 0], t: 'Picked up', d: 'The answer OK runs back the same way. From this moment the call is counted.' },
  { ms: null, p: [0, 1, 2, 3, 4, 5, 6], talk: 1, t: 'You speak', d: 'Every 20 milliseconds a packet of speech sets out in each direction. Coding, waiting for a tile and smoothing out late arrivals add up to very roughly a tenth to a fifth of a second from mouth to ear.' },
  { ms: null, p: [0, 1, 2, 3, 4, 5, 6], t: 'You hang up', d: 'A last message, BYE. The lane is given back and the bill is written. After some seconds without traffic both phones go back to sleep.' }];
export default function (el, K) {
  const { c, s, txt } = K, NAME = ['Your phone', 'Mast', 'Core', 'Exchange (IMS)', 'Core', 'Mast', 'Other phone'];
  K.stepper(el, { steps: S, draw(stage) {
    let cur = 0, N = [], svg, W = 0, dot = [], line, clock, bar, bx, bw, rings;
    const icon = (k, x, y) => { const g = s('g', { transform: `translate(${x} ${y})`, stroke: c.ink, 'stroke-width': 1.5, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', fill: c.paper });
      if (k === 0 || k === 6) g.append(s('rect', { x: -13, y: -25, width: 26, height: 50, rx: 5 }), s('rect', { x: -9.5, y: -20, width: 19, height: 36, rx: 1.5, class: 'sc' }), s('path', { d: 'M-3 20.5H3' }));
      else if (k === 1 || k === 5) g.append(s('path', { d: 'M-11 26L-3 -20H3L11 26M-9.5 17L7 2M9.5 17L-7 2M-6 -4L4.5 -12M6 -4L-4.5 -12', fill: 'none' }), s('rect', { x: -13, y: -30, width: 6, height: 18, rx: 1.5, class: 'sc' }), s('rect', { x: 7, y: -30, width: 6, height: 18, rx: 1.5, class: 'sc' }), s('rect', { x: -3, y: -33, width: 6, height: 18, rx: 1.5, class: 'sc' }));
      else { const w = k === 3 ? 27 : 17; g.append(s('rect', { x: -w, y: -26, width: 2 * w, height: 52, rx: 2.5 })); for (let r = 0; r < 4; r++) g.append(s('rect', { x: -w + 4, y: -21 + r * 11, width: 2 * w - 8, height: 8, rx: 1, class: 'sc' }), s('circle', { cx: w - 8, cy: -17 + r * 11, r: 1, fill: c.ink })); }
      return g; };
    const go = () => { if (!svg) return; const q = S[cur], P = q.p.map((i) => N[i]); N.forEach((n, i) => { const on = q.p.includes(i); n.g.setAttribute('opacity', on ? 1 : 0.35); n.g.querySelectorAll('.sc').forEach((e) => e.setAttribute('fill', on ? K.mix(i > 3 ? c.b : c.a, '#ffffff', 0.55) : c.soft)); n.l.setAttribute('fill', on ? c.ink : c.mut); n.l.setAttribute('font-weight', on ? 600 : 400); });
      line.setAttribute('d', P.length > 1 ? 'M' + P.map((n) => n.x + ' ' + n.y).join('L') : ''); rings.setAttribute('opacity', q.all ? 1 : 0); clock.textContent = q.ms === null ? 'connected' : (q.ms / 1000).toFixed(2) + ' s'; bar.setAttribute('width', bw * (q.ms === null ? 1 : q.ms / 3710)); bar.setAttribute('fill', q.ms === null ? c.d : c.a); };
    K.fit(stage, (w) => { W = w; const n = w < 620, H = n ? 462 : 250;
      const pos = n ? [[42, 70], [w / 2, 70], [w - 42, 70], [w - 42, 190], [w - 42, 310], [w / 2, 310], [42, 310]] : [0, 1, 2, 3, 4, 5, 6].map((i) => [55 + (i * (w - 110)) / 6, 88]);
      svg = s('svg', { viewBox: `0 0 ${w} ${H}`, width: '100%', role: 'img', 'aria-label': 'Path of a call from phone to phone' });
      svg.append(s('path', { d: 'M' + pos.map((p) => p.join(' ')).join('L'), fill: 'none', stroke: c.line, 'stroke-width': 3 }));
      line = s('path', { fill: 'none', stroke: K.mix(c.a, '#ffffff', 0.35), 'stroke-width': 3.5, 'stroke-linejoin': 'round' }); rings = s('g', { fill: 'none', stroke: c.b, 'stroke-width': 1.8 }); svg.append(line, rings);
      const bm = pos[5]; for (const r of [24, 31, 38]) rings.append(s('circle', { cx: bm[0], cy: bm[1] - 18, r, 'stroke-dasharray': '3 4' }));
      N = pos.map(([x, y], i) => { const g = icon(i, x, y), l = txt(x, y + 47, NAME[i], { a: 'middle', size: 13, halo: true }); if (n && i === 3) { l.setAttribute('x', x - 40); l.setAttribute('y', y); l.setAttribute('text-anchor', 'end'); } svg.append(g, l); return { x, y, g, l }; });
      if (n) svg.append(txt(4, 14, 'your operator', { size: 12.5, c: c.mut }), txt(4, 254, 'the other operator', { size: 12.5, c: c.mut }), txt(82, 52, 'radio', { size: 12, c: c.mut, a: 'start' })); else { const m = (i) => (pos[i][0] + pos[i + 1][0]) / 2; [['radio', 0], ['fibre', 1], ['fibre', 2], ['fibre', 3], ['fibre', 4], ['radio', 5]].forEach(([t, i]) => svg.append(txt(m(i), 72, t, { a: 'middle', size: 12.5, c: c.mut }))); svg.append(txt(4, 16, 'your operator', { size: 13, c: c.mut }), txt(w - 4, 16, 'the other operator', { size: 13, c: c.mut, a: 'end' })); }
      dot = [0, 1, 2].map(() => s('circle', { r: 5.5, fill: c.b, stroke: c.paper, 'stroke-width': 1.5 })); svg.append(...dot);
      const y = H - 42; bx = 4; bw = w - 8; bar = s('rect', { x: bx, y, height: 8, rx: 4, width: 0 }); svg.append(s('rect', { x: bx, y, width: bw, height: 8, rx: 4, fill: c.soft, stroke: c.line }), bar); clock = txt(bx, y - 17, '', { size: 19, w: 700, mono: true }); svg.append(clock); S.forEach((q, i) => { if (q.ms !== null) svg.append(s('line', { x1: bx + (bw * q.ms) / 3710, x2: bx + (bw * q.ms) / 3710, y1: y - 3, y2: y + 11, stroke: c.ink, 'stroke-width': 0.8 })); }); [0, 1, 2, 3].forEach((v) => svg.append(txt(bx + (bw * v) / 3.71, y + 24, v + ' s', { size: 12, c: c.mut, a: v ? 'middle' : 'start' })));
      stage.replaceChildren(svg); go(); });
    K.loop(stage, (t) => { if (!svg) return; const q = S[cur], P = q.p.map((i) => N[i]); let len = 0; const seg = P.slice(1).map((b, i) => { const l = Math.hypot(b.x - P[i].x, b.y - P[i].y); len += l; return l; });
      const at = (f) => { let z = f * len, i = 0; while (i < seg.length - 1 && z > seg[i]) z -= seg[i++]; const a = P[i], b = P[i + 1], u = Math.min(1, z / seg[i]); return [a.x + (b.x - a.x) * u, a.y + (b.y - a.y) * u]; };
      dot.forEach((d, j) => { const show = P.length > 1 && (j === 0 || q.talk); d.setAttribute('opacity', show ? 1 : 0); if (!show) return; const dur = Math.max(1.4, len / 260); let f = (t / dur + j / 3 + 0.25) % 1; if (q.talk && j === 1) f = 1 - f; const [x, y] = at(f); d.setAttribute('cx', x); d.setAttribute('cy', y); d.setAttribute('fill', q.talk && j === 1 ? c.a : c.b); });
      rings.setAttribute('stroke-dashoffset', -t * 12); });
    return (i) => { cur = i; go(); };
  } });
}
