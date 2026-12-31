// Synchronising a generator. Limits: IEEE C50.12 / C50.13 as listed by IEEE PSRC J20 (2024).
const D = Math.PI / 180;
export default function (el, K) {
  const c = K.c; let f = 50.12, V = 94, del = 150, closed = false, auto = false, paint = () => {}; const box = K.h('div', {}), out = K.readout(), msg = K.h('div', { class: 'lr-readout', 'aria-live': 'polite' });
  const say = (t, col) => { msg.innerHTML = t; msg.style.borderLeft = `4px solid ${col || c.line}`; }, wrap = (a) => ((((a + 180) % 360) + 360) % 360) - 180;
  const sF = K.slider({ label: 'Speed', min: 49.8, max: 50.2, step: 0.01, value: f, fmt: (v) => K.fmt(v, 2) + ' Hz', on: (v) => { f = v; auto = false; paint(); } }), sV = K.slider({ label: 'Voltage', min: 85, max: 115, step: 1, value: V, fmt: (v) => v + ' %', on: (v) => { V = v; auto = false; paint(); } });
  const dU = () => 100 * Math.hypot(1 - (V / 100) * Math.cos(del * D), (V / 100) * Math.sin(del * D));
  const bt = K.button('Close the breaker', () => (closed ? open() : close()), true), ba = K.button('Let the automatic do it', () => { if (closed) open(); f = 50.05; V = 102; del = 290; sF.set(f, true); sV.set(V, true); auto = true; say('The automatic has set the speed a shade above the grid and the voltage 2 % higher. It now waits for the pointer.', c.b); });
  function open() { closed = false; bt.textContent = 'Close the breaker'; del = 150; say('The breaker is open. The generator turns on its own.'); paint(); }
  function close() {
    const a = wrap(del), bad = []; if (Math.abs(a) > 10) bad.push(`the waves were ${K.fmt(Math.abs(a), 0)}° apart (limit 10°)`); if (V < 100 || V > 105) bad.push(`the voltage was ${V} % of the grid's (limit 100 to 105 %)`); if (Math.abs(f - 50) > 0.0671) bad.push(`the frequencies were ${K.fmt(Math.abs(f - 50), 2)} Hz apart (limit 0.067 Hz)`);
    const u = dU(); closed = true; auto = false; bt.textContent = 'Open it again';
    say(bad.length ? `<b>${u > 60 ? 'A violent jolt.' : 'Outside the limits.'}</b> At closing, ${bad.join(', and ')}. A voltage of ${K.fmt(u, 0)} % of normal stood across the breaker and drove a surge of current through the machine.` : `<b>In step.</b> Only ${K.fmt(u, 0)} % of the normal voltage stood across the breaker. The grid now holds the rotor, and the steam valve can be opened.`, bad.length ? c.a : c.b); del = 0; paint();
  }
  const build = (w) => {
    const n = w < 600, R = n ? 78 : 96, H = n ? 420 : 262, cx = n ? w / 2 : w - R - 14, cy = n ? 326 : 134, X0 = 6, X1 = n ? w - 6 : w - 2 * R - 56, Y = 118, A = 68;
    const sv = K.s('svg', { viewBox: `0 0 ${w} ${H}`, width: '100%', role: 'img', 'aria-label': 'Two waves and a synchroscope' });
    const g1 = K.s('path', { fill: 'none', stroke: c.b, 'stroke-width': 3 }), g2 = K.s('path', { fill: 'none', stroke: c.a, 'stroke-width': 3 }), gap = K.s('path', { fill: K.mix(c.a, c.paper, 0.75) });
    sv.append(K.txt(X0, 14, 'Voltage on both sides of the breaker', { size: 13, w: 600 }), K.txt(X0, 34, 'grid', { size: 13, w: 600, c: c.b }), K.txt(X0 + 38, 34, 'generator', { size: 13, w: 600, c: c.a }), K.s('line', { x1: X0, x2: X1, y1: Y, y2: Y, stroke: c.mut }), gap, g1, g2);
    sv.append(K.s('circle', { cx, cy, r: R, fill: c.soft, stroke: c.mut })); const arc = (a) => `${cx + R * Math.sin(a * D)} ${cy - R * Math.cos(a * D)}`; sv.append(K.s('path', { d: `M${cx} ${cy}L${arc(-10)}A${R} ${R} 0 0 1 ${arc(10)}Z`, fill: K.mix(c.b, c.paper, 0.45) }));
    for (let i = 0; i < 36; i++) { const a = i * 10 * D, q = i % 9 ? 6 : 11; sv.append(K.s('line', { x1: cx + R * Math.sin(a), y1: cy - R * Math.cos(a), x2: cx + (R - q) * Math.sin(a), y2: cy - (R - q) * Math.cos(a), stroke: c.mut })); }
    const nd = K.s('g', {}, K.s('path', { d: `M-4 12L0 ${-R + 14}L4 12Z`, fill: c.a }), K.s('circle', { r: 6, fill: c.ink })); sv.append(K.txt(cx - R * 0.5, cy + R * 0.42, 'slow', { size: 12.5, a: 'middle', c: c.mut }), K.txt(cx + R * 0.5, cy + R * 0.42, 'fast', { size: 12.5, a: 'middle', c: c.mut }), nd, K.txt(cx, cy + R + 16, 'synchroscope', { size: 12.5, a: 'middle', c: c.mut }));
    box.replaceChildren(sv);
    paint = () => {
      const N = 120, x = (i) => X0 + ((X1 - X0) * i) / N, ph = (i) => (i / N) * 720 * D, v = closed ? 1 : V / 100, p1 = [], p2 = []; for (let i = 0; i <= N; i++) { p1.push(`${x(i).toFixed(1)} ${(Y - A * Math.sin(ph(i))).toFixed(1)}`); p2.push(`${x(i).toFixed(1)} ${(Y - A * v * Math.sin(ph(i) + del * D)).toFixed(1)}`); }
      g1.setAttribute('d', 'M' + p1.join('L')); g2.setAttribute('d', 'M' + p2.join('L')); g2.setAttribute('stroke-dasharray', closed ? '9 7' : ''); gap.setAttribute('d', 'M' + p1.join('L') + 'L' + p2.slice().reverse().join('L') + 'Z'); nd.setAttribute('transform', `translate(${cx} ${cy}) rotate(${del})`);
      out.set(closed ? [['Breaker', 'closed'], ['Generator', '50.00 Hz, held by the grid']] : [['Apart by', K.fmt(Math.abs(wrap(del)), 0) + '°'], ['Difference in speed', `${f >= 50 ? '+' : '−'}${K.fmt(Math.abs(f - 50), 2)} Hz`], ['Across the open breaker', K.fmt(dU(), 0) + ' % of normal']]);
    }; paint();
    K.loop(sv, (t, dt) => { if (!dt || closed) return; const b = wrap(del); del += 360 * (f - 50) * dt; if (auto && b < 0 && wrap(del) >= -1 && b > -90) close(); else paint(); });
  };
  el.append(K.row(sF, sV), K.row(bt, ba), box, out, msg); say('The generator runs a little too fast and its voltage is a little too low. Correct both, then wait for twelve o\'clock.'); K.fit(box, build);
}
