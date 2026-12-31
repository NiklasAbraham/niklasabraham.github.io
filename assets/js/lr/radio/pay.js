// Paying without a battery: two coils, eight steps.
const S = [
  { t: 'The terminal makes a field', d: 'You are asked for the amount. The terminal sends an alternating current through a coil under its screen. The current changes direction 13.56 million times a second, and so does the magnetic field around the coil. Nothing answers yet.' },
  { t: 'The card enters the field', d: 'In the card, a few turns of wire run round the edge. The changing field pushes the electrons in this wire to and fro: a voltage appears. It is the same effect that charges an electric toothbrush. Beyond a few centimetres the field is too weak for it.' },
  { t: 'The chip wakes up', d: 'The chip turns the alternating voltage into a steady one and stores a little of it. That is enough for a tiny computer with its own memory, which starts within thousandths of a second. When you take the card away, it is off again.' },
  { t: 'The terminal speaks by falling silent', d: 'To send bits, the terminal switches its field off for about two millionths of a second at a time, in a fixed pattern. The chip lives on its small store during the gaps, and reads the pattern: \u201cIs anybody there?\u201d' },
  { t: 'The card answers by tugging', d: 'The card has no transmitter. It switches a small load on and off, 847,500 times a second. Each time it draws a little more from the field, and the terminal notices the tiny ripple on its own coil. In this way 106,000 bits a second travel back.' },
  { t: 'Who are you?', d: 'If two cards lie together, both answer at once. The terminal notices the clash and asks bit by bit until one is left. Often it simply asks you to hold one card. The card then says which payment systems it knows, and the terminal chooses one.' },
  { t: 'The secret sum', d: 'The terminal sends the amount, the date and a random number. The chip mixes them with a key that never leaves the card and returns the result. A recording of it is worthless tomorrow, since the random number will be a new one. For larger amounts, and now and then for small ones, the terminal also asks for the PIN.' },
  { t: 'The beep', d: 'Now you can take the card away, after about half a second. The terminal sends amount and result to the bank, over the shop\u2019s ordinary internet line. The bank does the same sum with its copy of the key, compares, checks the account, and answers yes or no.' },
];
export default async function (el, K) {
  const { c, s, h, txt, mix } = K; let cur = 0, paint = () => {}, anim = () => {};
  K.stepper(el, { steps: S, h: 340, draw(stage) {
    const box = h('div', {}); stage.append(box);
    K.fit(box, (w) => {
      const n = w < 560, H = 390, cx = w / 2, tw = n ? 118 : 150, tx = n ? 8 : cx - 270, tcx = tx + tw / 2, ty = 54, th = 196, cw = n ? 150 : 196, ch = cw * 0.63, far = n ? w - cw * 0.55 : cx + 210, near = n ? tcx + tw / 2 + 24 : cx - 60;
      const svg = s('svg', { viewBox: `0 0 ${w} ${H}`, width: '100%', role: 'img', 'aria-label': 'Terminal and card with their coils' }), field = s('g', {}), fx = tcx + tw * 0.2;
      const mid = ty + 47, loops = [0, 1, 2, 3, 4].map((i) => s('ellipse', { cx: fx, cy: mid, rx: 26 + i * (n ? 26 : 34), ry: 16 + i * 17, fill: 'none', stroke: c.a, 'stroke-width': 2 })); field.append(...loops);
      // terminal
      const coil = (x, y, ww, hh, k, col) => s('g', {}, Array.from({ length: k }, (_, i) => s('rect', { x: x + i * 4.5, y: y + i * 4.5, width: ww - i * 9, height: hh - i * 9, rx: 7, fill: 'none', stroke: col, 'stroke-width': 2 })));
      const tcoil = coil(tx + 14, ty + 14, tw - 28, 66, 3, '#ffffff'), scr = txt(tcx, ty + 49, '', { a: 'middle', size: n ? 13 : 15, w: 700, c: '#ffffff', mono: true });
      const term = s('g', {}, s('rect', { x: tx, y: ty, width: tw, height: th, rx: 13, fill: c.ink }), s('rect', { x: tx + 9, y: ty + 9, width: tw - 18, height: 76, rx: 6, fill: mix(c.ink, c.a, 0.45) }), tcoil, scr, Array.from({ length: 12 }, (_, i) => s('rect', { x: tx + 18 + (i % 3) * ((tw - 36) / 3) + 2, y: ty + 98 + Math.floor(i / 3) * 23, width: (tw - 36) / 3 - 5, height: 17, rx: 3, fill: mix(c.ink, '#ffffff', 0.72) })));
      const chip = s('g', { transform: `translate(${-cw / 2 + 22} -13)` }, s('rect', { width: 32, height: 26, rx: 4, fill: mix('#d9b45a', '#ffffff', 0.15) }), s('path', { d: 'M11 0V26M21 0V26M0 9H11M0 17H11M21 9H32M21 17H32', stroke: '#8f7430', 'stroke-width': 1.2 }));
      const glow = s('rect', { x: -cw / 2 + 17, y: -18, width: 42, height: 36, rx: 7, fill: c.b }), ccoil = coil(-cw / 2 + 6, -ch / 2 + 6, cw - 12, ch - 12, 3, mix(c.b, '#ffffff', 0.25));
      const store = s('g', { transform: `translate(${cw / 2 - 46} -12)` }, s('rect', { width: 24, height: 26, rx: 3, fill: '#fff', stroke: c.ink, 'stroke-width': 1.5 })), lvl = s('rect', { x: 2.5, y: 23.5, width: 19, height: 0, fill: c.d }); store.append(lvl);
      const card = s('g', {}, s('rect', { x: -cw / 2, y: -ch / 2, width: cw, height: ch, rx: 9, fill: mix(c.b, '#ffffff', 0.82), stroke: c.b, 'stroke-width': 1.5 }), ccoil, glow, chip, store, txt(cw / 2 - 34, 25, 'power', { a: 'middle', size: 12, c: c.ink }));
      svg.append(term, field, card);
      const lt = txt(tcx, 30, 'terminal', { a: 'middle', size: 13, c: c.mut }), lc = txt(0, -ch / 2 - 13, 'card, seen through', { a: 'middle', size: 13, c: c.mut }); card.append(lc); svg.append(lt);
      // speech
      const say = s('g', {}); svg.append(say);
      // strip
      const sy = 322, sh = 34, L = 4, W = w - 8; svg.append(s('rect', { x: L, y: sy - sh - 6, width: W, height: 2 * sh + 12, rx: 6, fill: c.soft }), txt(L + 2, sy - sh - 17, n ? 'strength of the field at the terminal' : 'the field at the terminal, much slowed down', { size: 12.5, c: c.mut }));
      const wave = s('path', { fill: 'none', stroke: c.a, 'stroke-width': 1.6 }), env = s('path', { fill: 'none', stroke: c.b, 'stroke-width': 2.4 }), note = txt(w - 6, sy + sh + 22, '', { a: 'end', size: 12.5, c: c.ink, w: 600 }); svg.append(wave, env, note);
      box.replaceChildren(svg);
      const bits = [1, 0, 1, 1, 0, 0, 1, 0, 1, 0, 0, 1, 1, 0, 1, 0]; let pos = far, step = cur, t0 = 0, now = 0;
      const ampl = (u) => { const i = Math.floor(u * 16) % 16, q = (u * 16) % 1, b = bits[(i + 160) % 16]; if (step === 3 || step === 6) return q > (b ? 0.55 : 0.05) && q < (b ? 0.75 : 0.25) ? 0.04 : 1; if (step === 4 || step === 5) return (q < 0.5) === !!b ? 0.8 + 0.12 * Math.sign(Math.sin(q * Math.PI * 16)) : 0.92; return step === 7 ? 0.92 : 0.92; };
      const strip = (off) => { let a = '', b = ''; const N = Math.round(W / 1.5); for (let k = 0; k <= N; k++) { const u = k / N, A = ampl(u + off), x = L + u * W; a += `${k ? 'L' : 'M'}${x.toFixed(1)} ${(sy - Math.sin(u * W * 0.75) * A * sh).toFixed(1)}`; b += `${k ? 'L' : 'M'}${x.toFixed(1)} ${(sy - A * sh).toFixed(1)}`; } wave.setAttribute('d', a); env.setAttribute('d', b); env.style.opacity = step >= 3 && step < 7 ? 1 : 0; };
      const place = () => card.setAttribute('transform', `translate(${pos} ${mid})`);
      paint = (i) => {
        step = i; t0 = now; scr.textContent = i < 7 ? '12.40 €' : 'thank you'; note.textContent = ['a steady hum, 13.56 MHz', 'a voltage in the card', 'power on', 'gaps: the terminal speaks', 'ripples: the card speaks', 'question and answer by turns', 'amount, date, random number', 'done'][i];
        ccoil.style.opacity = i ? 1 : 0.35; glow.style.opacity = i >= 2 && i < 7 ? 0.45 : 0; store.style.opacity = i >= 2 && i < 7 ? 1 : 0.35;
        const m = { 3: ['anybody there?', 'a'], 4: ['yes: card', 'b'], 5: ['which systems do you know?', 'a'], 6: ['amount + random + key', 'b'], 7: ['to the bank', 'a'] }[i]; say.replaceChildren(); if (m) { const x = n ? w - 6 : cx + 270, W2 = m[0].length * 7.4 + 22, y = n ? 200 : 204; say.append(s('rect', { x: x - W2, y: y - 15, width: W2, height: 30, rx: 15, fill: c[m[1]] }), txt(x - W2 / 2, y, m[0], { a: 'middle', size: 13, w: 600, c: '#ffffff' })); }
        if (K.still() || !now) { pos = i ? near + cw / 2 - (n ? 10 : 0) : far; if (i === 7) pos = far; lvl.setAttribute('height', i >= 2 && i < 7 ? 19 : 0); lvl.setAttribute('y', i >= 2 && i < 7 ? 4 : 23); } place(); strip(0);
      };
      anim = (t, dt) => { now = t; const goal = step === 0 || step === 7 ? far : near + cw / 2 - (n ? 10 : 0); pos += (goal - pos) * Math.min(1, dt * 3); place(); loops.forEach((e, k) => { e.style.opacity = Math.max(0, (0.62 - k * 0.11) * (0.55 + 0.45 * Math.sin(t * 4 - k * 0.7))); }); const lv = step >= 2 && step < 7 ? Math.min(1, (t - t0) / 1.5 + (step > 2 ? 1 : 0)) * 19 : 0; lvl.setAttribute('height', lv); lvl.setAttribute('y', 23.5 - lv); strip(step >= 3 && step < 7 ? t * 0.045 : 0); };
      paint(cur);
    });
    K.loop(stage, (t, dt) => anim(t, dt));
    return (i) => { cur = i; paint(i); };
  } });
}
