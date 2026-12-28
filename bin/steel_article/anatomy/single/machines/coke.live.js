// Coke oven battery: what moves and what is said. Used by the build (first picture) and by the page. Metres; the pushed oven is cut along its middle, x = 0; y runs from the ram to the wagon.
export const HL = 10.4, Z0 = 5.4, Z1 = 13.83, ROOF = 15.3, WIDE = 0.59, PITCH = 1.6, OVENS = 12, YC = 9.2, XC = -4, XE = -19.1; // oven 20.8 x 8.43 x 0.59 m
export const TOP = Z0 + 93 / (20.8 * 0.59), HOLES = [-7.6, -2.6, 2.6, 7.6], GUIDE = [11.4, 12.9], HEAD = -11.7, CAR = -1, CY = 15.4, TOWER = -22, WHARF = { x0: -13.4, x1: -2.6, y0: 19.2, y1: 23.6, z0: 2.2, z1: 0.5 }, LARRY = -12.5;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, sm = (t, a, b) => { const u = clamp((t - a) / (b - a)); return u * u * (3 - 2 * u); }, fmt = (v) => Math.round(v).toLocaleString('en-US');
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), blend = (p, q, u) => { const a = rgb(p), b = rgb(q); return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * u).toString(16).padStart(2, '0')).join(''); };
// coal is dark and cold, it starts to glow above about 500 °C
export function tone(heat, T, cold = '#5d6880') { const h = heat(Math.max(T, 640)), u = clamp((T - 430) / 260); return { fill: blend(cold, h.fill, u), edge: blend('#2f3a55', h.edge, u), core: blend('#76819a', h.core, u) }; }
// temperature across a slot after some hours: hot at the walls, the middle comes last (q = 0 middle, 1 wall)
export const across = (hours, q) => { const wall = 680 + 370 * clamp(hours / 9), mid = mix(30, 1050, sm(hours, 9, 23)); return mid + (wall - mid) * Math.pow(q, 1.7); };

export const END = 31, STEPS = [5, 10.6, 14.8, 21.2, 25.5, 31];
export const CONTROLS = [{ type: 'button', key: 'push', label: 'Push the oven' }];
export const format = (key, v) => String(v);
export const PARTS = {
  cake: ['The oven, cut open', 'baked without air for most of a day. Coal becomes coke at over 1,000 °C'],
  slots: ['Ovens', '59 centimetres wide, 8.43 metres high and 20.8 metres long, side by side like books on a shelf'],
  flue: ['Heating flues', 'gas burns inside the walls at 1,245 to 1,300 °C. No flame touches the coal'],
  wall: ['Brick walls', 'they pass the heat to the coal on both sides'],
  regen: ['Brick chambers', 'burnt gas heats the bricks, then the bricks heat the air for the flames'],
  roof: ['Oven roof', 'holes above every oven let the coal in'],
  door: ['Oven doors', 'they keep the air out. Both ends must open for a push'],
  ram: ['Ram', 'pushes the whole cake out in under a minute'],
  pusher: ['Pusher machine', 'drives along the battery and carries the ram'],
  guide: ['Coke guide', 'leads the cake from the oven into the wagon'],
  glow: ['Glowing coke', 'tens of tonnes. In the open air it starts to burn'],
  car: ['Quench wagon', 'takes one load, about 55 tonnes'],
  loco: ['Locomotive', 'moves the wagon between oven, tower and wharf'],
  tower: ['Quenching tower', 'drawn far too small. The real one at Schwelgern is 70 metres high'],
  water: ['Water', 'about 100 cubic metres for one load'],
  steam: ['Steam', 'part of the water leaves as a white cloud'],
  wharf: ['Wharf', 'a slope where the cooled coke is tipped'],
  larry: ['Charging car', 'fills an empty oven through the holes in the roof'],
  pipe: ['Standpipes', 'gas, tar and benzene leave the coal here'],
  main: ['Gas main', 'collects the coke-oven gas of all ovens'],
  heap: ['One oven full of coal', '79 tonnes or 93 cubic metres, as big as it is beside this battery'],
  person: ['A person', '1.75 m tall, for scale'],
};

export function init(args, phys) { return { set: {}, t: 0, on: false, run: 2 }; }
export function act(s, key, still) { if (still) { s.t = STEPS.find((v) => v > s.t + 0.01) ?? STEPS[0]; if (s.t >= END) s.t = 0; s.still = true; return; } s.on = !s.on; }
export function step(s, dt, jump) { s.run += dt; if (s.on) { s.t += dt; if (s.t >= END) { s.t = 0; s.on = false; } } }
// everything follows from the time t of one round (seconds on the page, about 25 hours in the plant)
function stateOf(t) {
  const push = clamp((t - 1.8) / 6.4), p = push * push * (3 - 2 * push), head = mix(HEAD, GUIDE[1], p * (1 - sm(t, 8.3, 11.4))), back = t < 8.3 ? Math.max(-HL, head) : 99, front = back + 2 * HL, fill = sm(t, 14.6, 19.8), hours = t < 14.6 ? 25 : 25 * clamp((t - 20) / 10.4);
  return { head, back, front, fill, hours, T: t < 14 ? 1050 : across(hours, 0), doorC: sm(t, 0.2, 1.6) - sm(t, 11.4, 12.7), doorP: sm(t, 0.2, 1.5) - sm(t, 11.6, 12.8), car: -21 * sm(t, 8.7, 12) + 14 * sm(t, 17.2, 19.4) + 7 * sm(t, 22.8, 25), load: clamp((front - GUIDE[1]) / (2 * HL)) * (1 - sm(t, 19.9, 22)), tip: sm(t, 19.5, 20) - sm(t, 22.1, 22.7), out: sm(t, 20, 22.2) * (1 - sm(t, 27, 30.5)), hot: t < 9 ? 1050 : mix(mix(1050, 990, clamp((t - 9) / 3.4)), 80, sm(t, 12.5, 16.4)), wet: sm(t, 12.2, 12.6) * (1 - sm(t, 16, 16.6)), steam: sm(t, 12.5, 13.6) * (1 - sm(t, 16.6, 19)), larry: sm(t, 12.8, 14.5) - sm(t, 20.2, 22), pour: sm(t, 14.6, 14.9) * (1 - sm(t, 19.4, 19.8)) };
}
// on a phone the view follows the wagon to the tower and back
export function pan(s) { const t = s.t, u = sm(t, 9.2, 12) - 0.45 * sm(t, 17.2, 19.4) - 0.55 * sm(t, 23, 25); return [-11.5 * u, -1.5 * u]; }
const SAY = [
  [0.01, 'about 25 hours done, ready to push', 'This oven has baked for about 25 hours. Press the button and it is pushed out. At Schwelgern in Duisburg one of the 140 ovens is due about every 11 minutes.'],
  [1.8, 'the doors come off', 'When the coal is done, <b>the doors at both ends come off</b>.'],
  [8.5, 'pushing, under a minute in the plant', '<b>A ram pushes the glowing cake out</b>, and the guide leads it into the wagon. In the open air the coke starts to burn.'],
  [12.2, 'the wagon hurries to the tower', 'The wagon takes the glowing coke <b>under the quenching tower</b>. The ram goes back and the doors close.'],
  [17, 'water on the coke, coal into the oven', '<b>About 100 cubic metres of water</b> cool the load from over 1,000 to 80 °C. The empty oven already gets <b>79 tonnes of fresh coal</b> from above.'],
  [22.8, 'coke onto the wharf', 'Grey and cold, <b>about 55 tonnes of coke</b> slide onto the wharf. Through the holes in the roof the oven is filled to the top.'],
  [31, 'baking without air', 'Now the coal bakes <b>for about 25 hours without air</b>. Gas, tar and benzene leave through the standpipe, and the middle of the oven gets hot last.'],
];
export function read(s) {
  const q = stateOf(s.t), say = SAY.find((v) => s.t <= v[0]) ?? SAY[SAY.length - 1], charged = s.t < 1.8 || s.t > 19.8;
  return { of: 'One oven at Schwelgern', cells: [['coal in', '79 t'], ['coke out', 'about 55 t'], ['time in the oven', charged ? `${fmt(q.hours)} h` : 'being emptied and filled'], ['coke in the wagon', q.load > 0.02 ? `about ${fmt(Math.round(q.hot / 10) * 10)} °C` : 'none']],
    status: s.t > 0 && !s.on && !s.still ? `stopped: ${say[1]}` : say[1], say: say[2], buttons: { push: { label: s.still ? (s.t > 0 ? 'Next step' : 'Push the oven') : s.on ? 'Stop' : s.t > 0 ? 'Go on' : 'Push the oven' } } };
}

const F = (v) => Math.round(v * 100) / 100, R = (i, k) => (i * k) % 1, H = (i, k) => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); }; // R: even steps, H: scattered
const lump = (x, y, a, i) => `M${F(x - a)} ${F(y)}l${F(a * 0.7)} ${F(-a * (0.8 + 0.4 * R(i, 0.377)))}l${F(a)} ${F(a * 0.4)}l${F(a * 0.3)} ${F(a * 0.8)}l${F(-a)} ${F(a * 0.5)}Z`;
export function draw(m, s) {
  const q = stateOf(s.t), body = m.yz(0), hl = (d, c, x = '') => `<path class="hl" d='${d}' style="fill:${c.fill};stroke:${c.edge}${x}"/>`, open = (d, c, x = '') => `<path class="hl" d='${d}' style="fill:none;stroke:${c}${x}"/>`;
  // inside the cut oven: cake or coal, seen from its side
  let o = ''; const c = tone(m.heat, q.T);
  if (s.t < 8.3) { const y0 = q.back, y1 = HL; if (y0 < y1 - 0.02) {
    o += `<path d='${m.flat([[y0, Z0], [y1, Z0], [y1, TOP], [y0, TOP]])}' style="fill:${c.fill}"/><path d='${m.flat([[y0, Z0 + 1.9], [y1, Z0 + 1.9], [y1, TOP - 1.7], [y0, TOP - 1.7]])}' style="fill:${c.core};fill-opacity:.55"/>`; let k = '';
    for (let i = 0; i < 46; i++) { const y = y0 + 0.3 + R(i, 0.618) * 20.2, z = Z0 + 0.4 + R(i, 0.7549) * 6, l = 0.6 + 0.9 * R(i, 0.533); if (y < y1 - 0.5) k += `M${F(y)} ${F(z)}l${F(0.18 - 0.36 * R(i, 0.21))} ${F(l * 0.5)}l${F(0.3 * R(i, 0.57))} ${F(l * 0.5)}`; } o += open(k, c.edge, ';stroke-opacity:.75') + open(m.flat([[y0, Z0], [y1, Z0], [y1, TOP], [y0, TOP]]), c.edge); } }
  else if (q.fill > 0) { const amp = 1.5 * Math.sin(Math.PI * Math.min(1, q.fill * 1.02)), lvl = Z0 + (TOP - Z0) * q.fill, pts = [[-HL, Z0]]; for (let i = 0; i <= 52; i++) { const y = -HL + (i / 52) * 2 * HL, d = Math.min(...HOLES.map((h) => Math.abs(y - h))); pts.push([y, clamp(lvl + amp * (0.75 - d * 0.62), Z0 + 0.02, TOP + 0.4)]); } pts.push([HL, Z0]);
    o += hl(m.flat(pts), c); let k = ''; for (let i = 0; i < 60; i++) { const y = -HL + 0.4 + R(i, 0.618) * 20, z = Z0 + 0.35 + R(i, 0.7549) * 7; if (z < lvl - 0.6) k += `M${F(y)} ${F(z)}l.14 -.16l.16 .1`; } o += open(k, q.T > 520 ? c.edge : '#a3adbd'); }
  if (q.pour > 0.01) { let k = ''; for (const h of HOLES) for (let i = 0; i < 9; i++) { const v = (s.run * 1.7 + i / 9 + h * 0.13) % 1, z = mix(ROOF + 0.2, Z0 + (TOP - Z0) * q.fill + 0.6, v * v * 0.5 + v * 0.5); k += lump(h + 0.26 * (R(i, 0.618) - 0.5), z, 0.12, i); } o += `<path d='${k}' class="hl" style="fill:#3a4560;stroke:#1c2b48;opacity:${F(q.pour)}"/>`; }
  m.html('slotface', `<g transform="${body}">${o}</g>`);
  // gas on its way to the standpipe, only while coal is inside and the doors are shut
  const gas = s.t < 0.2 ? 0.35 : s.t > 15 ? 0.75 * sm(s.t, 15, 20) : 0; m.attr('gas', 'stroke-dashoffset', F(s.run * -9)); m.attr('gas', 'opacity', F(gas));
  // flames in the heating walls
  let fl = ''; for (let i = 3; i < OVENS; i++) { const x = -(i + 0.5) * PITCH; for (const k of [0, 1]) { const w = 0.07 * Math.sin(s.run * 7 + i * 2.1 + k * 1.7), h = 1.5 + 0.35 * Math.sin(s.run * 5.3 + i + k); fl += `M${F(x - 0.12 + k * 0.24)} 6.1q${F(0.1 + w)} ${F(h * 0.5)} ${F(w)} ${F(h)}`; } } m.attr('flames', 'd', fl);
  // ram, doors, charging car, wagon travel as whole parts
  m.move('ram', [0, q.head - HEAD, 0]); m.move('doorC', [-2.7 * sm(q.doorC, 0.3, 1), 0.55 * sm(q.doorC, 0, 0.35), 0]); m.move('doorP', [-2.7 * sm(q.doorP, 0.3, 1), -0.6 * sm(q.doorP, 0, 0.35), 0]); m.move('larry', [LARRY * (1 - q.larry), 0, 0]); m.move('car', [q.car, 0, 0]);
  // cake on its way through the guide, breaking up behind it
  const h = m.heat(1050), h2 = m.heat(1350); let f = ''; if (s.t < 8.3 && q.front > HL + 0.02) {
    const a = Math.max(HL, q.back), b = Math.min(q.front, GUIDE[1]), P = (x, y, z) => [x, y, z], falling = q.front > GUIDE[1] + 0.1 && q.back < GUIDE[1] - 0.05; let k = ''; for (let i = 0; i < 46; i++) { const y = q.back + 0.3 + R(i, 0.618) * 20.2, z = Z0 + 0.4 + R(i, 0.7549) * 6; if (y > a + 0.1 && y < b - 0.3) k += `M${F(y)} ${F(z)}l.1 .4l.15 .4`; }
    if (b > a) f += `<path class="hl" d="${m.poly([P(-0.3, a, TOP), P(0, a, TOP), P(0, b, TOP), P(-0.3, b, TOP)], true)}" style="fill:${h.core};stroke:${h.edge}"/><path class="hl" d="${m.poly([P(-0.3, b, Z0), P(0, b, Z0), P(0, b, TOP), P(-0.3, b, TOP)], true)}" style="fill:${h.fill};stroke:${h.edge}"/><g transform="${body}">${hl(m.flat([[a, Z0], [b, Z0], [b, TOP], [a, TOP]]), h)}${open(k, h.edge)}</g>`;
    if (falling) { const wv = 0.12 * Math.sin(s.run * 9), pts = [[12.9, TOP], [13.35, TOP - 0.5 + wv], [13.9, TOP - 2.4], [14.35 + wv, TOP - 4.8], [14.7, 5.2], [13.35, 4.9], [12.9, Z0]]; f += `<g transform="${body}">${hl(m.flat(pts), h, ';fill-opacity:.92')}</g>`; let g1 = '', g2 = ''; for (let i = 0; i < 26; i++) { const v = (s.run * 0.95 + i * 0.137) % 1, y = 13 + v * 1.9 + 0.3 * R(i, 0.29), z = 12.4 - R(i, 0.618) * 5 - v * v * 6.2; if (z < 4.7) continue; const p = m.S([0.1 - 0.7 * R(i, 0.53), y, z]), t = lump(p[0], p[1], 2.2 + 1.8 * R(i, 0.77), i); if (i % 3) g1 += t; else g2 += t; } f += `<path class="hl" d="${g1}" style="fill:${h.core};stroke:${h.edge}"/><path class="hl" d="${g2}" style="fill:${h.fill};stroke:${h.edge}"/>`; }
    let fm = ''; for (let i = 0; i < 7; i++) { const v = (s.run * 1.3 + i * 0.29) % 1, y = Math.min(b, HL + 0.4 + i * 0.6), p = m.S([-0.1, y, TOP + 0.1 + v * 1.1]), l = 7 * (1 - v); if (y < b) fm += `M${F(p[0])} ${F(p[1])}q${F(2 * Math.sin(s.run * 8 + i))} ${F(-l / 2)} 0 ${F(-l)}`; } f += `<path class="hl" d="${fm}" style="fill:none;stroke:${h2.fill};stroke-width:1.3px"/>`;
  } m.html('cakeout', f);
  // the load in the wagon and its side flap (drawn at the wagon’s home, they travel with it)
  const X = CAR, tn = tone(m.heat, q.hot, '#8c96a8'); let l = ''; if (q.load > 0.01) { const zb = 3.2 + 1.75 * q.load, zf = 2.1 + 2.35 * q.load, x0 = X - 5.05, x1 = X + 5.05, y0 = CY - 2.05, y1 = CY + 2.05, at = (u, v) => [mix(x0, x1, u), mix(y0, y1, v), mix(zb, zf, v) + 0.25 * Math.sin(u * 9 + 1) * Math.sin(v * 3)], edge = []; for (let i = 0; i <= 12; i++) edge.push(at(i / 12, 0)); for (let i = 12; i >= 0; i--) edge.push(at(i / 12, 1)); l = `<path class="hl" d="${m.poly(edge, true)}" style="fill:${tn.fill};stroke:${tn.edge}"/>`; let g1 = '', g2 = ''; for (let i = 0; i < 64; i++) { const p = m.S(at(0.03 + 0.94 * H(i, 3), 0.06 + (0.86 * (i + H(i, 4))) / 64)), t = lump(p[0], p[1], 1.9 + 1.7 * R(i, 0.33), i); if (i % 2) g1 += t; else g2 += t; } l += `<path class="hl" d="${g1}" style="fill:${tn.core};stroke:${tn.edge}"/><path class="hl" d="${g2}" style="fill:${tn.fill};stroke:${tn.edge}"/>`; } m.html('load', l);
  const an = q.tip * 1.05, fy = CY + 2.25, fz = 4.75, hy = fy + Math.sin(an) * 2.9, hz = fz - Math.cos(an) * 2.9, E = (x, u) => [x, mix(fy, hy, u), mix(fz, hz, u)]; m.html('flap', (an > 0.03 ? `<path d="${m.poly([[X - 5.2, fy, 1.85], [X + 5.2, fy, 1.85], [X + 5.2, fy, fz], [X - 5.2, fy, fz]], true)}" style="fill:${q.load > 0.05 ? tn.fill : '#c3cad6'}"/>` : '') + `<path class="iso-shade" data-shade="${an > 0.5 ? 3 : 2}" d="${m.poly([E(X - 5.2, 0), E(X + 5.2, 0), E(X + 5.2, 1), E(X - 5.2, 1)], true)}"/><path class="iso-line" data-tone="mid" data-free="" d="${m.poly([E(X - 5.2, 0), E(X + 5.2, 0), E(X + 5.2, 1), E(X - 5.2, 1)], true)}${[-3.5, -1.75, 0, 1.75, 3.5].map((v) => m.poly([E(X + v, 0.04), E(X + v, 0.96)])).join('')}"/>`);
  // coke on the wharf
  let w = ''; if (q.out > 0.01) { const gone = sm(s.t, 27, 30.5), W = WHARF, u0 = gone, u1 = sm(s.t, 20, 21.6), z = (u) => mix(W.z0, W.z1, u) + 0.12; let g1 = '', g2 = ''; for (let i = 0; i < 170; i++) { const u = (i + H(i, 1)) / 170, x = W.x0 + 0.5 + H(i, 2) * (W.x1 - W.x0 - 1); if (u > u1 || u < u0) continue; const p = m.S([x, mix(W.y0 + 0.2, W.y1 - 0.3, u), z(u)]), t = lump(p[0], p[1], 2 + 1.8 * R(i, 0.33), i); if (i % 2) g1 += t; else g2 += t; } if (s.t < 22.2) for (let i = 0; i < 40; i++) { const v = (s.run * 1.5 + i * 0.137) % 1, p = m.S([X - 7 - 4.8 + 9.6 * R(i, 0.618), mix(CY + 2.3, W.y0 + 0.4, v), mix(3, W.z0 + 0.1, v)]), t = lump(p[0], p[1], 2 + 1.6 * R(i, 0.33), i); g1 += t; } w = `<path class="hl" d="${g2}" style="fill:#8c96a8;stroke:#4a566f"/><path class="hl" d="${g1}" style="fill:#a3adbd;stroke:#4a566f"/>`; } m.html('spill', w);
  // water in ink, steam as soft white puffs
  let wa = ''; if (q.wet > 0.01) for (let i = 0; i < 64; i++) { const x = TOWER - 5 + 10 * H(i, 5), y = CY - 1.9 + 3.8 * H(i, 6), v = (s.run * 1.9 + i * 0.31) % 1, z = mix(8.8, 5.1, v); wa += m.poly([[x, y, z], [x, y, z - 0.6]]); } m.html('water', wa ? `<path class="hl" d="${wa}" style="fill:none;stroke:#4a6a9a;stroke-width:1px;opacity:${F(q.wet)}"/>` : '');
  // one cloud: all rims first, then all white middles, so that only the outer edge is left; puffs grow out of the tower and shrink away at the top
  let r1 = '', r2 = ''; if (q.steam > 0.01) for (let i = 0; i < 26; i++) { const low = i > 19, n = low ? 6 : 20, v = (s.run * (low ? 0.3 : 0.17) + (i % n) / n) % 1, p = low ? m.S([TOWER + 5.6 + v * 2.6, CY - 1.4 + 2.8 * R(i, 0.618), 5.6 + v * 1.9]) : m.S([TOWER + Math.sin(i * 2.4) * (2.4 + v * 1.6) + v * 1.6, CY + Math.cos(i * 1.7) * 1.4, 18.6 + v * 7]), r = (low ? 9 : 15 + 11 * v) * Math.sin(Math.PI * Math.pow(0.12 + 0.88 * v, 0.8)) * q.steam; if (r < 3.5) continue; r1 += `<circle cx="${F(p[0])}" cy="${F(p[1])}" r="${F(r + 0.6)}"/>`; r2 += `<circle cx="${F(p[0])}" cy="${F(p[1])}" r="${F(r)}"/>`; } m.html('steam', r1 ? `<g fill="#adb5c4">${r1}</g><g fill="#fff">${r2}</g>` : '');
}
