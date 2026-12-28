// The object: one continuous caster, cut open. Still geometry only. What the page moves later is marked: data-p (which part), data-side
// ("l3" = the movable half of roller segment 3, "torch" = travels with the slab, "rod" = the stopper), data-strip (hot faces it colours).
import { M } from './model.mjs';
import { W3, tubePieces, tubeSvg } from './bench.mjs';
import { EX, D0, ZB, ZC, ARC, WIDE, ROLL, path, normal, uOf, sOf, N, PITCH, PAIRS, SEGS, TABLE, TORCH, DOOR, TUNDISH, LADLE, NOZ, WHEEL, wheelAt } from './shape.mjs';

export function machine(B, house) {
  const { box, cross, long, half, turned, disc, pipe, put, Ln, Sd, Dots, line, at, k, G, A, P, R, S } = B;
  const F2 = (n) => n.toFixed(1);
  const lathe = turned;
  const person = (u, w, z) => { const [x, y, zz] = [-w * S, -u * S, z * S], h = house.PERSON * S; put('person', [u, w, z + 0.9], house.person(k, P, x, y, zz, S), [R.solid(A.cylinder(x, y, 0.15 * h, zz, h, { name: R.nameFor('person') }))]); };
  const quad = (poly, cls, extra = '') => `<path class="${cls}" ${extra} d="${line(poly, true)}"/>`;

  // ---- strand support: ten segments of three roller pairs -------------------------------------------------------------------
  const band = (s0, s1, q0, q1, n = 8) => { const a = [], b = []; for (let i = 0; i <= n; i++) { const s = s0 + ((s1 - s0) * i) / n; a.push(path(s, q0)); b.unshift(path(s, q1)); } return [...a, ...b]; };
  const world = (s) => { const [nu, nz] = normal(s); return [0, -nu, nz]; };
  const roller = (part, s, q, side) => { const [u, z] = path(s, q); disc(part, [u, 1.7, z], 'front', 1.7, ROLL, { tone: 'hi', crease: 'lo' }, { side, bevel: 0.35, face: (F) => Ln(G.circleOf(F, 1.7 * S, 0.1 * S, P, 14), { tone: 'mid' }) }); };
  for (const [i, g] of SEGS.entries()) {
    const steps = g.s1 > M.MOULD + ARC ? 6 : 8;
    for (const [sgn, side] of [[-1, undefined], [1, `l${i}`]]) {
      const q = (x) => (sgn < 0 ? -x : D0 + x);
      const ticks = []; for (let m = Math.ceil(g.s0); m <= g.s1; m++) { const long5 = m % 5 === 0; const a = path(m, q(1.2)), b = path(m, q(long5 ? 0.86 : 1.04)); ticks.push(Ln(line([[a[0], 0.45, a[1]], [b[0], 0.45, b[1]]]), { tone: long5 ? 'hi' : 'lo' })); }
      const bolts = [g.s0 + 0.16, g.s1 - 0.16].flatMap((s) => [0.88, 1.09].map((x) => { const p = path(s, q(x)); return [p[0], 0.45, p[1]]; }));
      cross('frame', band(g.s0, g.s1, q(0.775), q(1.2), steps), 0.45, 1.95, { tone: 'mid', crease: 'lo' }, { side, extra: (sgn > 0 ? ticks.join('') : '') + Dots(bolts, { size: 0.45 }) });
      for (const j of [0, 1, 2]) {
        const s = PAIRS[i * 3 + j];
        roller('roller', s, q(ROLL), side);
        cross('frame', band(s - 0.15, s + 0.15, q(0.6), q(0.775), 1), 0.5, 1.5, { tone: 'lo' }, { side });
      }
    }
    // tie rods behind the slab, clamping cylinders on the movable half
    for (const s of [PAIRS[i * 3] + PITCH / 2, PAIRS[i * 3 + 1] + PITCH / 2]) {
      const [u, z] = path(s, -0.775); disc('frame', [u, 1.84, z], world(s), D0 + 1.55, 0.06, { tone: 'mid' });
      const [a, b] = path(s, D0 + 1.2); lathe('frame', [a, 0.95, b], world(s), [[0, 0.24], [0.08, 0.24], [0.08, 0.18], [0.42, 0.18], [0.42, 0.1], [0.52, 0.1]], { tone: 'mid' }, { side: `l${i}` });
    }
  }
  // posts under the curve, feet under the level part and the table
  for (const u of [-0.45, 1.5, 4.1]) {
    const top = (x) => ZC - Math.sqrt(10.2 ** 2 - (9 - x) ** 2), n = 6, a = Array.from({ length: n + 1 }, (_, i) => u - 0.24 + (0.48 * i) / n);
    cross('frame', [...a.map((x) => [x, top(x)]), [u + 0.24, 0.12], [u - 0.24, 0.12]], 0.9, 1.4, { tone: 'mid' });
    box('frame', [u - 0.5, 0.65, 0], [u + 0.5, 1.65, 0.12], { tone: 'lo' }, { extra: Dots([[u - 0.38, 0.78], [u + 0.38, 0.78]].map(([a1, b1]) => [a1, b1, 0.12]), { size: 0.45 }) });
  }
  for (let u = 7.6; u < 34; u += 2.15) box('frame', [u - 0.35, 0.6, 0], [u + 0.35, 1.8, 0.25 - (u < 9 ? 0.0 : 0)], { tone: 'lo' });

  // water: header pipes in front of the frames, a nozzle between every two rollers
  const blocks = [[1.32, 8.2], [8.2, 14.7], [14.7, 22.2], [22.2, 29.4]];
  const nozzles = [];
  for (const [sgn, sd] of [[-1, null], [1, 'l']]) {
    const q = (x) => (sgn < 0 ? -x : D0 + x), segAt = (s) => SEGS.findIndex((g) => s <= g.s1);
    for (const s of [1.32, 8.2, 14.7, 22.2, 29.4]) cross('spray', band(s - 0.14, s + 0.14, q(0.85), q(1.12), 1), 0.18, 0.45, { tone: 'mid' }, { side: sd && `l${segAt(s)}`, extra: Dots([[...path(s, q(0.985))]].map(([a, b]) => [a, 0.18, b]), { size: 0.5 }) });
    if (sgn < 0) for (const [a, b] of blocks) { const n = Math.ceil((b - a) / 0.35), pts = Array.from({ length: n + 1 }, (_, i) => { const s = a + 0.14 + ((b - a - 0.28) * i) / n, [u, z] = path(s, q(0.985)); return [u, 0.31, z]; }); pipe('spray', pts, 0.06, { chunk: 1.5, bend: 0.1 }); }
    for (let i = 0; i < N - 1; i++) {
      const s = PAIRS[i] + PITCH / 2; if ([8.2, 14.7, 22.2].some((x) => Math.abs(x - s) < 0.2)) continue;
      const seg = segAt(s), [u, z] = path(s, q(sgn < 0 ? 0.925 : 0.775));
      const w = world(s), dir = sgn < 0 ? w : w.map((x) => -x);
      lathe('spray', [u, sgn < 0 ? 0.31 : 0.6, z], dir, sgn < 0 ? [[0, 0.04], [0.42, 0.04], [0.42, 0.075], [0.55, 0.075]] : [[0, 0.04], [0.27, 0.04], [0.27, 0.075], [0.4, 0.075]], { tone: 'lo' }, { side: sd && `l${seg}` });
      nozzles.push([s, sgn, sgn < 0 ? 0.31 : 0.6]);
    }
  }

  // ---- the strand itself: only the hot faces one can see from here; its open side is drawn by the page ------------------------
  const strips = [];
  const V = G.viewOf(P), STEP = PITCH;
  for (let s = 0; s < M.HELD - 0.01; s += STEP) {
    const s1 = Math.min(M.HELD, s + STEP), sm = (s + s1) / 2, [nu, nz] = normal(sm), up = G.dot3([0, -nu, nz], V) > 0, n = up ? [0, -nu, nz] : [0, nu, -nz];
    const id = strips.length; strips.push({ s0: s, s1, loose: up ? 1 : 0, tone: G.toneOf(n, P) });
    const poly = band(s, s1, 0, D0, 3), [u, z] = path(sm, D0 / 2), q = poly.map(([a, b]) => [a * S, b * S]);
    put('strand', [u, WIDE / 2, z], `<path data-strip="${id}" class="cc-hot"/>`, [R.solid(A.prism(B.XF, q, -WIDE * S, 0, { name: R.nameFor('strand') }))]);
  }

  // ---- mould ----------------------------------------------------------------------------------------------------------------
  const zt = ZC + 0.9;
  for (const [a, b, side, d] of [[-0.24, 0, undefined, -1], [D0, D0 + 0.24, 'l0', 1]]) {
    const u = d < 0 ? a : b, slots = [0.09, 0.15].map((x) => { const c = d < 0 ? -x : D0 + x; return Ln(line([[c, 0, ZC + 0.05], [c, 0, zt - 0.05], [c + 0.025, 0, zt - 0.05], [c + 0.025, 0, ZC + 0.05]], true), { tone: 'lo' }); }).join('');
    cross('mould', [[a, ZC], [b, ZC], [b, zt], [a, zt]], 0, WIDE, { tone: 'hi' }, { side, extra: slots });
    const j = d < 0 ? [u - 0.5, u] : [u, u + 0.5];
    cross('mould', [[j[0], ZC + 0.05], [j[1], ZC + 0.05], [j[1], zt - 0.05], [j[0], zt - 0.05]], 0, WIDE, { tone: 'mid' }, { side, extra: Ln(line([[j[0] + 0.1, 0, ZC + 0.14], [j[1] - 0.1, 0, ZC + 0.14], [j[1] - 0.1, 0, zt - 0.14], [j[0] + 0.1, 0, zt - 0.14]], true), { tone: 'lo' }) + Dots([0.25, 0.75, 1.25].map((w) => [(j[0] + j[1]) / 2, w, zt - 0.05]), { size: 0.5 }) });
  }
  box('mould', [0, WIDE, ZC], [D0, WIDE + 0.22, zt], { tone: 'hi' });
  put('mould', [NOZ, 0.7, ZC + M.MOULD], '<path data-pool class="cc-hot"/>', [R.solid(A.slab({ x: -1.5 * S, y: -D0 * S, w: 1.5 * S, d: D0 * S, r: 0.01 }, (ZC + 0.78) * S, 0.02 * S, { name: 'mould.pool' }))]);
  // its drive: arm, push rod, gearbox on a shelf under the floor
  box('shaker', [-2.75, 0.62, ZC - 0.13], [-0.3, 1.0, ZC + 0.05], { tone: 'mid' }, { bevel: 0.4 });
  disc('shaker', [-2.45, 0.81, 9.42], 'z', 0.9, 0.07, { tone: 'hi' });
  box('shaker', [-2.95, 0.4, 8.72], [-1.95, 1.2, 9.42], { tone: 'mid' }, { bevel: 0.5, extra: Dots([[-2.8, 0.55], [-2.1, 0.55], [-2.8, 1.05], [-2.1, 1.05]].map(([a, b]) => [a, b, 9.42]), { size: 0.45 }) });
  turned('shaker', [-2.45, 0.4, 9.07], 'front', [[0, 0.27], [0.16, 0.27], [0.16, 0.1], [0.24, 0.1]], { tone: 'mid' });
  turned('shaker', [-2.95, 0.8, 9.07], [0, 1, 0], [[0, 0.16], [0.06, 0.24], [0.66, 0.24], [0.7, 0.18]], { tone: 'mid' }, { seams: [[1, 0], [1, 0]].slice(0, 0) });
  box('shaker', [-3.75, 0.3, 8.6], [-1.85, 1.3, 8.72], { tone: 'mid' });
  for (const [u, w] of [[-3.68, 1.24], [-1.92, 1.24]]) box('shaker', [u - 0.05, w - 0.05, 8.72], [u + 0.05, w + 0.05, 10.35], { tone: 'lo' });

  // ---- casting floor --------------------------------------------------------------------------------------------------------
  const FT = 10.95, FB = 10.6;
  box('floor', [-4.8, 0, FB], [-0.98, 3.2, FT], { tone: 'mid' }, { bevel: 0.5, extra: Ln([1, 2].map((i) => line([[-4.8 + i * 1.27, 0, FT], [-4.8 + i * 1.27, 3.2, FT]])).join(''), { tone: 'faint' }) });
  box('floor', [2.25, 0, FB], [4.6, 3.2, FT], { tone: 'mid' }, { bevel: 0.5, extra: Ln(line([[3.42, 0, FT], [3.42, 3.2, FT]]), { tone: 'faint' }) });
  box('floor', [-0.98, 2.05, FB], [2.25, 3.2, FT], { tone: 'mid' });
  for (const u of [-4.55, -3.72, 2.5, 4.35]) box('floor', [u - 0.1, 0.05, FB - 0.25], [u + 0.1, 3.15, FB], { tone: 'lo' });
  for (const [u, w] of [[-4.55, 0.35], [-4.55, 2.85], [2.5, 2.85], [4.35, 2.85]]) { box('floor', [u - 0.17, w - 0.17, 0.12], [u + 0.17, w + 0.17, FB - 0.25], { tone: 'mid' }); box('floor', [u - 0.38, w - 0.38, 0], [u + 0.38, w + 0.38, 0.12], { tone: 'lo' }, { extra: Dots([[u - 0.28, w - 0.28, 0.12], [u + 0.28, w - 0.28, 0.12], [u - 0.28, w + 0.28, 0.12]], { size: 0.45 }) }); }
  for (const z of [3.6, 7.1]) box('floor', [-4.62, 0.52, z], [-4.48, 2.68, z + 0.16], { tone: 'lo' });
  // hand rail at the back and on the left
  for (const u of [-4.72, -3.2, -0.4, 1.1, 2.8, 4.5]) disc('floor', [u, 3.12, FT], 'z', 1.08, 0.03, { tone: 'mid' });
  for (const z of [0.55, 1.08]) { disc('floor', [4.53, 3.12, FT + z + 0.03], [0, 1, 0], 9.28, 0.03, { tone: 'mid' }); }
  for (const w of [0.08, 1.6]) disc('floor', [-4.72, w, FT], 'z', 1.08, 0.03, { tone: 'mid' });
  for (const z of [0.55, 1.08]) disc('floor', [-4.72, 0.05, FT + z + 0.03], 'w', 3.02, 0.03, { tone: 'mid' });
  // ladder up to it
  for (const w of [1.35, 1.8]) disc('floor', [-4.93, w, 0], 'z', 12, 0.035, { tone: 'mid' });
  for (let z = 0.4; z < 11.8; z += 0.42) disc('floor', [-4.93, 1.385, z], 'w', 0.38, 0.02, { tone: 'lo' });
  person(-3.95, 0.75, FT);

  // ---- tundish on its car ----------------------------------------------------------------------------------------------------
  const T0 = 12.0, T1 = 13.5, tl = -2.75, tr = 1.75;
  for (const w of [1.95, 2.7]) box('tundish', [-4.4, w - 0.06, FT], [4.2, w + 0.06, FT + 0.1], { tone: 'lo' });
  for (const u of [-2.2, 1.2]) for (const w of [1.95, 2.7]) disc('tundish', [u, w + 0.07, FT + 0.28], 'front', 0.14, 0.18, { tone: 'mid' }, { face: (F) => Ln(G.circleOf(F, 0.14 * S, 0.06 * S, P, 10), { tone: 'lo' }) });
  box('tundish', [-2.6, 1.82, FT + 0.46], [1.6, 2.86, FT + 0.75], { tone: 'mid' }, { bevel: 0.4, extra: Dots([-2.3, -1, 0.3, 1.4].map((u) => [u, 2.3, FT + 0.75]), { size: 0.5 }) });
  for (const [a, b] of [[-2.25, -1.95], [1.2, 1.45]]) box('tundish', [a, 0.02, FT + 0.75], [b, 2.7, T0], { tone: 'mid' });
  cross('tundish', [[-2.4, T0], [1.45, T0], [tr, T1], [tl, T1]], 0, 1.5, { tone: 'hi' });
  const lid = [[tl - 0.04, -2.06], [-1.54, NOZ - 0.17], [NOZ + 0.17, tr + 0.04]];
  for (const [a, b] of lid) box('tundish', [a, 0, T1], [b, 1.55, T1 + 0.13], { tone: 'mid' });
  for (const [a, b] of [[-2.06, -1.54], [NOZ - 0.17, NOZ + 0.17]]) box('tundish', [a, 0.3, T1], [b, 1.55, T1 + 0.13], { tone: 'mid' });
  half('stopper', NOZ, 0.075, T1, 14.35, { tone: 'hi' }, { steps: 8, side: 'rod' });
  box('stopper', [NOZ - 0.11, 0, 14.35], [NOZ + 0.11, 1.45, 14.5], { tone: 'mid' }, { side: 'rod' });
  disc('stopper', [NOZ, 1.25, T1 + 0.13], 'z', 14.35 - T1 - 0.13, 0.08, { tone: 'mid' });
  half('tundish', NOZ, 0.15, 11.1, T0, { tone: 'hi' }, { steps: 10 });

  // ---- ladles and turret -----------------------------------------------------------------------------------------------------
  const LU = LADLE.u, CW = 4.6;
  half('ladle', LU, 0.16, 12.75, 14.25, { tone: 'hi' }, { steps: 10 });
  cross('ladle', [[LU - 0.45, 14.25], [LU + 0.45, 14.25], [LU + 0.45, 14.5], [LU - 0.45, 14.5]], 0, 0.45, { tone: 'mid' });
  half('ladle', LU, LADLE.r, LADLE.z0, 16.1, { tone: 'hi' }, { steps: 40 });
  half('ladle', LU, 2.18, 16.1, 16.34, { tone: 'mid' }, { steps: 40 });
  half('ladle', LU, LADLE.r, 16.34, LADLE.z1, { tone: 'hi' }, { steps: 40 });
  lathe('turret', [LU, CW, 0], 'z', [[0, 1.2], [0.16, 1.2], [0.16, 0.86], [0.5, 0.78], [14.6, 0.78], [14.9, 0.95], [15.05, 0.95]], { tone: 'mid' }, { seams: [[4, 0.78], [8, 0.78], [12, 0.78]] });
  disc('turret', [LU, CW, 15.05], 'z', 0.3, 1.05, { tone: 'mid', crease: 'lo' });
  box('turret', [LU - 0.75, CW - 0.8, 15.35], [LU + 0.75, CW + 0.8, 16.4], { tone: 'mid' }, { r: 0.12, bevel: 0.6 });
  for (const d of [-1, 1]) {
    const w = (x) => (d < 0 ? CW - x : CW + x), bx = (u0, u1, a, b, z0, z1, o) => box('turret', [u0, Math.min(w(a), w(b)), z0], [u1, Math.max(w(a), w(b)), z1], { tone: 'mid' }, o);
    bx(LU - 0.35, LU + 0.35, 0.8, 2.05, 15.5, 16.1, { bevel: 0.5 });
    bx(LU - 2.36, LU + 2.36, 2.05, 2.42, 15.5, 16.1, { bevel: 0.5 });
    for (const x of [-2.36, 1.98]) bx(LU + x, LU + x + 0.38, 2.42, d < 0 ? CW : 4.95, 15.5, 16.1, { bevel: 0.4 });
  }
  const BW = 2 * CW;
  disc('ladle', [LU, BW, 14.25], 'z', 0.25, 0.45, { tone: 'mid' });
  lathe('ladle', [LU, BW, 14.5], 'z', [[0, 1.8], [0.12, LADLE.r], [1.6, LADLE.r]], { tone: 'hi' }, { seams: [[0.7, LADLE.r]] });
  disc('ladle', [LU, BW, 16.1], 'z', 0.24, 2.18, { tone: 'mid', crease: 'lo' });
  lathe('ladle', [LU, BW, 16.34], 'z', [[0, LADLE.r], [1.86, LADLE.r]], { tone: 'hi' }, { seams: [[0.95, LADLE.r]] });
  lathe('ladle', [LU, BW, 18.2], 'z', [[0, 2.0], [0.16, 2.0], [0.4, 1.5], [0.4, 0.5], [0.62, 0.5]], { tone: 'mid' });

  // ---- roller table, torch machine, way out ---------------------------------------------------------------------------------
  for (const u of TABLE) { disc('table', [u, 1.7, ZB - ROLL], 'front', 1.7, ROLL, { tone: 'hi', crease: 'lo' }, { bevel: 0.35, face: (F) => Ln(G.circleOf(F, 1.7 * S, 0.1 * S, P, 14), { tone: 'mid' }) }); box('table', [u - 0.15, 0.5, 0.675], [u + 0.15, 1.5, ZB - 2 * ROLL], { tone: 'lo' }); }
  { const ticks = []; const a = SEGS[9].s1, b = sOf(DOOR); box('table', [uOf(a), 0.45, 0.25], [DOOR, 1.95, 0.675], { tone: 'mid' }, { r: 0.01, extra: Dots([24.6, 27, 29.5, 32].map((u) => [u, 0.45, 0.46]), { size: 0.5 }) }); }
  const RW = [2.55, 3.45];
  for (const w of RW) { box('torch', [25.7, w - 0.16, 0], [31, w + 0.16, 0.9], { tone: 'mid' }); box('torch', [25.7, w - 0.05, 0.9], [31, w + 0.05, 1.0], { tone: 'lo' }); }
  const TH = TORCH.home;
  const torchBack = { side: 'torch' };
  for (const u of [TH - 0.55, TH + 0.55]) for (const w of RW) disc('torch', [u, w + 0.07, 1.17], 'front', 0.14, 0.17, { tone: 'mid' }, torchBack);
  box('torch', [TH - 0.85, 2.3, 1.34], [TH + 0.85, 3.7, 1.78], { tone: 'mid' }, { ...torchBack, bevel: 0.5 });
  box('torch', [TH - 0.7, 2.95, 1.78], [TH + 0.1, 3.55, 2.7], { tone: 'mid' }, { ...torchBack, extra: Ln(line([[TH - 0.3, 2.95, 1.78], [TH - 0.3, 2.95, 2.7]]), { tone: 'faint' }) });
  box('torch', [TH + 0.25, 2.5, 1.78], [TH + 0.7, 3.0, 3.75], { tone: 'mid' }, { ...torchBack, bevel: 0.4 });
  const HD = 3.95;
  const hood = [[-0.35, 0], [1.95, 0], [1.95, HD], [-0.35, HD]];
  const hole = [[-0.12, 0.95], [1.62, 0.95], [1.62, 3.3], [-0.12, 3.3]].map(([w, z]) => [DOOR, w, z]);
  long('door', hood, DOOR, 35.1, { tone: 'mid' }, { extra: quad(hole, 'cc-dark') + Ln(line(hole, true), { tone: 'hi' }) + quad([[DOOR, 1.62, 3.3], [DOOR, 1.62, 0.95], [DOOR + 0.35, 1.62, 0.95], [DOOR + 0.35, 1.62, 3.0]], 'cc-dark2') + Dots([[DOOR, -0.24, 3.7], [DOOR, 1.8, 3.7], [DOOR, -0.24, 0.3], [DOOR, 1.8, 0.3]], { size: 0.5 }) + Ln([0.62, 1.2].map((x) => line([[DOOR + x, -0.35, 0], [DOOR + x, -0.35, HD], [DOOR + x, 1.95, HD]])).join(''), { tone: 'faint' }) });

  // ---- pump station and its line to the sprays --------------------------------------------------------------------------------
  box('pump', [10.2, -3.6, 0], [14.6, -1.9, 0.16], { tone: 'lo' }, { bevel: 0.4 });
  for (const u of [11.0, 13.0]) {
    turned('pump', [u, -2.2, 0.72], 'front', [[0, 0.34], [0.1, 0.4], [0.42, 0.4], [0.5, 0.2], [0.6, 0.2]], { tone: 'mid' }, { seams: [[0.26, 0.4]] });
    turned('pump', [u, -2.82, 0.72], 'front', [[0, 0.24], [0.06, 0.3], [0.6, 0.3], [0.64, 0.22]], { tone: 'mid' });
    box('pump', [u - 0.28, -3.4, 0.16], [u + 0.28, -2.85, 0.42], { tone: 'lo' });
    box('pump', [u - 0.28, -2.65, 0.16], [u + 0.28, -2.25, 0.33], { tone: 'lo' });
  }
  box('pump', [12.0 - 0.28, -2.7, 0.16], [12.0 + 0.28, -2.1, 1.3], { tone: 'mid' }, { extra: Ln(line([[12 - 0.28, -2.7, 0.9], [12.28, -2.7, 0.9]].map(([u, w, z]) => [u, w, z])), { tone: 'faint' }) });
  person(22.5, -2.2, 0);
  person(8.3, -2.9, 0);

  // ---- torch arm, over the slab: kept apart, the page moves it in front of the hot steel -----------------------------------------
  const arm = { side: 'torch', layer: 'arm' }, head = { side: 'head', layer: 'arm' };
  box('torch', [TH + 0.29, -0.4, 3.75], [TH + 0.66, 3.3, 4.05], { tone: 'mid' }, { ...arm, bevel: 0.4, extra: Dots([0, 0.9, 1.8, 2.7].map((w) => [TH + 0.47, w, 4.05]), { size: 0.45 }) });
  box('torch', [TH + 0.2, 1.3, 3.35], [TH + 0.75, 1.75, 3.75], { tone: 'hi' }, { ...head, bevel: 0.4 });
  disc('torch', [TH + 0.47, 1.52, 2.92], 'z', 0.43, 0.07, { tone: 'hi' }, head);

  // ---- the desk with the wheel -----------------------------------------------------------------------------------------------------
  const Q = wheelAt(), p2 = (r, o) => [WHEEL.w + Q.up[1] * r + Q.a[1] * o, WHEEL.z + Q.up[2] * r + Q.a[2] * o];
  const [fw, fz] = p2(-1.86, -0.3), [tw, tz] = p2(1.8, -0.3);
  long('wheel', [[fw, 0], [fw, Math.max(0.01, fz)], [tw, tz], [tw + 0.4, tz], [tw + 0.95, 0]], WHEEL.u - 1.78, WHEEL.u + 1.78, { tone: 'mid' });
  const WF = G.frameOf(W3(...Q.c), [-Q.a[1], -Q.a[0], Q.a[2]], [-Q.right[1], -Q.right[0], Q.right[2]], [-Q.up[1], -Q.up[0], Q.up[2]]);
  const ang = (v) => Math.PI / 2 - (WHEEL.from + ((WHEEL.to - WHEEL.from) * (v - M.SPEED[0])) / (M.SPEED[1] - M.SPEED[0]));
  const wp = (v, r, o) => k.iso(G.pointOf(WF, o * S, r * S, ang(v)), P);
  let W = Sd(G.disc(-0.3 * S, -0.2 * S, 1.76 * S, WF, P, { bevel: 0.6 }), { tone: 'mid' });
  const minor = [], major = []; for (let i = 0; i <= 20; i++) { const v = M.SPEED[0] + i * 0.05; (i % 2 ? minor : major).push(k.pathOf([wp(v, 1.68, -0.2), wp(v, i % 2 ? 1.6 : 1.52, -0.2)])); }
  W += Ln(k.pathOf(Array.from({ length: 41 }, (_, i) => wp(M.SPEED[0] + i / 40, 1.68, -0.2))), { tone: 'mid' }) + Ln(minor.join(''), { tone: 'lo' }) + Ln(major.join(''), { tone: 'hi' }) + '<path class="cc-over" data-over/>';
  const rim = G.arcPoints(WF, 0, WHEEL.r * S, 0, Math.PI * 2, 72);
  const RIM = tubePieces(rim, 0.105 * S, P, { closed: true, maxLength: 400 }).map((p) => tubeSvg(p, { tone: 'hi' })).join('');
  const HUB = Sd(G.disc(-0.2 * S, 0.16 * S, 0.3 * S, WF, P, { bevel: 0.6 }), { tone: 'hi' }) + Ln(G.circleOf(WF, 0.16 * S, 0.1 * S, P, 14), { tone: 'mid' });
  R.solid(A.disc(WF, -0.3 * S, 0.16 * S, 1.76 * S, { name: 'wheel.dial' }));
  const wheel = { dial: W, rim: RIM, hub: HUB, frame: { o: WF.o, a: WF.a, u: WF.u, v: WF.v } };

  return { strips, nozzles, wheel };
}

/** the flat cut faces of ladle and tundish with what is in them; drawn after the solids, in the plane of the cut */
export function sections(B, heat) {
  const { line, Ln, k, G, P, at } = B, hot = heat(1560);
  const fill = (pts, color, edge) => `<path d="${line(pts, true)}" fill="${color}" stroke="${edge ?? 'none'}" class="cc-e"/>`;
  const f = (pts) => pts.map(([u, z]) => [u, 0, z]);
  const paper = (pts, tone = 3) => `<path class="cc-s${tone}" d="${line(f(pts), true)}"/>`;
  const arc = (c, r, z, a0 = 0, a1 = Math.PI, n = 40) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / n; return [c - r * Math.cos(a), r * Math.sin(a), z]; });
  const bricks = (u0, u1, z0, z1, h = 0.17) => { let d = ''; for (let z = z0 + h; z < z1 - 0.03; z += h) d += line([[u0, 0, z], [u1, 0, z]]); return Ln(d, { tone: 'lo' }); };
  // ladle
  const c = LADLE.u, R0 = LADLE.r, sh = 0.08, li = 0.3, ri = R0 - sh - li, zb = LADLE.z0 + 0.42, zt = LADLE.z1, lv = LADLE.level;
  let L = '';
  const face = []; const n = 16;
  for (let i = 0; i < n; i++) { const a = (Math.PI * i) / n, b = (Math.PI * (i + 1)) / n, m = (a + b) / 2, p = (x, z) => [c - ri * Math.cos(x), ri * Math.sin(x), z]; const tone = G.toneOf([Math.sin(m), -Math.cos(m), 0], P); face.push(`<path class="cc-w${tone}" d="${line([p(a, lv), p(b, lv), p(b, zt), p(a, zt)], true)}"/>`); }
  L += face.join('') + Ln(line([...arc(c, ri, zt)]), { tone: 'mid' }) + [0.35, 0.7].map((x) => Ln(line(arc(c, ri, lv + x)), { tone: 'faint' })).join('');
  L += fill(arc(c, ri, lv), heat(1600).core, hot.edge) + fill(f([[c - ri, zb], [c + ri, zb], [c + ri, lv], [c - ri, lv]]), hot.fill, hot.edge);
  for (const d of [-1, 1]) {
    const a = c + d * ri, b = c + d * (ri + li), e = c + d * R0;
    L += paper([[a, zb], [b, zb], [b, zt], [a, zt]]) + bricks(Math.min(a, b), Math.max(a, b), zb, zt) + paper([[b, LADLE.z0], [e, LADLE.z0], [e, zt], [b, zt]], 1);
  }
  L += paper([[c - ri - li, LADLE.z0 + 0.08], [c + ri + li, LADLE.z0 + 0.08], [c + ri + li, zb], [c - ri - li, zb]]) + bricks(c - ri - li, c + ri + li, LADLE.z0 + 0.08, zb) + paper([[c - R0, LADLE.z0], [c + R0, LADLE.z0], [c + R0, LADLE.z0 + 0.08], [c - R0, LADLE.z0 + 0.08]], 1);
  L += paper([[c - 0.16, LADLE.z0], [c + 0.16, LADLE.z0], [c + 0.1, zb], [c - 0.1, zb]]) + fill(f([[c - 0.06, 12.8], [c + 0.06, 12.8], [c + 0.06, zb + 0.02], [c - 0.06, zb + 0.02]]), hot.core, hot.edge);
  // tundish
  const T0 = 12, T1 = 13.5, tl = -2.75, tr = 1.75, at2 = (z, x) => { const t = (z - T0) / (T1 - T0); return [-2.4 + (tl + 2.4) * t + x, 1.45 + (tr - 1.45) * t - x]; }, fl = T0 + 0.3, lt = TUNDISH.level;
  const [a0, b0] = at2(fl, 0.32), [a1, b1] = at2(T1, 0.32), [al, bl] = at2(lt, 0.32), [s0, r0] = at2(T0 + 0.08, 0.08), [s1, r1] = at2(T1, 0.08), up = T1 - lt;
  let T = paper([[-2.4, T0], [1.45, T0], [tr, T1], [tl, T1]], 1) + paper([[s0, T0 + 0.08], [r0, T0 + 0.08], [r1, T1], [s1, T1]]);
  let d = ''; for (let z = T0 + 0.08 + 0.155; z < T1 - 0.05; z += 0.155) { const [p, q] = at2(z, 0.08), [p2, q2] = at2(z, 0.32); d += z < fl ? line(f([[p, z], [q, z]])) : line(f([[p, z], [p2, z]])) + line(f([[q2, z], [q, z]])); }
  T += Ln(d, { tone: 'lo' });
  T += `<path class="cc-w1" d="${line(f([[al, lt], [bl, lt], [b1, T1], [a1, T1]]), true)}"/>` + fill(f([[al, lt], [bl, lt], [bl - 1.064 * up, T1], [a1, T1]]), heat(1600).core, hot.edge) + fill(f([[a0, fl], [b0, fl], [bl, lt], [al, lt]]), hot.fill, hot.edge);
  T += fill(f([[NOZ - 0.06, 11.16], [NOZ + 0.06, 11.16], [NOZ + 0.09, fl + 0.02], [NOZ - 0.09, fl + 0.02]]), hot.core, hot.edge);
  // shroud, dipping into the bath of the tundish
  T += paper([[c - 0.16, 12.75], [c - 0.06, 12.75], [c - 0.06, 14.25], [c - 0.16, 14.25]]) + paper([[c + 0.06, 12.75], [c + 0.16, 12.75], [c + 0.16, 14.25], [c + 0.06, 14.25]]) + fill(f([[c - 0.06, 12.75], [c + 0.06, 12.75], [c + 0.06, 14.3], [c - 0.06, 14.3]]), hot.core, hot.edge);
  const rod = Array.from({ length: 9 }, (_, i) => { const x = Math.PI + (Math.PI * i) / 8; return [NOZ + 0.09 * Math.cos(x), fl + 0.1 + 0.09 * Math.sin(x)]; });
  T += `</g><g data-p="stopper" data-side="rod">` + paper([...rod, [NOZ + 0.09, T1 + 0.13], [NOZ - 0.09, T1 + 0.13]]);
  return { ladle: L, tundish: T, dip: paper([[NOZ - 0.15, 11.1], [NOZ - 0.06, 11.1], [NOZ - 0.06, 11.4], [NOZ - 0.15, 11.4]]) + paper([[NOZ + 0.06, 11.1], [NOZ + 0.15, 11.1], [NOZ + 0.15, 11.4], [NOZ + 0.06, 11.4]]) + fill(f([[NOZ - 0.06, 11.06], [NOZ + 0.06, 11.06], [NOZ + 0.06, 11.4], [NOZ - 0.06, 11.4]]), hot.core, hot.edge) };
}
