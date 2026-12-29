// A ski taken apart. What stands still is built here, the ski itself is in ski.live.js. 1 unit = 1 cm.
import { YS, GAP, MAG, X0, LEN, YP, ZP, COIN } from './ski.live.js';
export const TITLE = 'A ski, taken apart';
export const LABEL = 'A ski lies on a plate with a ruler, its shovel bent up on the left, toe and heel of the binding on it. Twenty centimetres are cut out under the boot. Behind it, this piece stands six times enlarged, its layers lifted off one above the other: base, steel edges with teeth, rubber strips, metal sheet, woven glass fibre, a core of glued wood strips with sidewalls, glass fibre, metal, topsheet and binding plate.';
export const HINT = 'Move the slider, or point at a layer';
export const KEYS = 'A ski taken apart. Arrow keys name the parts one after the other, Escape ends it.';
export const CAPTION = 'The whole ski lies in true scale beside the ruler. The piece behind it is 20 cm from under the boot, six times as large, with every thickness drawn twelve times as thick; the layers end in steps so that each one can be seen. Stiffness is calculated for the middle of the ski as a beam of layers with usual moduli, the weight from the same layers. Thicknesses and moduli are typical values, not one maker’s ski. The glue between the layers is left out, the weave is coarser than in reality, and real laminates also have slanted threads against twisting. Bindings are outlines.';
export const USES = ['bendEI'];
const PX0 = -8, PX1 = 198, PY0 = 0, PY1 = 102;
export const VIEW = { width: 820, pad: 10, maxHeight: 720, points: [[PX0, PY0, -6], [PX1, PY0, -6], [PX0, PY1, -6], [PX1, PY1, -6], [PX0, PY0, 0], [X0 + 4, YP - 13, 105]], phone: [-20, -76, 110, 100] };
export const DEFS = '';
export const CSS = `.stl-one[data-machine=ski] .si-ctrl button:disabled{color:#04204b;border-color:#04204b;background:#eef1f7}
.stl-one[data-machine=ski] .si-ctrl{gap:.55rem .6rem}.stl-one[data-machine=ski] .si-ctrl label{flex-basis:100%}
.stl-one[data-machine=ski] [data-lit] .hl{stroke:#04204b}
@media (max-width:620px){.stl-one[data-machine=ski] .si-ctrl button{flex:1 1 44%}.stl-one[data-machine=ski] .s1-say{min-height:9.3em}}`;

export function build(b) {
  const { A, w, k, P, s } = b, abox = (x0, y0, z0, x1, y1, z1, name) => { const q = A.box(w([x0, y0, z0]), w([x1, y1, z1]), { name: `ski.${name}` }); b.R.solids.push(q); return q; };
  b.base({ x0: PX0, y0: PY0, x1: PX1, y1: PY1, t: 3.4, foot: 2, label: 'piece 6 : 1', ruler: { from: 0, to: 150, big: 50 } });
  const last = b.items[b.items.length - 1]; last.svg = last.svg.replace('>150 m<', '>150 cm<');
  // where the piece comes from: two fine lines on the plate
  const h = 23; b.emit('from', [94, 20, 0.02], b.line(b.seg([[GAP[0], YS - 4, 0], [X0 - 3, YP + h + 2, 0]], [[GAP[1], YS - 4, 0], [X0 + LEN + 3, YP + h + 2, 0]]), 'mid', { dashed: true }) + `<path class="iso-line" data-tone="lo" data-free="" d="${b.poly([[GAP[0], YS - 4, 0], [GAP[1], YS - 4, 0], [GAP[1], YS + 4, 0], [GAP[0], YS + 4, 0]], true)}"/>` + `<path d="${b.poly([[GAP[0], YS - 4, 0], [GAP[1], YS - 4, 0], [GAP[1], YS + 4, 0], [GAP[0], YS + 4, 0]], true)}" fill="#fff" fill-opacity="0"/>`, [], { n: 'waist', bias: -500 });
  b.emit('skia', [40, YS, 1], b.slot('skiA'), [abox(-2, YS - 6, 0, GAP[0], YS + 6, 5, 'front')], {});
  b.emit('skib', [150, YS, 1], b.slot('skiB'), [abox(GAP[1], YS - 6, 0, 190, YS + 6, 5, 'rear')], {});
  b.box('stand', X0 - 3, YP - h - 2, 0, X0 + LEN + 3, YP + h + 2, ZP - 0.4, { r: 0.8, bevel: 0.2, tone: 'mid' });
  b.emit('stack', [X0 + LEN / 2, YP, 12], ['base', 'edge', 'rubber', 'metalLo', 'glassLo', 'side0', 'core', 'side1', 'glassUp', 'metalUp', 'top', 'plate'].map((n) => b.slot(n)).join(''), [abox(X0, YP - h, ZP, X0 + LEN, YP + h, 80, 'piece')], {});
  // a piece of base, turned over, with the grooves of the grinding stone
  const tx = 2, ty = 20, tw = 21, td = 25, tz = 1.4; b.box('tile', tx, ty, 0, tx + tw, ty + td, tz, { r: 0.6, n: 'structure', extra: (() => { let d = '', e = ''; for (let i = 1; i < 34; i++) { const y = ty + (i / 34) * td; d += b.poly([[tx + 0.5, y, tz], [tx + tw - 0.5, y, tz]]); } for (let i = 0; i < 15; i++) { const y = ty + 1 + i * 1.9; if (y + 4 < ty + td) e += b.poly([[tx + 0.5, y, tz], [tx + tw - 0.5, y + 3.2, tz]]); } return `<path d="${b.poly([[tx + 0.4, ty + 0.4, tz], [tx + tw - 0.4, ty + 0.4, tz], [tx + tw - 0.4, ty + td - 0.4, tz], [tx + 0.4, ty + td - 0.4, tz]], true)}" fill="#8f99ab"/>` + b.line(d, 'faint') + b.line(e, 'mid'); })() });
  // a coin at both scales
  const coin = (x, y, r, t, n, big) => b.cyl(n, x, y, 0, t, r, { n: 'coin', tone: 'hi', extra: (() => { const ring = (q) => b.poly(Array.from({ length: 36 }, (_, i) => [x + q * Math.cos((i / 36) * 6.2832), y + q * Math.sin((i / 36) * 6.2832), t]), true); return big ? `<path d="${ring(r * 0.72)}" fill="#dfe4ec"/>` + b.line(ring(r * 0.72) + ring(r * 0.93), 'mid') + b.text(x + 1.6, y + 3.2, t, '1€', 17, { tone: 'hi', anchor: 'middle' }) : b.line(ring(r * 0.7), 'mid'); })() });
  coin(...COIN, 1.1625 * MAG, 0.233 * MAG, 'coinbig', true); coin(GAP[0] + 10, YS, 1.1625, 0.233, 'coin', false);
  return {};
}
