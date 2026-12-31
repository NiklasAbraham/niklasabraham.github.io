// Combined transport terminal, isometric, metres. x = along the track (towards the viewer, right), y = across (towards the viewer, left), z = up.
import { iso, fitProjection } from '../iso-kit.js';
const STEPS = [
  { t: 'Check-in', d: 'The lorry has a booking number and a closing time. Cameras or staff at the gate check the trailer for damage and for the coding plate that says it may ride on a train. Then the driver is told which place under the crane to drive to.', s: { lx: 0 } },
  { t: 'Under the crane', d: 'The driver stops in the lane beside the track, unplugs the air and light cables, opens the lock of the coupling and folds the rear guard of the trailer up. From here on the trailer is only a load.', s: { lx: 0, cut: 1 } },
  { t: 'The grapple comes down', d: 'The crane stands with its legs on both sides of lane and track. Its frame comes down over the trailer, and four arms swing in under the reinforced edges. A trailer without these edges would be crushed. That is why most trailers cannot use this crane.', s: { lx: 0, cut: 1, hy: 11, hz: 0, arm: 1 } },
  { t: 'Lift', d: 'About 30 tonnes leave the ground: up to 24 to 27 t of freight and the trailer itself. The crane is built for 40 t on its frame. The tractor unit stays below and is free.', s: { lx: 0, cut: 1, ty: 11, tz: 5.2, hy: 11, hz: 5.2, arm: 1 } },
  { t: 'Across', d: 'The trolley runs along the bridge and carries the trailer over to the train. One lift takes about three minutes, by my estimate. A train of 700 m carries some 35 trailers, so one crane needs nearly two hours to load it.', s: { lx: 0, cut: 1, ty: 0, tz: 5.2, hy: 0, hz: 5.2, arm: 1 } },
  { t: 'Into the pocket', d: 'The wagon has a deep pocket between its beams. The wheels of the trailer sink into it. Without the pocket a 4 m high trailer on a flat wagon would hit bridges and tunnels.', s: { lx: 0, cut: 1, ty: 0, tz: -0.75, hy: 0, hz: -0.75, arm: 1 } },
  { t: 'Locked', d: 'The kingpin, the same bolt that holds the trailer on the lorry, locks into a stand on the wagon. A worker walks along the train and checks every lock, then the brakes are tested. The arms open and the frame goes up.', s: { lx: 0, cut: 1, ty: 0, tz: -0.75, hy: 0, hz: 5.6, man: 1 } },
  { t: 'The lorry goes home', d: 'The tractor unit couples up to a trailer that came in on the morning train, or leaves empty. The driver sleeps at home. A driver who had taken the trailer to Hamburg by road would need a long rest on the way.', s: { lx: 24, cut: 1, ty: 0, tz: -0.75, hy: 0, hz: 5.6, man: 1 } },
  { t: 'Night train', d: 'In the evening an electric locomotive pulls the train out. One driver now moves what 35 lorry drivers would have moved. At the other end a crane does everything in reverse, and another lorry drives the last 50 km.', s: { lx: 24, cut: 1, ty: 0, tz: -0.75, hy: 0, hz: 5.6, wx: 0, night: 1 } },
];
const BASE = { lx: 0, cut: 0, ty: 11, tz: 0, hy: 11, hz: 5.6, arm: 0, wx: 0, man: 0, night: 0 };
export default async function (el, K) {
  const { s, h, txt, c } = K, W = 820, HT = 600, pts = []; for (const x of [-14, 14.5]) for (const y of [-9, 16]) for (const z of [0, 14]) pts.push([x, y, z]);
  const pr = fitProjection(pts, W, HT, { pad: 14 }), P = (p) => iso(p, pr);
  const tone = (f, k) => (k === 0 ? K.mix(f, '#ffffff', 0.3) : k === 1 ? f : K.mix(f, c.ink, 0.2));
  const pg = (p) => 'M' + p.map((q) => { const [x, y] = P(q); return x.toFixed(1) + ' ' + y.toFixed(1); }).join('L') + 'Z';
  let out = []; const path = (d, f, st, w = 0.6, extra = '') => out.push(`<path d="${d}" fill="${f}" stroke="${st || 'none'}" stroke-width="${w}" stroke-linejoin="round" ${extra}/>`);
  const box = (x0, x1, y0, y1, z0, z1, f, st = K.mix(c.ink, f, 0.25)) => { path(pg([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]]), tone(f, 0), st); path(pg([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]]), tone(f, 1), st); path(pg([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]]), tone(f, 2), st); };
  const line = (a, b, st, w = 1) => { const p = P(a), q = P(b); out.push(`<path d="M${p}L${q}" stroke="${st}" stroke-width="${w}" fill="none"/>`); };
  const wheel = (x, y, r, z = r) => { const ring = (R) => pg([...Array(18)].map((_, i) => [x + R * Math.cos((i * Math.PI) / 9), y, z + R * Math.sin((i * Math.PI) / 9)])); path(ring(r), '#3a3236', c.ink); path(ring(r * 0.55), '#b9b0b2', c.ink, 0.5); path(ring(r * 0.18), c.ink); };
  const steel = '#aaa3a5', dark = '#6b6165', red = c.a, blue = c.b, yel = c.d;
  const trailer = (x, y, z, wheels = 1) => { // floor at 1.2, length 13.6
    const a = x - 6.8, b = x + 6.8, l = y - 1.27, r = y + 1.27;
    box(a, b, l + 0.7, r - 0.7, z + 0.85, z + 1.12, dark);
    if (wheels) for (const w of [-5.2, -3.9, -2.6]) wheel(x + w, r - 0.05, 0.5, z + 0.5);
    box(x + 3.4, x + 3.6, r - 0.45, r - 0.25, z + 0.35, z + 1.1, dark);
    box(a, b, l, r, z + 1.12, z + 1.3, yel); // reinforced edge
    box(a, b, l, r, z + 1.3, z + 4, '#efe9e6');
    for (let i = 1; i < 11; i++) line([a + i * 1.236, r, z + 1.32], [a + i * 1.236, r, z + 3.96], K.mix(c.ink, '#efe9e6', 0.72), 0.7);
    line([b, y, z + 1.32], [b, y, z + 3.96], K.mix(c.ink, '#efe9e6', 0.5), 0.8);
    for (const g of [-2.44, 2.44]) path(pg([[x + g - 0.4, r, z + 1.12], [x + g + 0.4, r, z + 1.12], [x + g + 0.4, r, z + 1.3], [x + g - 0.4, r, z + 1.3]]), red);
  };
  const tractor = (x, y) => { // coupling at x + 5, cab in front
    const l = y - 1.2, r = y + 1.2; box(x + 3.6, x + 9.4, l + 0.5, r - 0.5, 0.65, 0.95, dark); wheel(x + 4.6, r, 0.5); wheel(x + 8.3, r, 0.5); box(x + 4.1, x + 5.2, l + 0.6, r - 0.6, 0.95, 1.12, '#4a4044');
    box(x + 7.35, x + 9.55, l, r, 0.95, 3.7, red); path(pg([[x + 9.55, l + 0.15, 2], [x + 9.55, r - 0.15, 2], [x + 9.55, r - 0.15, 3.05], [x + 9.55, l + 0.15, 3.05]]), '#33434f', c.ink); path(pg([[x + 8.3, r, 1.95], [x + 9.4, r, 1.95], [x + 9.4, r, 3], [x + 8.3, r, 3]]), '#465a68', c.ink);
    line([x + 8.2, r, 1.05], [x + 8.2, r, 3.1], c.ink, 0.6); box(x + 9.55, x + 9.7, l, r, 0.5, 0.95, dark); for (const q of [l + 0.25, r - 0.6]) path(pg([[x + 9.7, q, 0.65], [x + 9.7, q + 0.35, 0.65], [x + 9.7, q + 0.35, 0.85], [x + 9.7, q, 0.85]]), '#fff3c4', c.ink, 0.4);
    box(x + 5.5, x + 6.9, r - 0.55, r - 0.05, 0.5, 1.05, steel);
  };
  const wagon = (x) => {
    for (const b of [-7.6, 7.6]) { for (const w of [-0.9, 0.9]) wheel(x + b + w, 0.75, 0.46, 0.62); box(x + b - 1.4, x + b + 1.4, 0.8, 1, 0.55, 0.85, dark); box(x + b - 1.7, x + b + 1.7, -1.3, 1.3, 1.05, 1.3, blue); }
    box(x - 5.9, x + 5.9, -1.45, -1.25, 0.45, 1.3, blue); box(x - 5.9, x + 5.9, -1.25, 1.25, 0.3, 0.42, dark); box(x + 5.0, x + 5.6, -0.35, 0.35, 0.42, 1.0, yel);
  };
  const front = (x) => { box(x - 5.9, x + 5.9, 1.3, 1.48, 0.45, 1.12, blue); for (let i = -5; i <= 5; i++) line([x + i, 1.48, 0.5], [x + i, 1.48, 1.08], K.mix(blue, c.ink, 0.5), 0.7); for (const q of [-0.9, 0.9]) box(x + 9.3, x + 9.8, q - 0.18, q + 0.18, 0.95, 1.25, dark); };
  const man = (x, y) => { box(x - 0.13, x + 0.13, y - 0.2, y + 0.2, 0.15, 0.85, '#33434f'); box(x - 0.15, x + 0.15, y - 0.25, y + 0.25, 0.85, 1.45, '#f08a2f'); box(x - 0.11, x + 0.11, y - 0.12, y + 0.12, 1.5, 1.75, '#fff'); };
  const leg = (x, y) => { box(x - 1, x + 1, y - 0.4, y + 0.4, 0.05, 0.75, dark); box(x - 0.4, x + 0.4, y - 0.38, y + 0.38, 0.75, 12.6, red); for (let z = 1.4; z < 12.4; z += 0.8) line([x - 0.2, y + 0.38, z], [x + 0.2, y + 0.38, z], K.mix(red, '#ffffff', 0.6), 0.8); };
  const ground = () => {
    path(pg([[-14.5, -9.2, 0], [15, -9.2, 0], [15, 16.6, 0], [-14.5, 16.6, 0]]), c.soft, c.line); path(pg([[-14.5, -2.6, 0], [15, -2.6, 0], [15, 2.6, 0], [-14.5, 2.6, 0]]), '#ddd5d3');
    for (let x = -14.3; x < 14.8; x += 0.8) path(pg([[x, -1.3, 0.05], [x + 0.28, -1.3, 0.05], [x + 0.28, 1.3, 0.05], [x, 1.3, 0.05]]), '#a89fa0');
    for (const y of [-0.75, 0.75]) box(-14.5, 15, y - 0.05, y + 0.05, 0.06, 0.18, dark); for (const y of [-5.2, 14.8]) box(-14.5, 15, y - 0.06, y + 0.06, 0, 0.08, steel);
    for (const y of [8.9, 13.1]) for (let x = -14; x < 13; x += 2.4) path(pg([[x, y - 0.07, 0.01], [x + 1.3, y - 0.07, 0.01], [x + 1.3, y + 0.07, 0.01], [x, y + 0.07, 0.01]]), '#ffffff', c.line, 0.4);
  };
  const cont = (x, z, f) => { box(x, x + 6.06, -8.8, -6.36, z, z + 2.59, f); for (let i = 1; i < 16; i++) line([x + i * 0.379, -6.36, z + 0.12], [x + i * 0.379, -6.36, z + 2.48], tone(f, 2), 0.6); };
  const scene = (v) => {
    out = []; ground(); const cf = (f) => K.mix(f, '#ffffff', 0.45);
    cont(-12.4, 0, cf(blue)); cont(-12.4, 2.6, cf(yel)); cont(-6, 0, cf(red)); cont(0.4, 0, cf(yel)); cont(0.4, 2.6, cf(blue)); cont(6.8, 0, cf(c.mut));
    leg(-11.8, -5.2); leg(12.2, -5.2); const hang = v.tz > 0.05 || v.ty < 10.9;
    const onW = v.ty < 2.5, fade = (x, f) => { const o = Math.max(0, Math.min(1, (17 - Math.abs(x)) / 9)); if (o <= 0) return; out.push(`<g opacity="${o}">`); f(); out.push('</g>'); };
    if (v.night > 0.01) for (const k of [-1, 1]) fade(v.wx + k * 19.5, () => { const x = v.wx + k * 19.5; wagon(x); trailer(x, 0, -0.75); front(x); });
    fade(v.wx, () => { wagon(v.wx); if (onW) trailer(v.wx, v.ty, v.tz); front(v.wx); }); if (v.man > 0.5) man(3.4, 3.6);
    fade(v.lx, () => tractor(v.lx, 11)); if (!onW) fade(v.ty > 10.9 && !hang ? v.lx : 0, () => trailer(v.ty > 10.9 && !hang ? v.lx : 0, v.ty, v.tz));
    if (v.cut < 0.5) line([v.lx + 7.3, 11, 1.8], [v.lx + 6.8, 11, 1.6], c.b, 2);
    // spreader frame and arms
    const z = v.hz + 4.15, y = v.hy; if (v.arm > 0.02) for (const x of [-2.44, 2.44]) box(x - 0.2, x + 0.2, y + 1.3, y + 1.52, z - 3.1, z + 0.2, dark); else for (const x of [-2.44, 2.44]) box(x - 0.2, x + 0.2, y + 1.5, y + 1.7, z - 1.2, z + 0.2, dark);
    box(-3.1, 3.1, y - 1.3, y + 1.4, z + 0.1, z + 0.55, yel); for (const [x, q] of [[-2, -0.8], [2, -0.8], [-2, 0.8], [2, 0.8]]) line([x, y + q, z + 0.55], [x * 0.8, y + q, 12.6], c.ink, 1);
    leg(-11.8, 14.8); leg(12.2, 14.8);
    for (const x of [-11.8, 12.2]) box(x - 0.4, x + 0.4, -6.2, 15.8, 12.6, 13.1, red); for (const x of [-2.1, 1.3]) box(x, x + 0.8, -6.6, 16.2, 13.1, 14.3, red); for (const q of [-5.2, 14.8]) box(-12.2, 12.6, q - 0.35, q + 0.35, 12.6, 13.1, red);
    box(-2.3, 2.3, y - 1.4, y + 1.4, 14.3, 15.1, steel); box(-0.9, 0.9, y - 0.7, y + 0.7, 15.1, 15.5, dark);
    return out.join('');
  };
  let v = { ...BASE, lx: -26 }, from = v, to = { ...BASE }, u = 1, g, mark, bg, narrowText;
  const paint = () => { g.innerHTML = scene(v); bg.setAttribute('fill', K.mix('#ffffff', '#5b6b83', v.night * 0.55)); };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  K.stepper(el, { steps: STEPS, draw(stage) {
    bg = s('rect', { width: W, height: HT, fill: '#ffffff' }); g = s('g'); mark = s('g'); const svg = s('svg', { viewBox: `0 0 ${W} ${HT}`, width: '100%', role: 'img', 'aria-label': 'Isometric drawing of a terminal: gantry crane, wagon, semi-trailer and tractor unit' }, bg, g, mark); stage.append(svg);
    const labels = () => { const n = el.clientWidth < 560, z = n ? 29 : 14; mark.replaceChildren(...[[[-11.8, 14.8, 7], 'gantry crane', 'start', 12], [[15, 0, 0], 'track', 'start', 2], [[15, 11, 0], 'lorry lane', 'start', 6], [[12.9, -8.8, 1.3], 'containers', 'start', 4]].map(([p, t, a, dx]) => { const [x, y] = P(p); const c = n && t === 'containers'; return txt(c ? W - 2 : Math.max(4, Math.min(W - 4, x + dx)), y + (c ? 46 : 6), t, { size: z, w: 600, a: c ? 'end' : a, halo: true }); })); };
    K.fit(stage, labels); paint();
    return (i, p) => { from = { ...v }; to = { ...BASE, ...STEPS[i].s }; u = 0; if (reduced) { v = { ...to }; u = 1; paint(); } };
  } });
  K.loop(el, (_, dt) => { if (u >= 1) { if (to.night) { v.wx = (v.wx + dt * 5) % 19.5; paint(); } return; } u = Math.min(1, u + dt / 2.4); const e = u * u * (3 - 2 * u); v = {}; for (const k in to) v[k] = from[k] + (to[k] - from[k]) * e; if (to.night) v.wx = 0; if (to.arm !== from.arm) v.arm = u > 0.85 ? to.arm : from.arm; if (to.arm < from.arm) v.arm = u > 0.15 ? 0 : 1; paint(); });
}
