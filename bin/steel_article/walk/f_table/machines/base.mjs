// The table itself: one heavy plate on feet, a plinth for every machine with its engraved name plate and a bar of ten metres at that machine's own scale.
import { k, A } from '../bench.mjs';
export const TABLE_PLAN = { x: -295, y: -124, w: 586, d: 225, r: 9 }, TABLE_H = 11, FOOT_H = 6, PLINTH = 1.6;
export function base(P, R, g, stations) {
  const S = (p) => g.S(p), Sv = (a, b) => k.solidSvg(a, b), out = [], T = TABLE_PLAN;
  { const d = k.haloOf(T, -TABLE_H - FOOT_H, TABLE_H, P); out.push(`<g class="sf-halo">${[46, 41, 36, 31, 26, 21, 16, 11, 7, 3].map((q) => `<path d="${d}" style="stroke-width:${q}"/>`).join('')}</g>`); } // soft shadow without a filter
  const feet = []; for (const x of [-268, -90, 90, 264]) for (const y of [-98, 75]) feet.push([x, y]);
  feet.sort((a, b) => a[0] + a[1] - b[0] - b[1]);
  for (const [x, y] of feet) out.push(Sv(k.cylinder(x, y, 12, -TABLE_H - FOOT_H, 2, P, 36), { tone: 'lo' }), Sv(k.cylinder(x, y, 9.5, -TABLE_H - FOOT_H + 2, FOOT_H - 2, P, 36), { tone: 'mid' }));
  out.push(Sv(k.slabOf(T, -TABLE_H, TABLE_H, P, 10, 1.4), { tone: 'mid', inner: k.lineSvg(k.sideSeam(T, -3.4, P, 10), { tone: 'faint' }) }));
  // engraved plate on the front face
  { const y = T.y + T.d, q = [[-40, -8.6], [40, -8.6], [40, -2.4], [-40, -2.4]].map(([x, z]) => S([x, y, z])); out.push(`<path class="iso-top" d="${g.path(q, true)}"/>` + k.lineSvg(g.path(q, true), { tone: 'mid' }) + k.dotsSvg([S([-38, y, -5.5]), S([38, y, -5.5])], { size: 0.6 }) + k.faceTextSvg(k.sideMatrix([0, y], -6.9, P, 'left'), 'FROM ORE TO COIL', { size: 4, tone: 'hi', anchor: 'middle' })); }
  out.push(k.lineSvg(k.planOutline(k.insetPlan(T, 4), 0, P, 10), { tone: 'lo' }));
  const screws = k.corners(T, 9); out.push(k.lineSvg(screws.map(([x, y]) => k.ring(x, y, 2.6, 0, P, 20) + k.lineOnTop([x - 1.7, y - 1.7], [x + 1.7, y + 1.7], 0, P)).join(''), { tone: 'lo' }));
  
  R.solids.push(A.slab(T, -TABLE_H, TABLE_H, { name: 'stand.table', ground: true }, 8));
  return out.join('');
}
// plinth of one machine: x0..x1, y0..y1 on the table, name plate on its front edge, 10 m bar at the machine's scale s
export function plinth(P, R, g, st, n, name, [x0, y0, x1, y1], s, { plate = [x0 + 5, y1 - 7.5] } = {}) {
  const plan = { x: x0, y: y0, w: x1 - x0, d: y1 - y0, r: 3 }, z = PLINTH, S = (p) => g.S(p);
  const sh = A.slab(plan, 0, PLINTH, { name: `stand.plinth${n}`, ground: true }, 5); R.solids.push(sh);
  const w = 5 + (name.length + 2) * 2.5, lab = { x: plate[0], y: plate[1], w, d: 5.6, r: 0.8 }, bx = lab.x + w + 4, by = lab.y + 4.6;
  const svg = k.solidSvg(k.slabOf(plan, 0, PLINTH, P, 5, 0.5), { tone: 'lo' }) + k.lineSvg(k.planOutline(k.insetPlan(plan, 1.6), z, P, 5), { tone: 'faint' })
    + k.solidSvg(k.slabOf(lab, z, 0.5, P, 3), { tone: 'mid', crease: 'none' }) + k.faceTextSvg(k.topMatrix([lab.x + 2.2, lab.y + 4.3], z + 0.5, P), `${n} ${name}`, { size: 4, tone: 'hi' }) + k.dotsSvg([S([lab.x + 1, lab.y + 1, z + 0.5]), S([lab.x + w - 1, lab.y + 4.6, z + 0.5])], { size: 0.5 })
    + k.lineSvg(k.lineOnTop([bx, by], [bx + 10 * s, by], z, P) + [0, 2, 4, 6, 8, 10].map((m) => k.lineOnTop([bx + m * s, by], [bx + m * s, by - (m % 10 ? 1.2 : 2.4)], z, P)).join(''), { tone: 'mid' })
    + k.faceTextSvg(k.topMatrix([bx + 10 * s + 1.5, by], z, P), '10 m', { size: 3, tone: 'mid' });
  R.put({ name: `plinth${n}`, at: [(x0 + x1) / 2, (y0 + y1) / 2, 0], bias: -400, piece: 'stand', svg, shapes: [sh], st, n: '', live: '', cls: '' });
}
