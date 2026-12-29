// Winch groomer cut open on a block of piste. What stands still is built here, what moves is in groomer.live.js. Outer dimensions after the data sheet of the PistenBully 600 Polar W (see NOTES_groomer.md).
import { bench } from '../bench.mjs';
import { Z0, X0, X1, Y0, YC, TW, WHEELS, SPR, IDL, WR, WZ, WY, DRUM, HEAD, ANCHOR, BOARD, belts, soil } from './groomer.live.js';

const range = (n, f) => Array.from({ length: n }, (_, i) => f(i));
export const TITLE = 'A snow groomer at work, cut open';
export const LABEL = 'A winch groomer drives over a block of piste that is cut open along the front. In front of it lie bumps of loose snow, the blade pushes a rolling heap, the wide tracks run over road wheels and press the snow, a turning shaft with teeth mills it at the back, and a comb leaves fine grooves. The side of the body is open: engine, hydraulic pumps and the winch drum show. A rope runs over the cab to an anchor. A board shows the forces along the slope and the depth of snow.';
export const HINT = 'Move a slider, or point at a part';
export const KEYS = 'Snow groomer, cut open. Arrow keys name the parts one after the other, Escape ends it.';
export const CAPTION = 'Drawn level, with the slope told by the board. Outside dimensions follow the data sheet of a PistenBully 600 Polar W, 8.9 metres long and 13.5 tonnes; the inside is simplified. Everything nearer than the cut is taken away, so blade, tiller and the near track are really wider. The slope pull is weight times the sine of the angle. What the snow can hold is our own assumption for well pressed snow, not a measurement: 2 kilonewtons per square metre of track plus 0.4 of the weight on the slope, so soft snow holds less and firm snow more. Hectares count a tiller 5.5 metres wide with half a metre of overlap, without turns. The picture runs at half speed, the tiller far slower still. The anchor really stands up to 1,000 metres away.';
export const USES = [];
const PX0 = -3.0, PX1 = 12.6, PY0 = -3.5, PY1 = 2.85;
export const VIEW = { width: 820, pad: 10, maxHeight: 760, points: [[PX0, PY0, -1], [PX0, PY1, -1], [PX1, PY0, -1], [PX1, PY1, -1], [5, 0, 4.7], [BOARD.x0, BOARD.y, BOARD.z1 + Z0]], phone: [-2.5, -3.0, 8.35, 6.9] };
export const DEFS = '';
export const CSS = `
${range(9, (i) => { const c = ['#cbd2df', '#d5dbe6', '#dee3ec', '#e6eaf1', '#edf0f5', '#f4f6f9', '#f9fafc', '#fdfdfe', '#ffffff'][i]; return `.stl-one .gr-sn${i}{fill:${c};stroke:${c};stroke-width:.5}`; }).join('')}
.stl-one .gr-end{fill:#edf0f5}.stl-one .gr-under{fill:#e4e8ef}.stl-one .gr-cord{fill:#dfe4ec}.stl-one .gr-lump{fill:#fff;stroke:#7f8aa0}
.stl-one .gr-rub0{fill:#6f7b92}.stl-one .gr-rub1{fill:#7b879d}.stl-one .gr-rub2{fill:#8792a7}.stl-one .gr-rub3{fill:#929db0}
.stl-one .gr-tooth{fill:#c3cad6}.stl-one .gr-soil{fill:#dde2ea}.stl-one .gr-stone{fill:#f5f7fa;stroke:#7f8aa0}.stl-one .gr-snow{fill:#fff}.stl-one .gr-mill{fill:#e6ebf4}
.stl-one .gr-grain{stroke-width:1px;stroke:#7f8aa0}.stl-one .gr-coarse{stroke-width:1.7px;stroke:#8d98ad}
.stl-one .gr-glass{fill:#dfe6f1;fill-opacity:.38;stroke:none}.stl-one .gr-man{fill:#8b96aa}
.stl-one .gr-rope{fill:none;stroke:#1c2b48;stroke-width:1.1px}.stl-one .gr-rope[data-tight="1"]{stroke-width:1.7px}.stl-one .gr-ropemark{fill:none;stroke:#fff;stroke-width:1px}
.stl-one .gr-oil{fill:none;stroke:#fff;stroke-width:1.1px;stroke-dasharray:3 5;stroke-linecap:butt}.stl-one .gr-hose{fill:none;stroke:#5b6880;stroke-width:2.6px;stroke-linejoin:round;stroke-linecap:round}
.stl-one .gr-plumb{fill:none;stroke:#04204b;stroke-width:1px;stroke-dasharray:3 2.5}
.stl-one .gr-wedge{fill:#eef1f6}.stl-one .gr-ask{fill:#04204b}.stl-one .gr-hold{fill:#8792a7}.stl-one .gr-win{fill:#fff;stroke:#04204b;stroke-width:1px}
.stl-one text.gr-n{font-family:var(--anatomy-mono);font-weight:600;fill:#04204b}.stl-one text.gr-u{font-family:var(--anatomy-mono);font-weight:500;fill:#4a5670}
.stl-one .gr-soft{pointer-events:none}.stl-one .gr-phone{display:none}
@media (max-width:620px){.stl-one .gr-phone{display:inline}.stl-one .gr-desk{display:none}.stl-one[data-machine=groomer] .s1-say{min-height:7.8em}}
`;

export function build(b) {
  const { s, R, P } = b, c = bench(P, [0, 0, Z0 * s], s, { R, id: 'groomer' }), { g } = c;
  const raw = (name, tier, svg, n) => c.emit(name, [4, 0, 0], svg, [], { bias: tier * 1000, n });
  const slot = (key, cls = 'iso-line', tone = 'mid') => `<path data-k="${key}" class="${cls}"${cls.startsWith('iso-line') ? ` data-tone="${tone}"` : ''}></path>`, tag = (n, svg) => `<g data-n="${n}">${svg}</g>`;
  const face = (pts, n) => { const t = g.tone(n); return `<path ${t === 4 ? 'class="iso-top"' : `class="iso-shade" data-shade="${t}"`} d="${c.poly(pts, true)}"/>`; }, ln = (pts, t = 'mid', z = false) => c.line(c.poly(pts, z), t);
  const lit = { poly: null };
  b.base({ x0: PX0, y0: PY0, x1: PX1, y1: PY1, t: 0.24, foot: 0.2, label: '13.5 t', labelX: 8.3, ruler: { from: 0, to: 6, big: 2 } });

  // --- board at the back
  { const B = BOARD; let o = ''; for (const x of [B.x0 + 0.5, B.x1 - 0.62]) o += face([[x, B.y, -Z0], [x + 0.12, B.y, -Z0], [x + 0.12, B.y, B.z0], [x, B.y, B.z0]], [0, 1, 0]) + face([[x + 0.12, B.y, -Z0], [x + 0.12, B.y - 0.12, -Z0], [x + 0.12, B.y - 0.12, B.z0], [x + 0.12, B.y, B.z0]], [1, 0, 0]) + ln([[x, B.y, -Z0], [x, B.y, B.z0]], 'mid') + ln([[x + 0.12, B.y, -Z0], [x + 0.12, B.y, B.z0]], 'mid') + ln([[x + 0.12, B.y - 0.12, -Z0], [x + 0.12, B.y - 0.12, B.z0]], 'mid');
    const q = [[B.x0, B.y, B.z0], [B.x1, B.y, B.z0], [B.x1, B.y, B.z1], [B.x0, B.y, B.z1]], i = 0.09, side = [[B.x1, B.y, B.z0], [B.x1, B.y - 0.14, B.z0], [B.x1, B.y - 0.14, B.z1], [B.x1, B.y, B.z1]], topp = [[B.x0, B.y, B.z1], [B.x1, B.y, B.z1], [B.x1, B.y - 0.14, B.z1], [B.x0, B.y - 0.14, B.z1]];
    o += `<path class="iso-top" d="${c.poly(q, true)}"/>` + face(side, [1, 0, 0]) + face(topp, [0, 0, 1]) + ln(side, 'hi', true) + ln(topp, 'hi', true) + ln(q, 'hi', true) + ln([[B.x0 + i, B.y, B.z0 + i], [B.x1 - i, B.y, B.z0 + i], [B.x1 - i, B.y, B.z1 - i], [B.x0 + i, B.y, B.z1 - i]], 'faint', true) + c.slot('board'); raw('board', 0.6, `<g class="gr-desk">${o}</g>`, 'board'); const [ax, ay] = c.S([B.x0, B.y, B.z1]), [zx, zy] = b.S([0, 0, 0]), M = s * g.k, z = 1.2; // a phone does not reach the board, so it gets a second one in the empty corner
    raw('board2', 15, `<g class="gr-phone" transform="translate(${(zx - 2.2 * M - ax * z).toFixed(1)} ${(zy + 1.95 * M - ay * z).toFixed(1)}) scale(${z})">${o.slice(o.indexOf('<path class="iso-top"'))}</g>`, 'board'); }

  // --- snow on top, far track, tiller, near track
  raw('ground', 1, tag('cord', c.slot('back') + slot('cord1', 'gr-cord') + slot('cord2', 'iso-line', 'lo') + slot('crumb', 'iso-line gr-grain', 'mid')), '');
  const bm = { ...b, g, s, w: c.w, S: (p) => b.S(p) }; // belts() works with the live kit: heights are counted from the snow there
  raw('fartrack', 2, belts(bm, TW[0], -2.105, false) + belts(bm, TW[0], -2.105, true) + c.slot('trfar'), 'track');
  raw('comb', 3, c.slot('comb'), 'comb'); raw('tiller', 3.1, tag('tiller', '') + c.slot('tiller'), 'cover'); raw('carrier', 3.2, c.slot('carrier'), 'cover');
  chassis(c, raw, face, ln);
  // wheels with tyres; the near face lies at WY
  const wheel = (x, z, r, tyre = 0.07) => { let o = ''; const solid = (rr, y0, y1, t = 'mid') => g.turn({ o: c.w([x, y0, z]), a: [0, 1, 0], u: [1, 0, 0], v: [0, 0, -1] }, [[0, rr * s], [(y1 - y0) * s, rr * s]], 0, Math.PI * 2, 28, { tone: t }), disc = (rr, y, cls) => `<path class="${cls}" d="${c.poly(range(36, (i) => [x + rr * Math.cos((i * Math.PI) / 18), y, z + rr * Math.sin((i * Math.PI) / 18)]), true)}"/>`; o += solid(r, WY - 0.24, WY) + disc(r, WY, 'ln gr-rub2') + disc(r - tyre, WY, 'ln cut'); return o; };
  const hub = (x, z, r) => { const d = (rr, y) => c.poly(range(24, (i) => [x + rr * Math.cos((i * Math.PI) / 12), y, z + rr * Math.sin((i * Math.PI) / 12)]), true); return g.turn({ o: c.w([x, WY, z]), a: [0, 1, 0], u: [1, 0, 0], v: [0, 0, -1] }, [[0, r * s], [0.05 * s, r * s]], 0, Math.PI * 2, 18) + `<path class="ln cut2" d="${d(r, WY + 0.05)}"/><path class="ln cut" d="${d(r * 0.5, WY + 0.05)}"/>`; };
  raw('neartrack', 5, tag('track', belts(bm, TW[1], 0.457, false) + c.slot('trlow')) + tag('wheel', WHEELS.map((x) => wheel(x, WZ, WR)).join('') + wheel(...IDL, 0.05) + slot('spokes', 'ln void', 'mid') + WHEELS.map((x) => hub(x, WZ, 0.075)).join('') + hub(IDL[0], IDL[1], 0.085))
    + tag('sprocket', wheel(SPR[0], SPR[1], 0.27, 0.02) + slot('teeth', 'ln metal') + hub(SPR[0], SPR[1], 0.2) + slot('bolts', 'ln void')) + tag('track', belts(bm, TW[1], 0.457, true) + c.slot('trup')), '');

  body(c, raw, face, ln, slot, tag);

  // --- blade with its frame, front snow, cut faces
  raw('push', 7.9, c.slot('push'), 'push'); raw('blade', 8, c.slot('blade'), 'blade');
  raw('front', 9, tag('loose', c.slot('front') + slot('rim', 'iso-line', 'hi')) + tag('pile', c.slot('lumps')), '');
  const vert = (x, y) => ln([[x, y, -Z0], [x, y, soil(x) ]], 'hi');
  raw('face', 10, tag('soil', slot('fsoil', 'ln gr-soil') + slot('fhat', 'iso-line', 'mid') + slot('fstone', 'ln gr-stone') + slot('esoil', 'ln gr-soil') + slot('ehat', 'iso-line', 'mid')) + tag('base', slot('fsnow', 'gr-snow') + slot('esnow', 'ln gr-end') + slot('flay', 'iso-line', 'lo') + slot('elay', 'iso-line', 'lo'))
    + tag('milled', slot('fmill', 'gr-mill') + slot('fmline', 'iso-line', 'mid')) + `<g class="gr-soft">${slot('fdots', 'iso-line gr-grain')}${slot('fbig', 'iso-line gr-coarse')}</g>` + tag('base', slot('fedge', 'iso-line', 'hi') + ln([[X0, YC, -Z0], [X0, YC, 0]], 'hi') + ln([[X1, YC, -Z0], [X1, YC, 0.05]], 'hi')) + tag('gps', slot('plumb', 'gr-plumb') + slot('plumb2', 'iso-line', 'hi')), '');
  raw('cuts', 11, tag('track', c.slot('cutT')) + tag('blade', c.slot('cutB')) + tag('comb', c.slot('cutF')), '');

  // --- rope, anchor on its own block
  raw('rope', 12.5, `${slot('rope', 'gr-rope')}${slot('ropemark', 'gr-ropemark')}${slot('zig', 'iso-line', 'hi')}`, 'rope');
  { const x0 = 11.2, x1 = 12.35, y0 = -0.75, y1 = 0.75, h = -0.55, box = (z0, z1, cls) => `<path class="ln ${cls}" d="${c.poly([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], true)}"/><path class="ln ${cls}" d="${c.poly([[x1, y1, z0], [x1, y0, z0], [x1, y0, z1], [x1, y1, z1]], true)}"/>`; let hat = ''; const lim = Z0 + h; for (let x = x0 - lim; x < x1; x += 0.17) { const t0 = Math.max(0, x0 - x), t1 = Math.min(lim, x1 - x); if (t1 > t0) hat += c.poly([[x + t0, y1, -Z0 + t0], [x + t1, y1, -Z0 + t1]]); } for (let y = y0 - lim; y < y1; y += 0.24) { const t0 = Math.max(0, y0 - y), t1 = Math.min(lim, y1 - y); if (t1 > t0) hat += c.poly([[x1, y + t0, -Z0 + t0], [x1, y + t1, -Z0 + t1]]); }
    const A = ANCHOR; let post = ''; // steel post through the snow into the ground, with an eye
    post += face([[A[0] - 0.09, 0.1, 0], [A[0] + 0.09, 0.1, 0], [A[0] + 0.09, 0.1, A[1] + 0.12], [A[0] - 0.09, 0.1, A[1] + 0.12]], [0, 1, 0]) + face([[A[0] + 0.09, 0.1, 0], [A[0] + 0.09, -0.1, 0], [A[0] + 0.09, -0.1, A[1] + 0.12], [A[0] + 0.09, 0.1, A[1] + 0.12]], [1, 0, 0]) + face([[A[0] - 0.09, 0.1, A[1] + 0.12], [A[0] + 0.09, 0.1, A[1] + 0.12], [A[0] + 0.09, -0.1, A[1] + 0.12], [A[0] - 0.09, -0.1, A[1] + 0.12]], [0, 0, 1]);
    post += ln([[A[0] - 0.09, 0.1, 0], [A[0] - 0.09, 0.1, A[1] + 0.12], [A[0] - 0.09, -0.1, A[1] + 0.12], [A[0] + 0.09, -0.1, A[1] + 0.12], [A[0] + 0.09, -0.1, 0]], 'hi') + ln([[A[0] - 0.09, 0.1, A[1] + 0.12], [A[0] + 0.09, 0.1, A[1] + 0.12], [A[0] + 0.09, -0.1, A[1] + 0.12]], 'mid') + ln([[A[0] + 0.09, 0.1, 0], [A[0] + 0.09, 0.1, A[1] + 0.12]], 'mid');
    raw('anchor', 12, `<path class="ln gr-snow" d="${c.poly([[x0, y0, 0], [x1, y0, 0], [x1, y1, 0], [x0, y1, 0]], true)}"/>` + box(-Z0, h, 'gr-soil') + c.line(hat, 'mid') + box(h, 0, 'gr-snow') + c.line(c.poly([[x0, y1, h * 0.5], [x1, y1, h * 0.5], [x1, y0, h * 0.5]]), 'lo') + post + `<path class="ln void" d="${c.poly(range(16, (i) => [A[0] - 0.13 + 0.09 * Math.cos((i * Math.PI) / 8), 0.02, A[1] + 0.09 * Math.sin((i * Math.PI) / 8)]), true)}"/>`, 'anchor'); }
  const w = b.w([-2.45, 2.3, 0]); raw('person', 14, personSvg(b, -2.45, 2.3), 'person');
  return {};
}
import { person } from '../../house.mjs';
const personSvg = (b, x, y) => { const p = b.w([x, y, 0]); return person(b.k, b.P, p[0], p[1], p[2], b.s); };

function chassis(c, raw, face, ln) { // the tub between the tracks: only its front and rear ends show
  const b0 = (x0, x1, y, z0, z1) => face([[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]], [0, 1, 0]) + face([[x1, y, z0], [x1, -y, z0], [x1, -y, z1], [x1, y, z1]], [1, 0, 0]) + face([[x0, y, z1], [x1, y, z1], [x1, -y, z1], [x0, -y, z1]], [0, 0, 1]) + ln([[x1, y, z0], [x1, -y, z0], [x1, -y, z1], [x1, y, z1]], 'hi', true) + ln([[x0, y, z0], [x0, y, z1], [x1, y, z1]], 'mid');
  raw('tub', 4, b0(2.2, 6.42, 0.44, 0.34, 1.02) + c.line(c.poly([[6.42, 0.34, 0.42], [6.42, -0.34, 0.42], [6.42, -0.34, 0.62], [6.42, 0.34, 0.62]], true), 'mid') + c.dots([[6.42, 0.36, 0.94], [6.42, -0.36, 0.94], [6.42, 0.36, 0.72], [6.42, -0.36, 0.72]], 0.6), 'push');
}

function body(c, raw, face, ln, slot, tag) {
  const { g, s, G, P } = c, T = { bias: 6000 }, on = (n, o = {}) => ({ ...T, n, ...o });
  const quad = (pts, cls, t = 'mid') => `<path class="${cls}" d="${c.poly(pts, true)}"/>` + ln(pts, t, true);
  // deck plate
  c.box('deck', 2.12, -1.25, 1.02, 6.62, 1.25, 1.12, { ...T, bias: 5600, r: 0, tone: 'hi', n: 'cab', extra: c.dots(range(11, (i) => [2.3 + i * 0.42, 1.25, 1.07]), 0.5) });
  // engine bay: rear wall with cooler and fan, far wall, edge of the hood that was cut away
  raw('bay', 5.7, `<path class="iso-shade" data-shade="0" d="${c.poly([[2.2, -1.12, 1.12], [4.72, -1.12, 1.12], [4.72, -1.12, 1.84], [2.2, -1.12, 1.62]], true)}"/>` + c.line(range(9, (i) => c.poly([[2.5 + i * 0.24, -1.12, 1.2], [2.5 + i * 0.24, -1.12, 1.62 + i * 0.02]])).join(''), 'lo') + ln([[2.2, -1.12, 1.12], [2.2, -1.12, 1.62], [4.72, -1.12, 1.84]], 'hi') + ln([[2.2, -1.12, 1.66], [4.72, -1.12, 1.88]], 'hi'), 'fan');
  c.box('cooler', 2.2, -0.95, 1.12, 2.36, 0.95, 1.6, on('fan', { r: 0, tone: 'hi', extra: c.line(range(17, (i) => c.poly([[2.36, -0.85 + i * 0.106, 1.16], [2.36, -0.85 + i * 0.106, 1.56]])).join(''), 'lo') + `<path class="ln cut" d="${c.poly(range(28, (i) => [2.365, 0.05 + 0.25 * Math.cos((i * Math.PI) / 14), 1.32 + 0.25 * Math.sin((i * Math.PI) / 14)]).map((p) => [p[0], p[1], Math.min(1.58, Math.max(1.14, p[2]))]), true)}"/>` + slot('fan', 'ln gr-rub3') }));
  // six cylinders in line, valve cover, manifold, oil filter, turbocharger
  c.group('engine', [3.1, 0, 1.4], () => {
    c.box('block', 2.6, -0.3, 1.12, 3.78, 0.34, 1.44, { r: 0, tone: 'hi', extra: c.line(range(5, (i) => c.poly([[2.6 + (i + 1) * 0.197, 0.34, 1.14], [2.6 + (i + 1) * 0.197, 0.34, 1.42]])).join(''), 'lo') + c.dots(range(6, (i) => [2.7 + i * 0.197, 0.34, 1.39]), 0.6) });
    c.box('head', 2.62, -0.26, 1.44, 3.76, 0.24, 1.58, { r: 0, tone: 'mid', extra: c.line(range(5, (i) => c.poly([[2.62 + (i + 1) * 0.19, 0.24, 1.44], [2.62 + (i + 1) * 0.19, 0.24, 1.58], [2.62 + (i + 1) * 0.19, -0.26, 1.58]])).join(''), 'lo') });
    c.box('valve', 2.68, -0.18, 1.58, 3.7, 0.14, 1.69, { r: 0.05, tone: 'hi', bevel: 0.03, extra: c.dots(range(6, (i) => [2.78 + i * 0.165, -0.02, 1.69]), 0.7, 'hi') });
    c.rod('manifold', [2.68, 0.36, 1.5], [3.7, 0.36, 1.5], 0.055, { tone: 'mid', seams: range(5, (i) => [0.17 * (i + 1), 0.055]) });
    for (const x of [2.78, 2.97, 3.16, 3.35, 3.54]) c.rod('runner', [x, 0.24, 1.5], [x, 0.34, 1.5], 0.035, {});
    c.cyl('filter', 2.86, 0.46, 1.14, 1.36, 0.075, { tone: 'mid' }); c.cyl('filter', 3.06, 0.46, 1.14, 1.36, 0.075, { tone: 'mid' });
    c.rod('turbo', [3.42, 0.47, 1.36], [3.6, 0.47, 1.36], 0.13, { tone: 'hi', seams: [[0.05, 0.13], [0.12, 0.13]] }); c.rod('turbo', [3.6, 0.47, 1.36], [3.72, 0.47, 1.36], 0.08, { tone: 'mid' });
  }, on('engine', { owner: 'groomer.engine' }));
  // pump drive: flywheel housing, then four axial piston pumps
  c.group('pumps', [4.05, 0, 1.4], () => { c.box('gear', 3.82, -0.5, 1.12, 4.0, 0.62, 1.66, { r: 0, tone: 'hi', extra: c.dots([[4.0, -0.42, 1.2], [4.0, 0.54, 1.2], [4.0, 0.54, 1.58], [4.0, -0.42, 1.58]], 0.6) }); for (const [y, z] of [[-0.28, 1.27], [0.4, 1.27], [-0.28, 1.52], [0.4, 1.52]]) { c.rod('pump', [4.0, y, z], [4.28, y, z], 0.115, { tone: 'hi', seams: [[0.05, 0.115], [0.23, 0.115]] }); c.rod('pumpcap', [4.28, y, z], [4.37, y, z], 0.07, {}); } }, on('pump', { owner: 'groomer.pumps' }));
  // exhaust: thick cleaner lying on the deck, pipe up beside the cab
  c.group('exhaust', [4.89, 0.9, 1.8], () => { c.cyl('foot', 4.88, 0.98, 1.12, 1.2, 0.09, { tone: 'mid' }); c.cyl('pipe', 4.88, 0.98, 1.2, 2.95, 0.055, { tone: 'hi', seams: [[0.5, 0.055], [1.2, 0.055]] }); }, on('exhaust', { owner: 'groomer.exhaust', bias: 6700 }));
  // oil lines: from the pumps along the edge of the deck down to the sprocket, and to the tiller
  const hose = (pts) => `<path class="gr-hose" d="${c.poly(pts)}"/><path class="gr-oil" data-k="oil" d="${c.poly(pts)}"></path>`;
  raw('hoses', 6.4, hose([[4.33, 0.46, 1.27], [4.45, 0.62, 1.2], [4.45, 0.86, 1.14], [2.62, 0.86, 1.14], [2.46, 0.98, 1.14], [2.42, 1.2, 0.98]]) + hose([[4.33, 0.46, 1.52], [4.56, 0.74, 1.3], [4.56, 1.0, 1.14], [2.7, 1.0, 1.14], [2.2, 1.06, 1.14], [2.06, 0.7, 0.98], [1.5, 0.3, 0.8]]), 'hose');

  // winch on four posts above the engine
  c.group('winchframe', [3.7, 0, 1.95], () => { for (const x of [3.08, 4.42]) for (const y of [-0.78, 0.7]) c.box('post', x - 0.04, y, 1.12, x + 0.04, y + 0.08, 2.06, { r: 0, tone: 'mid' }); for (const y of [-0.82, 0.68]) c.box('rail', 2.98, y, 2.06, 4.52, y + 0.14, 2.16, { r: 0, tone: 'hi', extra: c.dots([[3.05, y + 0.14, 2.11], [3.75, y + 0.14, 2.11], [4.45, y + 0.14, 2.11]], 0.55) }); for (const x of [2.98, 4.36]) c.box('tie', x, -0.68, 2.06, x + 0.16, 0.68, 2.16, { r: 0, tone: 'hi' }); }, on('drum', { owner: 'groomer.winchframe', bias: 6500 }));
  const [dx, dz] = DRUM, ring = (r, y) => c.poly(range(40, (i) => [dx + r * Math.cos((i * Math.PI) / 20), y, dz + r * Math.sin((i * Math.PI) / 20)]), true), turn = (r, y0, y1, t = 'mid', n = 34) => g.turn({ o: c.w([dx, y0, dz]), a: [0, 1, 0], u: [1, 0, 0], v: [0, 0, -1] }, [[0, r * s], [(y1 - y0) * s, r * s]], 0, Math.PI * 2, n, { tone: t });
  const wraps = c.line(range(19, (i) => { const y = -0.36 + i * 0.04; return G.arcOf({ o: c.w([dx, y, dz]), a: [0, 1, 0], u: [1, 0, 0], v: [0, 0, -1] }, 0, 0.36 * s, P); }).join(''), 'mid');
  const cheek = (y) => `<path class="ln cut2" d="${c.poly([[dx - 0.4, y, 2.16], [dx + 0.4, y, 2.16], [dx + 0.16, y, dz + 0.12], [dx - 0.16, y, dz + 0.12]], true)}"/>`;
  const bearing = `<path class="ln cut2" fill-rule="evenodd" d="${c.poly([[dx - 0.3, 0.68, 2.16], [dx + 0.3, 0.68, 2.16], [dx + 0.17, 0.68, dz + 0.1], [dx + 0.08, 0.68, dz + 0.18], [dx - 0.08, 0.68, dz + 0.18], [dx - 0.17, 0.68, dz + 0.1]], true)}${ring(0.09, 0.68)}"/>`;
  raw('drum', 6.6, cheek(-0.68) + turn(0.47, -0.44, -0.38, 'hi') + `<path class="ln cut2" d="${ring(0.47, -0.38)}"/>` + turn(0.36, -0.38, 0.4, 'hi') + wraps + turn(0.47, 0.4, 0.46, 'hi') + `<path class="ln cut" d="${ring(0.47, 0.46)}"/><path class="iso-line" data-tone="lo" d="${ring(0.42, 0.46)}"/>` + slot('drumspin', 'iso-line', 'mid') + turn(0.13, 0.46, 0.62, 'mid', 18) + `<path class="ln cut2" d="${ring(0.13, 0.62)}"/><path class="iso-line" data-tone="mid" d="${ring(0.06, 0.62)}"/>` + bearing, 'drum');

  { const Yp = 0.13, l = [[4.32, 1.12], [4.62, 1.12], [4.62, 2.8], [4.32, 2.96]], v = (y) => l.map(([x, z]) => [x, y, z]); raw('post', 6.65, `<path class="iso-shade" data-shade="2" d="${c.poly(v(Yp), true)}"/>` + face([[4.62, Yp, 1.12], [4.62, -Yp, 1.12], [4.62, -Yp, 2.8], [4.62, Yp, 2.8]], [1, 0, 0]) + ln(v(Yp), 'hi', true) + ln([[4.62, -Yp, 1.12], [4.62, -Yp, 2.8]], 'hi') + c.dots([[4.4, Yp, 2.1], [4.54, Yp, 2.1]], 0.8, 'hi'), 'arm'); }
  cab(c, raw, face, ln, tag);

  // arm: turning post behind the cab, box beam over it, sheave at the head
  const Y = 0.13, up = [[4.32, 2.95], [4.75, 3.27], [5.7, 3.3], [6.7, 3.1], [7.55, 2.78]], lo = [[4.62, 2.78], [4.88, 3.0], [5.68, 3.02], [6.62, 2.86], [7.5, 2.6]]; let o = '';
  for (let i = 1; i < up.length; i++) { const u0 = up[i - 1], u1 = up[i], l0 = lo[i - 1], l1 = lo[i]; const nn = [u0[1] - u1[1], 0, u1[0] - u0[0]]; if (g.dot(nn, g.V) > 0) o += face([[u0[0], Y, u0[1]], [u1[0], Y, u1[1]], [u1[0], -Y, u1[1]], [u0[0], -Y, u0[1]]], nn); }
  const v = (l, y) => l.map(([x, z]) => [x, y, z]); o += `<path class="iso-shade" data-shade="2" d="${c.poly([...v(up, Y), ...v([...lo].reverse(), Y)], true)}"/>` + c.line(up.map((p, i) => c.poly([[p[0], Y, p[1]], [p[0], -Y, p[1]]])).join(''), 'faint') + ln(v(up, -Y), 'hi') + ln([[4.32, Y, 2.95], [4.32, -Y, 2.95]], 'hi') + ln([...v(up, Y), ...v([...lo].reverse(), Y)], 'hi', true) + ln([[7.55, Y, 2.78], [7.55, -Y, 2.78], [7.5, -Y, 2.6], [7.5, Y, 2.6]], 'hi', true) + c.dots([[4.6, Y, 3.0], [5.68, Y, 3.16], [6.66, Y, 2.98]], 0.8, 'hi');
  const sh = (r, y) => c.poly(range(26, (i) => [HEAD[0] + r * Math.cos((i * Math.PI) / 13), y, HEAD[1] + r * Math.sin((i * Math.PI) / 13)]), true); o += ln([[7.1, 0, 3.02], [HEAD[0] + 0.06, 0, HEAD[1] + 0.13]], 'hi') + g.turn({ o: c.w([HEAD[0], -0.05, HEAD[1]]), a: [0, 1, 0], u: [1, 0, 0], v: [0, 0, -1] }, [[0, 0.15 * s], [0.1 * s, 0.15 * s]], 0, Math.PI * 2, 20, { tone: 'hi' }) + `<path class="ln cut2" d="${sh(0.15, 0.05)}"/><path class="ln cut" d="${sh(0.05, 0.05)}"/>` + `<path class="ln cut" d="${c.poly([[7.45, 0.12, 2.72], [7.45, 0.12, 2.58], [7.68, 0.12, 2.44], [7.78, 0.12, 2.52]], true)}"/>`;
  raw('armhose', 8.5, '', 'arm'); raw('arm', 12.3, o, 'arm');
}

// cab: open near side, driver in the middle, glass in front
function cab(c, raw, face, ln, tag) {
  const { g } = c, y = 0.86, z0 = 1.12, B = [4.98, z0], R = [4.98, 2.72], N = [6.5, 1.72], TF = [6.2, 2.74], FF = [6.42, z0], q = (l, cls, t = 'mid') => `<path class="${cls}" d="${c.poly(l, true)}"/>` + (t ? ln(l, t, true) : ''); let o = '';
  // inside of far wall, rear wall, floor
  o += q([[B[0], -y, B[1]], [FF[0], -y, FF[1]], [N[0], -y, N[1]], [TF[0], -y, TF[1]], [R[0], -y, R[1]]], 'ln cut2', 'hi') + q([[5.15, -y, 1.75], [6.36, -y, 1.75], [6.12, -y, 2.58], [5.15, -y, 2.58]], 'ln gr-glass', 'mid') + `<path class="iso-shade" data-shade="2" d="${c.poly([[B[0], -y, z0], [B[0], y, z0], [R[0], y, R[1]], [R[0], -y, R[1]]], true)}"/>` + ln([[B[0], -y, z0], [B[0], y, z0], [R[0], y, R[1]], [R[0], -y, R[1]]], 'hi', true) + q([[4.985, -0.65, 1.85], [4.985, 0.65, 1.85], [4.985, 0.65, 2.55], [4.985, -0.65, 2.55]], 'ln gr-glass', 'mid') + q([[B[0], -y, z0], [FF[0], -y, z0], [FF[0], y, z0], [B[0], y, z0]], 'ln cut', 'mid');
  // seat, driver, console
  const box = (x0, y0, a, x1, y1, d, t = 'mid', cls) => (cls ? `<path class="${cls}" d="${c.poly([[x0, y1, a], [x1, y1, a], [x1, y1, d], [x0, y1, d]], true)}${c.poly([[x1, y1, a], [x1, y0, a], [x1, y0, d], [x1, y1, d]], true)}${c.poly([[x0, y1, d], [x1, y1, d], [x1, y0, d], [x0, y0, d]], true)}"/>` : face([[x0, y1, a], [x1, y1, a], [x1, y1, d], [x0, y1, d]], [0, 1, 0]) + face([[x1, y1, a], [x1, y0, a], [x1, y0, d], [x1, y1, d]], [1, 0, 0]) + face([[x0, y1, d], [x1, y1, d], [x1, y0, d], [x0, y0, d]], [0, 0, 1])) + ln([[x0, y1, a], [x1, y1, a], [x1, y0, a], [x1, y0, d], [x0, y0, d], [x0, y1, d]], t, true) + ln([[x0, y1, d], [x1, y1, d], [x1, y1, a]], t) + ln([[x1, y1, d], [x1, y0, d]], t);
  o += box(5.3, -0.2, z0, 5.7, 0.2, 1.36) + box(5.22, -0.26, 1.36, 5.78, 0.26, 1.48, 'hi') + box(5.14, -0.24, 1.48, 5.26, 0.24, 2.12, 'hi');
  const S = (p) => c.S(p), blob = (p, rx, ry, cls = 'ln gr-man') => { const [x, z] = S(p); return `<path class="${cls}" d="${c.g.path(range(18, (i) => [x + rx * c.s * g.k * Math.cos((i * Math.PI) / 9), z + ry * c.s * g.k * Math.sin((i * Math.PI) / 9)]), true)}"/>`; };
  let d = ''; const limb = (l, w) => { const pts = l.map(S), W = w * c.s * g.k; return `<path d="${c.g.path(pts)}" style="fill:none;stroke:#33415e;stroke-width:${(W + 1.1).toFixed(1)}px;stroke-linecap:round;stroke-linejoin:round"/><path d="${c.g.path(pts)}" style="fill:none;stroke:#a5afc0;stroke-width:${W.toFixed(1)}px;stroke-linecap:round;stroke-linejoin:round"/>`; };
  d += limb([[5.42, -0.12, 1.56], [5.85, -0.13, 1.56], [5.98, -0.13, 1.22]], 0.15) + limb([[5.42, -0.18, 1.98], [5.58, -0.27, 1.76], [5.9, -0.14, 1.82]], 0.1) + limb([[5.4, 0, 1.62], [5.38, 0, 1.94]], 0.34) + limb([[5.42, 0.12, 1.56], [5.85, 0.13, 1.56], [5.98, 0.13, 1.22]], 0.15) + blob([5.42, 0, 2.25], 0.115, 0.135) + limb([[5.42, 0.2, 1.98], [5.5, 0.31, 1.74], [5.76, 0.33, 1.72]], 0.1);
  o += tag('driver', d) + box(5.4, 0.3, 1.5, 5.8, 0.42, 1.62, 'mid') + ln([[5.76, 0.34, 1.62], [5.78, 0.34, 1.78]], 'hi'); // armrest with joystick
  const wheel = range(18, (i) => { const a = (i * Math.PI) / 9; return [5.98 - 0.07 * Math.sin(a), 0.16 * Math.cos(a), 1.82 + 0.13 * Math.sin(a)]; }); o += ln([[6.25, 0, 1.4], [5.98, 0, 1.82]], 'hi') + ln(wheel, 'hi', true) + q([[6.12, 0.34, 1.72], [6.2, 0.62, 1.72], [6.16, 0.62, 1.98], [6.08, 0.34, 1.98]], 'ln metal', 'hi') + ln([[6.18, 0.5, 1.12], [6.16, 0.5, 1.72]], 'mid');
  // front: panel, glass, wiper, lamps, near pillars, sill of the open door
  o += `<path class="iso-shade" data-shade="1" d="${c.poly([[FF[0], y, FF[1]], [FF[0], -y, FF[1]], [N[0], -y, N[1]], [N[0], y, N[1]]], true)}"/>` + ln([[FF[0], y, FF[1]], [FF[0], -y, FF[1]], [N[0], -y, N[1]], [N[0], y, N[1]]], 'hi', true) + range(2, (i) => { const e = i ? -1 : 1; return q([[6.46, e * 0.78, 1.36], [6.46, e * 0.46, 1.36], [6.48, e * 0.46, 1.56], [6.48, e * 0.78, 1.56]], 'ln cut', 'hi') + ln([[6.47, e * 0.62, 1.36], [6.48, e * 0.62, 1.56]], 'mid'); }).join('') + c.line(range(4, (i) => c.poly([[6.45, 0.3, 1.3 + i * 0.07], [6.45, -0.3, 1.3 + i * 0.07]])).join(''), 'mid');
  o += q([[N[0], y, N[1]], [N[0], -y, N[1]], [TF[0], -y, TF[1]], [TF[0], y, TF[1]]], 'gr-glass', 'hi') + ln([[6.44, y - 0.09, 1.8], [6.44, -y + 0.09, 1.8], [6.23, -y + 0.09, 2.66], [6.23, y - 0.09, 2.66]], 'lo', true) + ln([[6.48, 0.1, 1.76], [6.36, -0.34, 2.2]], 'hi') + ln([[6.42, 0.5, 2.02], [6.29, 0.2, 2.45]], 'faint') + ln([[6.4, 0.38, 2.06], [6.3, 0.16, 2.4]], 'faint');
  o += q([[B[0], y, B[1]], [FF[0], y, FF[1]], [FF[0] + 0.02, y, 1.3], [B[0], y, 1.3]], 'ln cut2', 'hi');
  // roof with lamps, antenna, mirror
  const rf = (z, e = 0) => [[4.9 - e, 0.06], [6.34 + e, 0.06], [6.34 + e, -y - 0.05 - e], [4.9 - e, -y - 0.05 - e]].map(([x, w]) => [x, w, z]); o += `<path class="ln metal" d="${c.poly([rf(2.72)[0], rf(2.72)[1], rf(2.87)[1], rf(2.87)[0]], true)}"/>` + face([rf(2.72)[1], rf(2.72)[2], rf(2.87)[2], rf(2.87)[1]], [1, 0, 0]) + face(rf(2.87), [0, 0, 1]) + ln([rf(2.72)[0], rf(2.72)[1], rf(2.72)[2], rf(2.87)[2], rf(2.87)[3], rf(2.87)[0]], 'hi', true) + ln([rf(2.87)[0], rf(2.87)[1], rf(2.87)[2]], 'mid') + ln([rf(2.72)[1], rf(2.87)[1]], 'mid') + ln(rf(2.87, -0.12), 'faint', true);
  for (const w of [-0.62, -0.38, -0.14]) o += q([[6.345, w - 0.09, 2.75], [6.345, w + 0.09, 2.75], [6.345, w + 0.09, 2.85], [6.345, w - 0.09, 2.85]], 'ln gr-snow', 'hi');
  o += tag('gps', range(2, (i) => { const x = i ? 5.12 : 5.95, w = -0.55; return c.k.solidSvg(c.k.cylinder(...c.w([x, w, 0]).slice(0, 2), 0.1 * c.s, c.w([0, 0, 2.87])[2], 0.09 * c.s, c.P, 20, 0.03 * c.s), { tone: 'hi' }); }).join(''));
  o += ln([[6.4, -y, 2.35], [6.62, -1.08, 2.4]], 'hi') + q([[6.62, -1.0, 2.2], [6.62, -1.2, 2.2], [6.62, -1.2, 2.56], [6.62, -1.0, 2.56]], 'ln cut2', 'hi');
  raw('cab', 7, o, 'cab');
}
