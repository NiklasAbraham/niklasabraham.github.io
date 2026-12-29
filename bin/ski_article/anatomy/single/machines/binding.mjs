// A release binding with boot, cut open. What stands still is built here, everything that moves is in binding.live.js. 1 unit = 1 cm.
import { M, L, ZS, TOE, HEEL } from './binding.live.js';
export const TITLE = 'A ski binding that lets go';
export const LABEL = 'A piece of ski with a boot in its binding stands on a plate. In front of it toe piece and heel piece are drawn two and a half times as large and cut open: two wings hold the tip of the sole and pull a rod against a spring, a lip holds the heel, and its body can only turn when a spring-loaded roller climbs over a cam.';
export const HINT = 'Choose a fall, turn up the torque';
export const KEYS = 'A ski binding. Arrow keys name the parts one after the other, Escape ends it.';
export const CAPTION = 'Boot, binding and ski in true size, with a boot sole of 32 cm, and in front of them toe piece and heel piece 2.5 times as large, the toe without its lid and the heel cut along the middle. The release torques follow table B.1 of the standard ISO 11088 in its edition of 1993, for a sole of 311 to 330 mm, with straight lines between the entries. The mechanism is one simple and common principle, and not the drawing of one maker. How far the parts travel, and that the first third of the torque moves nothing, are assumptions. The forces are torque divided by the length of the lever, about 30 cm. This figure is not a tool for setting a binding.';
export const USES = [];
const PX0 = -20, PX1 = 78, PY0 = -12, PY1 = 62;
export const VIEW = { width: 820, pad: 10, maxHeight: 760, points: [[PX0, PY0, -5], [PX1, PY0, -5], [PX0, PY1, -5], [PX1, PY1, -5], [PX0, PY0, 0], [8, 0, 46]], phone: [-50, -36, 38, 52] };
export const DEFS = '';
export const CSS = `.stl-one[data-machine=binding] .si-ctrl{gap:.55rem .6rem}
.stl-one[data-machine=binding] .bn-strap .iso-shade,.stl-one[data-machine=binding] .bn-strap .iso-top{fill:#5a6f95}.stl-one[data-machine=binding] .bn-strap .iso-shade[data-shade="0"],.stl-one[data-machine=binding] .bn-strap .iso-shade[data-shade="1"]{fill:#30456c}
.stl-one[data-machine=binding] .bn-n{font-family:ui-monospace,Menlo,monospace;fill:#04204b}.stl-one[data-machine=binding] .bn-ne .iso-line{stroke:none}.stl-one[data-machine=binding] .hl{stroke-linejoin:round;vector-effect:none}.stl-one[data-machine=binding] [data-lit] .hl{stroke:#04204b}
@media (max-width:620px){.stl-one[data-machine=binding] .si-ctrl button{flex:1 1 44%}.stl-one[data-machine=binding] .s1-say{min-height:9.3em}}`;
export function build(b) {
  const { A, w } = b, box = (x0, y0, z0, x1, y1, z1, name) => { const q = A.box(w([x0, y0, z0]), w([x1, y1, z1]), { name: `binding.${name}` }); b.R.solids.push(q); return q; };
  b.base({ x0: PX0, y0: PY0, x1: PX1, y1: PY1, t: 3, foot: 1.8, label: 'ISO 11088', ruler: { from: PX0 + 5, to: PX0 + 65, big: 20 } });
  const last = b.items[b.items.length - 1]; last.svg = last.svg.replace('>60 m<', '>60 cm<');
  // the piece of ski, its layers showing at the near end
  const X0 = -18, X1 = 62, h = 4.2; b.box('ski', X0, -h, 0.4, X1, h, 2, { r: 0.1, n: 'ski', steps: 1, extra: `<path d="${b.poly([[X0, -h, 2], [X1, -h, 2], [X1, h, 2], [X0, h, 2]], true)}" fill="#dfe4ec"/><path d="${b.poly([[X0, h, 0.4], [X1, h, 0.4], [X1, h, 2], [X0, h, 2]], true)}" fill="#c9d0dc"/>` + b.line(b.poly([[X0, h, 2], [X1, h, 2], [X1, -h, 2]]), 'hi') + b.line([0.75, 1.0, 1.7].map((z) => b.poly([[X1, -h, z], [X1, h, z]])).join('') + b.poly([[X0, h, 0.75], [X1, h, 0.75]]), 'mid') + b.line(b.poly([[X0 + 1, -h + 0.7, 2], [X1 - 0.4, -h + 0.7, 2]]) + b.poly([[X0 + 1, h - 0.7, 2], [X1 - 0.4, h - 0.7, 2]]), 'lo') });
  b.box('padF', 23, -3.4, 2, 30.5, 3.4, ZS - 0.05, { r: 0.4, n: 'pad', bevel: 0.1 }); b.box('padB', 3, -3, 2, 9, 3, ZS - 0.4, { r: 0.4, n: 'brake', bevel: 0.1 });
  // everything that moves on the ski is one item, painted in this order
  b.emit('bound', [15, 0, 14], ['brakeA', 'toe0', 'heel1', 'sole', 'boot', 'toe1', 'brakeB', 'push'].map((n) => b.slot(n)).join(''), [box(-13, -8, 2.1, 43, 8, 44, 'boot')], { bias: 30 });
  // the enlarged works on their blocks
  const [hx, hy, hz] = HEEL, [tx, ty, tz] = TOE; b.box('standH', hx - 13.6 * M, hy - 3.6 * M, 0, hx + 5.4 * M, hy + 1.4 * M, 0.4, { r: 0.6, tone: 'mid', n: 'plug' });
  b.box('standT', tx - 7 * M, ty - 4.6 * M, 0, tx + 11.2 * M, ty + 4.6 * M, 0.4, { r: 0.6, tone: 'mid', n: 'thouse' });
  b.emit('heelbig', [hx, hy + 6, 9], b.slot('bigheel'), [box(hx - 13.5 * M, hy - 3 * M, 0.5, hx + 5 * M, hy + 0.4, hz + 9 * M, 'heelbig')], { bias: 60 });
  b.emit('toebig', [tx, ty + 6, 6], b.slot('bigtoe'), [box(tx - 7 * M, ty - 5 * M, 0.5, tx + 11 * M, ty + 5 * M, tz + 3 * M, 'toebig')], { bias: 60 });
  b.emit('words', [tx, ty, 0.5], b.text(tx - 5.6 * M, ty + 4 * M, 0.41, 'toe 2.5 : 1', 9, { tone: 'mid' }) + b.text(hx - 12.6 * M, hy + 1.1 * M, 0.41, 'heel 2.5 : 1', 9, { tone: 'mid' }), [], { bias: 20 });
  return {};
}
