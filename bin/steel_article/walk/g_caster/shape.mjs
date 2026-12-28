// Where things are, in metres. Shared by the build (which draws the still parts) and the page (which draws what moves), so both agree.
// Lengths along the machine, heights and widths are true to one scale. The slab is drawn EX times as thick as it is, else its inside
// would be two pixels wide at the start of the core.
import { M } from './model.mjs';

export const EX = 5;
export const D0 = (M.THICK[1] / 1000) * EX;                     // drawn thickness in m
export const ZB = 1.45;                                         // underside of the slab on the level part
export const ZC = ZB + M.RADIUS, ARC = (Math.PI / 2) * M.RADIUS;
export const WIDE = 1.5;                                        // slab width behind the cut
export const ROLL = 0.3;
/** a point of the strand: s metres from the bath, q metres in from its outer (fixed) face -> (u, z) */
export const path = (s, q) => {
  if (s < M.MOULD) return [q, ZC + M.MOULD - s];
  const t = (s - M.MOULD) / M.RADIUS;
  if (t < Math.PI / 2) return [M.RADIUS - (M.RADIUS - q) * Math.cos(t), ZC - (M.RADIUS - q) * Math.sin(t)];
  return [M.RADIUS + s - M.MOULD - ARC, ZB + q];
};
/** the direction from the fixed face into the slab */
export const normal = (s) => { const t = Math.min(Math.PI / 2, Math.max(0, (s - M.MOULD) / M.RADIUS)); return [Math.cos(t), Math.sin(t)]; };
export const uOf = (s) => M.RADIUS + s - M.MOULD - ARC;         // on the level part
export const sOf = (u) => u - M.RADIUS + M.MOULD + ARC;

// roller pairs: ten segments of three
export const N = 30, S0 = 1.25, S1 = M.HELD - 0.3, PITCH = (S1 - S0) / (N - 1);
export const PAIRS = Array.from({ length: N }, (_, i) => S0 + i * PITCH);
export const SEGS = Array.from({ length: 10 }, (_, i) => ({ s0: i ? PAIRS[i * 3] - PITCH / 2 : 1.02, s1: PAIRS[i * 3 + 2] + (i === 9 ? 0.4 : PITCH / 2), sm: PAIRS[i * 3 + 1] }));
export const TABLE = [25.05, 26.35, 27.65, 28.95, 30.25, 31.55, 32.75];
export const TORCH = { home: 27.1, travel: 2.0, slab: 3.6 };
export const DOOR = 33.3;
export const TUNDISH = { level: 13.12 }, LADLE = { u: -1.8, r: 1.9, z0: 14.5, z1: 18.2, level: 17.15 };
export const NOZ = D0 / 2;                                             // the pouring nozzle stands over the middle of the mould

export const PARTS = {
  ladle: ['Ladle', 'brings the liquid steel. One pours, the next one waits, so casting can go on for hours'],
  turret: ['Ladle turret', 'swings the full ladle in and the empty one out'],
  tundish: ['Tundish', 'the buffer. It keeps feeding the mould while the ladles are changed'],
  stopper: ['Stopper rod', 'lifts and sinks to let more or less steel into the mould'],
  mould: ['Copper mould', 'has no bottom. Water cools the copper, and a skin freezes on it'],
  shaker: ['Mould drive', 'moves the mould up and down so that the skin does not stick'],
  strand: ['Strand', 'a skin of solid steel around a liquid core'],
  roller: ['Rollers', 'hold the thin skin against the weight of the liquid inside'],
  frame: ['Roller segment', 'one of ten here. The upper half can be moved to suit the slab'],
  spray: ['Water sprays', 'cool the skin between the rollers'],
  steam: ['Steam duct', 'draws off the steam from the sprays'],
  torch: ['Torch machine', 'travels along with the slab while it cuts'],
  table: ['Roller table', 'carries the slabs away'],
  door: ['Way out', 'to the slab yard and the rolling mill'],
  yard: ['Cooled slabs', 'grey again, waiting for the rolling mill'],
  pump: ['Pump station', 'feeds the mould and the sprays with water'],
  floor: ['Casting floor', 'where the crew works, eleven metres up in this drawing'],
  wheel: ['Hand wheel', 'sets how fast the strand is pulled'],
  person: ['Person', '1.75 m tall'],
};
/** the control: a hand wheel on a sloping desk. Centre (u, w, z), slope of its axis above the horizontal, radius of the rim, turn from slowest to fastest */
export const WHEEL = { u: 0.2, w: -3.3, z: 1.55, tilt: 36 * Math.PI / 180, r: 1.38, from: -2.3, to: 2.3 };
export const wheelAt = (x) => { const a = WHEEL.tilt; return { c: [WHEEL.u, WHEEL.w, WHEEL.z], a: [0, -Math.cos(a), Math.sin(a)], right: [1, 0, 0], up: [0, Math.sin(a), Math.cos(a)] }; }; // axis, and the two directions on its face, in (u, w, z)

