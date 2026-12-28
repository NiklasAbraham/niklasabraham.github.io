// The hydrogen route: what moves and what is said. Used by the build (first picture) and by the page. Metres, a schematic with sizes chosen by eye.
// The three streams are told apart by their marks, never by colour: hydrogen = navy dashes, water = grey dots, iron = pellets.
export const SH = [-2.6, -3.35], IN = [[3.6, 0.6], [6.2, 2.6], [14.6, 2.55]], GASIN = 7.4, SURF = 14.2, STACK = { x0: -1.7, x1: 5.2, y0: 6.5, y1: 8, z0: 0.5, z1: 3.3, n: 8 }, SCR = [-8.6, 3.2, 1], EAF = [8.6, -2], LIFT = [-9, -2.6], BELT = [[-2.6, 2.35], [1.1, 2.35], [5.5, 12.3]], BATH = 6.78, TIP = 7.11;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, sm = (t, a, b) => { const u = clamp((t - a) / (b - a)); return u * u * (3 - 2 * u); };
const F = (v) => Math.round(v * 100) / 100, F1 = (v) => Math.round(v * 10) / 10, H = (i, k) => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); };
export const rIn = (z) => { let i = 1; while (i < IN.length - 1 && IN[i][0] < z) i++; const [a, p] = IN[i - 1], [b, q] = IN[i]; return p + ((q - p) * clamp((z - a) / (b - a))); };

const sw = (key, t, on) => `<span class="sw" data-k="sw-${key}" role="img" aria-label="${t}${on ? ', shown now' : ''}" data-on="${on ? 1 : 0}">${t}</span>`;
export const NAMES = { all: 'Everything', h2: 'Hydrogen', water: 'Water', iron: 'Iron' };
export const CONTROLS = Object.entries(NAMES).map(([key, t]) => ({ type: 'button', key, label: sw(key, t, key === 'all') }));
export const format = (key, v) => String(v);
export const PARTS = {
  cells: ['Electrolysis', 'a stack of cells. Electricity splits water into hydrogen and oxygen'],
  power: ['Power supply', 'about two thirds of all the electricity of this route goes into the cells'],
  tank: ['Water tank', 'the water that is going to be split'],
  oxygen: ['Oxygen', 'the second gas from the cells. It leaves here'],
  fresh: ['Fresh hydrogen', 'on its way from the cells to the heater'],
  heater: ['Heater', 'brings the hydrogen to the temperature the shaft needs'],
  hot: ['Hot hydrogen', 'enters in the lower part of the shaft'],
  shaft: ['Shaft', 'the pellets sink slowly, the gas rises. Nothing melts here'],
  pellets: ['Pellets', 'ore at the top, metal full of pores at the bottom. Drawn far too large'],
  top: ['Top gas', 'steam, and the hydrogen that was not used up'],
  scrubber: ['Scrubber', 'the steam turns back into water and falls out, the hydrogen goes round again'],
  basin: ['Water basin', 'here the oxygen of the ore ends up, as part of the water'],
  compressor: ['Compressor', 'sends unused hydrogen round again'],
  ore: ['Ore pellets', 'for this route they should contain at least 67 % iron'],
  lift: ['Bucket elevator', 'carries the pellets to the top of the shaft'],
  bin: ['Bin', 'lets the pellets into the shaft'],
  belt: ['Hot conveyor', 'takes the sponge iron to the furnace while it is still hot'],
  furnace: ['Electric arc furnace', 'melts the sponge iron'],
  arc: ['Arc', 'far hotter than the steel has to become'],
  steel: ['Liquid steel', 'the end of this route'],
  person: ['A person', '1.75 m tall'],
};
export function init(args, phys) {
  const pel = [], cols = 12, rows = 29; for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const n = j * cols + i; pel.push([(((i + (j % 2 ? 0.75 : 0.25)) / cols) * 2 - 1) * 0.95 + (H(n, 1) - 0.5) * 0.04, ((j + (H(n, 2) - 0.5) * 0.5) / rows) * (SURF - 3.6), H(n, 3)]); }
  return { set: {}, run: 3, on: 'all', pan: [0, 0], pel };
}
export function act(s, key, still) { s.on = s.on === key ? 'all' : key; if (still) s.jump = true; }
const PAN = { all: [0, 0], h2: [-4.6, 0], water: [-4.6, 0], iron: [4.2, 0] };
export function step(s, dt, jump) { s.run += dt; const p = PAN[s.on], u = jump || s.jump ? 1 : 1 - Math.exp(-dt * 3.2); s.pan = [mix(s.pan[0], p[0], u), mix(s.pan[1], p[1], u)]; s.jump = false; }
export function pan(s) { return s.pan; }
const SAY = {
  all: ['three machines, one chain', 'Electricity splits water. <b>Hydrogen takes the oxygen out of the ore</b> in the shaft, and an arc furnace melts the iron. Choose a stream to follow it.'],
  h2: ['following the hydrogen', '<b>Hydrogen</b> is made in the cells, heated and blown into the lower part of the shaft. What is not used up leaves at the top with the steam, is washed and goes round again.'],
  water: ['following the water', '<b>Water</b> is split in the cells. In the shaft the hydrogen takes oxygen from the ore and becomes steam, and in the scrubber the steam turns back into water.'],
  iron: ['following the iron', '<b>Pellets of ore</b> sink slowly through the hot gas and never melt. The same pellets come out at the bottom as metal full of pores, and the arc furnace melts them.'],
};
export function read(s) { return { of: 'For one tonne of liquid steel, from pellets alone', cells: [['ore pellets', '1.5 t'], ['hydrogen', '51 kg'], ['water split for it', 'about 460 kg'], ['electricity, to liquid steel', '3.5 MWh']], status: SAY[s.on][0], say: SAY[s.on][1] }; }

// temperature and share of metal of a pellet at the height z
export const tempAt = (z) => (z > GASIN ? 800 - 700 * Math.pow(clamp((z - GASIN) / (SURF - GASIN)), 1.35) : 800 - 160 * clamp((GASIN - z) / 3.8)), metal = (z) => clamp((13.4 - z) / 5.6);
export function draw(m, s) {
  const beat = Math.floor(s.run * 30) + s.on; if (s.beat === beat) return; s.beat = beat; // 30 pictures a second are enough, Safari paints every one anew
  const t = s.run, g = m.g, S = m.S;
  for (const key of Object.keys(NAMES)) { m.attr(`sw-${key}`, 'data-on', s.on === key ? '1' : '0'); m.attr(`sw-${key}`, 'aria-label', NAMES[key] + (s.on === key ? ', shown now' : '')); }
  m.attr('root', 'data-follow', s.on);
  // dashes and dots in the pipes
  m.args.flows.forEach(([o, v], i) => m.attr(`f${i}`, 'stroke-dashoffset', F1(((-t * v - o) % 1200))));
  const tick = Math.floor(t * 24); if (s.tick === tick) return; s.tick = tick;

  // pellets in the shaft: a dark core of ore shrinks, pores stay behind; the glow follows the temperature
  const span = SURF - 3.6, groups = {}; let core = '', pores = ''; for (const [x0, z0, r] of s.pel) { const z = 3.6 + ((((z0 - t * 0.3) % span) + span) % span), x = SH[0] + x0 * (rIn(z) - 0.12), k = 0.185 * (0.42 + (0.58 * rIn(z)) / 2.6), T = Math.round(tempAt(z) / 50) * 50, u = metal(z); (groups[T] ??= ['']); groups[T][0] += m.disc(F(x), F(z), k); const c = k * 0.78 * (1 - u); if (c > 0.02) core += m.disc(F(x), F(z), F(c)); if (u > 0.55 && r < 0.8) pores += m.disc(F(x - 0.05), F(z + 0.05), 0.022) + m.disc(F(x + 0.06), F(z - 0.01), 0.026) + m.disc(F(x - 0.02), F(z - 0.07), 0.02); }
  m.html('pellets', Object.entries(groups).map(([T, [d]]) => { const h = m.heat(+T); return `<path class="hl" d='${d}' style="fill:${h.fill};stroke:${h.edge}"/>`; }).join('') + `<path d='${core}' fill="#414c63"/><path d='${pores}' fill="#fff"/>`);
  // gas between the pellets: hydrogen goes up, more and more of it turns into steam
  let h2 = '', st = ''; for (let i = 0; i < 64; i++) { const v = (t * 0.17 + H(i, 5)) % 1, z = mix(GASIN - 0.2, SURF + 0.9, v), side = i % 2 ? 1 : -1, lane = side * mix(1, H(i, 6), sm(v, 0, 0.2)) * (rIn(Math.min(z, 14.5)) - 0.15), x = SH[0] + lane + 0.09 * Math.sin(z * 5 + i); if (H(i, 7) < v * 0.6) st += m.disc(F(x), F(z), 0.1); else h2 += `M${F(x)} ${F(z)}l${F(0.05 * Math.cos(z * 5 + i))} .3`; }
  m.html('gash2', `<path d='${h2}'/>`); m.html('gashalo', `<path d='${h2}'/>`); m.html('gaswater', `<path d='${st}'/>`);

  // cells: two gases bubble up on either side of the membrane, twice as much hydrogen as oxygen
  const w = (STACK.x1 - STACK.x0) / STACK.n; let b1 = '', b2 = ''; for (let c = 0; c < STACK.n; c++) for (let i = 0; i < 9; i++) { const n = c * 9 + i, v = (t * (0.32 + 0.1 * H(n, 1)) + H(n, 2)) % 1, z = mix(STACK.z0 + 0.25, STACK.z1 - 0.28, v), x = STACK.x0 + c * w, r = 0.045 + 0.035 * v; if (i < 6) b1 += m.disc(F(x + 0.2 + 0.15 * H(n, 3)), F(z), F(r)); else b2 += m.disc(F(x + w / 2 + 0.1 + 0.13 * H(n, 3)), F(z), F(r)); }
  m.html('bubh2', `<path d='${b1}'/>`); m.html('bubo2', `<path d='${b2}'/>`);
  // oxygen leaves through its open pipe
  let ox = ''; for (let i = 0; i < 7; i++) { const v = (t * 0.35 + i / 7) % 1, p = S([6.1 + 0.3 * Math.sin(i * 2.4) * v, 7.6, 6.3 + v * 1.9]); ox += `<circle cx="${F1(p[0])}" cy="${F1(p[1])}" r="${F1(1.2 + 1.6 * v)}" opacity="${F(1 - v)}"/>`; } m.html('o2out', ox);

  // scrubber: drops fall, gas passes; the water runs into the basin
  const [cx, cy, cr] = SCR; let dr = '', up = ''; for (let i = 0; i < 40; i++) { const v = (t * 0.55 + H(i, 1)) % 1, z = mix(10.9, 3.1, v), x = cx + (H(i, 2) - 0.5) * 1.6 * cr; dr += `M${F(x)} ${F(z)}l0 -.24`; } for (let i = 0; i < 12; i++) { const v = (t * 0.25 + H(i, 3)) % 1, z = mix(11.3, 4.2, v); up += `M${F(cx + (H(i, 4) - 0.5) * 1.4 * cr)} ${F(z)}l${F(0.1 * Math.sin(z * 3))} -.28`; } m.html('spray', `<path d='${dr}'/>`); m.html('washed', `<path d='${up}'/>`);
  let fall = ''; for (let i = 0; i < 5; i++) { const v = (t * 1.1 + i / 5) % 1; fall += `M${F(cx + 0.06 * (i % 3 - 1))} ${F(mix(1.7, 0.75, v))}l0 -.2`; } m.html('fall', `<path d='${fall}'/>`);

  // buckets in the elevator, pellets on the way in
  let bu = '', bp = ''; for (let i = 0; i < 17; i++) { const z = 1 + ((i * 1.05 + t * 0.9) % 17.85), x = LIFT[0]; bu += `M${F(x - 0.22)} ${F(z + 0.24)}L${F(x + 0.3)} ${F(z + 0.24)}L${F(x + 0.2)} ${F(z)}L${F(x - 0.22)} ${F(z)}Z`; bp += m.disc(F(x - 0.08), F(z + 0.29), 0.1) + m.disc(F(x + 0.13), F(z + 0.28), 0.1); } m.html('buckets', `<path class="ln cut2" d='${bu}'/><path class="ln" d='${bp}' style="fill:#8f99ab;stroke:#414c63"/>`);
  let fd = ''; for (let i = 0; i < 9; i++) { const v = (t * 0.9 + i / 9) % 1; fd += m.disc(F(SH[0] + 0.22 * (H(i, 1) - 0.5)), F(mix(15.9, SURF + 0.35, v * v)), 0.12); } m.html('feed', `<path class="ln" d='${fd}' style="fill:#dfe4ec;stroke:#414c63"/>`);
  // sponge iron on the conveyor, about 600 °C, then down into the furnace
  const h = m.heat(620), A = Math.hypot(BELT[1][0] - BELT[0][0], 0), B = Math.hypot(BELT[2][0] - BELT[1][0], BELT[2][1] - BELT[1][1]), L = A + B; let lu = ''; for (let i = 0; i < 40; i++) { const d = ((i / 40) * L + t * 0.8) % L, on = d < A, u = on ? d / A : (d - A) / B, p = on ? BELT[0] : BELT[1], e = on ? BELT[1] : BELT[2], x = mix(p[0], e[0], u), z = mix(p[1], e[1], u) + 0.12; lu += m.disc(F(x + 0.05 * H(i, 1)), F(z + 0.09 * H(i, 2)), F(0.13 + 0.05 * H(i, 3))); } m.html('lumps', `<path class="hl" d='${lu}' style="fill:${h.fill};stroke:${h.edge}"/>`);
  let ch = ''; for (let i = 0; i < 8; i++) { const v = (t * 0.8 + i / 8) % 1, z = mix(10.3, BATH + 0.6, v * v); ch += m.disc(F(EAF[0] - 1.95 + 0.25 * (H(i, 4) - 0.5) + 0.35 * v), F(z), 0.12); } m.html('drop', `<path class="hl" d='${ch}' style="fill:${h.fill};stroke:${h.edge}"/>`);
  // arcs
  const c = m.heat(1650), f = Math.floor(t * 9); let ar = ''; for (const [i, [dx, dy]] of [[-0.541, -0.312], [0, 0.625], [0.541, -0.312]].map((e, i) => [i, e])) { const x = EAF[0] + dx, y = EAF[1] + dy, n = (e) => (H(f * 3 + i, e) - 0.5) * 0.16, p = (d, z) => S([x + d, y, z]); ar += `<path class="hl" d="${g.path([p(-0.1, TIP), p(0.1, TIP), p(0.2 + n(1), 6.94), p(0.34 + n(2), BATH), p(-0.34 + n(3), BATH), p(-0.2 + n(4), 6.94)], true)}" style="fill:${c.core};stroke:${c.edge}"/><path class="hl" d="${g.path([p(0, TIP), p(n(5), 6.98), p(n(7), BATH)])}" style="fill:none;stroke:#fff;stroke-width:2px"/>`; } m.html('arcs', ar);
}
