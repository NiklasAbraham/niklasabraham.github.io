// node build.mjs [--audit]   writes index.html (opens from disk) and fragment.html (goes into the article's figure card)
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as house from '../../anatomy/house.mjs';
import { bench, k, A } from './bench.mjs';
import { machine, sections } from './machine.mjs';
import { M } from './model.mjs';

const HERE = dirname(fileURLToPath(import.meta.url)), read = (f) => readFileSync(join(HERE, f), 'utf8');
const W = 820, H = 545;
// house.mjs allows 45 or 38 degrees. In the kit the share of x on the screen is sin(azimuth), so at 38 it is the long side along y that is
// shown long. The machine therefore lies along y (see bench.mjs); the camera itself is the house's
const camera = { azimuth: 38, elevation: house.CAMERA.elevation };
const BASE = { u0: -5.6, u1: 35.4, w0: -4.9, w1: 5.9 };
const extremes = [[BASE.u0, BASE.w0, -1.05], [BASE.u0, BASE.w1, -1.05], [BASE.u1, BASE.w0, -1.05], [BASE.u1, BASE.w1, 0], [-1.8, 9.2, 18.9], [-3.8, 10.4, 17], [-1.8, 0, 18.2]];
const B = bench({ width: W, height: H, extremes, camera, pad: 12 });
const { strips, nozzles, wheel } = machine(B, house);
const base = B.base({ ...BASE, zero: 0, to: 30, label: { u: 4.2, w: -3.6, text: 'CASTER 1' } });
const S = sections(B, house.heat), solids = B.sorted(), P = B.P, c = k.cameraOf(P);
const hub = (() => { const g = house.heat(20); return g; })();
const gripR = wheel.frame; // the grip is a short pin along the axis, drawn once at the hub and moved round
const GRIP = B.Sd(B.G.disc(0, 5, 1.5, B.G.frameOf(gripR.o, gripR.a, gripR.u, gripR.v), P, { bevel: 0.4 }), { tone: 'hi' });
const hit = k.pathOf(Array.from({ length: 40 }, (_, i) => k.iso(B.G.pointOf(gripR, 0, 19.5, (i / 40) * 2 * Math.PI), P)), true);

const L = (name, cls = '', tag = 'path') => `<${tag} data-live="${name}"${cls ? ` class="${cls}"` : ''}></${tag}>`;
const body = [
  base, solids,
  `<g data-p="strand">${L('slabs', 'cc-h', 'g')}${L('tail', 'cc-hot')}</g>`,
  `<g data-p="spray">${L('spray', 'cc-spray')}</g>`,
  `<g data-p="strand">${L('skin', 'cc-hot')}${L('levels', 'cc-lv', 'g')}${L('core', 'cc-hot')}${L('marks', 'cc-marks')}${L('kerf', 'cc-kerf')}</g>`,
  `<g data-p="roller">${L('keys', 'iso-line cc-key')}</g>`,
  `<g data-p="tundish">${S.dip}${S.tundish}</g><g data-p="ladle">${S.ladle}</g>`,
  B.layer('arm'), `<g data-p="torch">${L('flame', 'cc-e')}</g>`,
  `<g class="cc-flag">${L('stem', 'iso-line')}${L('flag')}</g>`,
  `<g data-p="wheel" data-wheel class="cc-wheel" tabindex="0" role="slider" aria-label="Casting speed, metres a minute" aria-valuemin="${M.SPEED[0]}" aria-valuemax="${M.SPEED[1]}" aria-valuenow="1.00" aria-valuetext="1.00 metres a minute">${wheel.dial}${L('spokes', 'cc-spoke')}${L('pointer', 'cc-point')}${wheel.rim}${L('tick', 'cc-tick')}${wheel.hub}<g data-live="grip">${GRIP}</g><path class="cc-hit" d="${hit}"/></g>`,
];
const LABEL = 'A continuous casting machine, cut open. A ladle fills a tundish, the tundish fills a copper mould without a bottom, and a strand of steel runs down between rollers, bends to the level and is cut into slabs. The open side of the strand shows a solid skin around a liquid core that narrows to a point.';
const svg = k.figureSvg({ width: W, height: H, label: LABEL, body });

const ctrl = `<label>Casting speed <input type="range" min="${M.SPEED[0]}" max="${M.SPEED[1]}" step="0.01" value="1" aria-label="Casting speed in metres a minute"><output>1.00 m/min</output></label>`
  + `<span class="cc-set" role="group" aria-label="Thickness of the slab">${[...M.THICK].reverse().map((t) => `<button type="button" data-thick="${t}" aria-pressed="${t === M.THICK[1]}">${t} mm slab</button>`).join('')}</span><button type="button" data-next>Name the parts</button>`;
const frame = house.frame({ ctrl, svg, hint: 'Turn the wheel. The black flag shows where the liquid will end', read: '&nbsp;' }).replace('<div class="iso stl-iso"', '<div class="iso stl-iso stl-caster"').replace('</div></div>', '</div><span class="cc-sr" aria-live="polite" data-say></span></div>');

const strip = (src) => src.replace(/^import .*$/gm, '').replace(/^export /gm, '');
const DATA = JSON.stringify({ P: [...P.origin, c.k * B.S, c.sinA, c.cosA, c.sinE, c.cosE].map((x) => +x.toFixed(5)), strips: strips.map((s) => ({ ...s, s0: +s.s0.toFixed(4), s1: +s.s1.toFixed(4) })), nozzles: nozzles.map((n) => [+n[0].toFixed(4), n[1], n[2]]) });
const script = `(() => {\n${[strip(readFileSync(join(HERE, '../../anatomy/house.mjs'), 'utf8')), strip(read('model.mjs')), strip(read('shape.mjs')), strip(read('live.js'))].join('\n')}\nconst DATA = ${DATA};\nfor (const el of document.querySelectorAll('.stl-caster:not([data-ready])')) { el.setAttribute('data-ready', ''); el.figure = mount(el, DATA); }\n})();`;
// the kit's own light tones would win over the house inks (.iso[data-theme] is more specific than .stl-iso), so they are left out
const scoped = k.ISO_CSS.replace(/\.iso\[data-theme="light"\]\{[^}]*\}/, '').split('\n').filter((l) => !/iso-figure|iso-plate|iso-legend|iso-key|iso-swatch/.test(l)).join('\n');
const css = `${scoped}\n${house.HOUSE_CSS}\n${read('caster.css')}`;
const safe = (s) => s.replace(/<\/(script)/gi, '<\\/$1');
writeFileSync(join(HERE, 'fragment.html'), `<style>${css}</style>\n${frame}\n<script>${safe(script)}</script>\n`);
const CAPTION = read('caption.html');
writeFileSync(join(HERE, 'index.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>A casting machine you can operate</title><style>${css}
body{margin:0;background:#fff;color:#04204b;font:16px/1.6 Inter,system-ui,-apple-system,"Segoe UI",sans-serif}.page{max-width:820px;margin:28px auto 60px;padding:0 16px}.card{border:1px solid #dfe4ec;border-radius:12px;overflow:hidden}.card header{display:flex;gap:.7rem;align-items:baseline;padding:.7rem .9rem;border-bottom:1px solid #e6eaf1;font-weight:600;font-size:.95rem}.card header span{color:#7d889d;font:500 .72rem/1 'JetBrains Mono',ui-monospace,Menlo,monospace}figure{margin:0}figcaption{margin:.8rem .2rem 0;font-size:.86rem;line-height:1.55;color:#4a5670}@media(max-width:620px){.page{padding:0 10px;margin-top:14px}}</style></head><body><main class="page"><figure><div class="card"><header><span>Fig. 9</span>Continuous casting, at your speed</header>${frame}</div>${CAPTION}</figure></main><script>${safe(script)}</script></body></html>`);
console.log(`index.html ${(readFileSync(join(HERE, 'index.html')).length / 1024).toFixed(0)} KB · ${B.R.items.length} items · ${B.R.solids.length} solids · scale ${(B.KS * 10).toFixed(1)} px per metre`);
A.auditOrExit(B.R, P);
