// node build.mjs <machine> [--audit]   machines/<machine>.mjs + machines/<machine>.live.js → out/<machine>/index.html (opens from disk) and fragment.html (for the article)
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { bench, k, A } from './bench.mjs';
import { bound } from './geo.mjs';
import { pack } from './pack.mjs';
import { CAMERA, HOUSE_CSS, heat, heatTones, frame } from '../house.mjs';

const HERE = dirname(fileURLToPath(import.meta.url)), read = (f) => readFileSync(join(HERE, f), 'utf8'), name = process.argv[2], t0 = Date.now();
if (!name || name.startsWith('-')) { console.log('usage: node build.mjs <machine> [--audit]'); process.exit(1); }
const spec = await import(`./machines/${name}.mjs`), live = await import(`./machines/${name}.live.js`), V = spec.VIEW;
const E = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// camera: everything is given in metres; the view boxes follow from the points that have to be inside
const UNIT = 1.5, W = V.width ?? 820, pad = V.pad ?? 14, az = ((V.azimuth ?? CAMERA.azimuth) * Math.PI) / 180, el = (CAMERA.elevation * Math.PI) / 180; // UNIT: px per kit unit
const flat = ([x, y, z]) => [x * Math.sin(az) - y * Math.cos(az), (x * Math.cos(az) + y * Math.sin(az)) * Math.sin(el) - z * Math.cos(el)];
const boxOf = (pts) => { const f = pts.map(flat), xs = f.map((p) => p[0]), ys = f.map((p) => p[1]); return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; };
const [x0, y0, x1, y1] = boxOf(V.points), ppm = Math.min((W - 2 * pad) / (x1 - x0), ((V.maxHeight ?? 740) - 2 * pad) / (y1 - y0)), H = Math.ceil((y1 - y0) * ppm + 2 * pad);
const P = { origin: [W / 2 - ((x0 + x1) / 2) * ppm, pad - y0 * ppm], scale: UNIT / Math.sqrt(1.6), azimuth: V.azimuth ?? CAMERA.azimuth, elevation: CAMERA.elevation }, scale = ppm / UNIT;
const phoneBox = V.phone ? [P.origin[0] + V.phone[0] * ppm, P.origin[1] + V.phone[1] * ppm, (V.phone[2] - V.phone[0]) * ppm, (V.phone[3] - V.phone[1]) * ppm].map((v) => Math.round(v)) : null; // phone: [left, top, right, bottom] in metres on the screen, seen from the machine’s zero
const views = { desk: [0, 0, W, H], phone: phoneBox };

const R = A.recorder(P), b = bench(P, [0, 0, 0], scale, { R, id: name });
const args = spec.build(b) ?? {};
A.settle(R, P, { step: 1, tolerance: 0.5, least: 2.5 });
R.items.sort((p, q) => p.key - q.key);

// first picture: the page is complete before its script starts
const now = {}, sink = { html: (n, h) => ((now[n] ??= {}).html = h), attr: (n, a, v) => (((now[n] ??= {}).attr ??= {})[a] = v), move: (n, v) => (((now[n] ??= {}).attr ??= {}).transform = `translate(${v[0].toFixed(1)} ${v[1].toFixed(1)})`) };
const phys = await import('../../../../assets/js/ski-phys-core.js'), state = live.init(args, phys); live.step(state, 0, true); live.draw(bound(b.g, [0, 0, 0], scale, args, sink, heat, heatTones), state);
const slots = (svg) => svg.replace(/<(g|path) data-k="([\w-]+)"([^>]*)><\/\1>/g, (_, tag, key, rest) => { const n = now[key]; return `<${tag} data-k="${key}"${rest}${n?.attr ? Object.entries(n.attr).map(([a, v]) => ` ${a}="${v}"`).join('') : ''}>${n?.html ?? ''}</${tag}>`; }).replace(/<g data-k="([\w-]+)" data-move="">/g, (_, key) => `<g data-k="${key}" transform="${now[key]?.attr?.transform ?? 'translate(0 0)'}">`);
const packed = pack(R.items.map((it) => ({ n: it.n, cls: it.cls, svg: it.svg })), name, !process.argv.includes('--plain'));
// Safari repaints a whole svg for any change in it, so still and moving parts lie in separate pictures on top of each other. Which item goes where was
// measured by layers.mjs (machines/<name>.layers.json); --flat builds everything in one picture, for that measurement
const lf = join(HERE, 'machines', `${name}.layers.json`), whole = process.argv.includes('--flat'), lay = !whole && existsSync(lf) ? JSON.parse(readFileSync(lf, 'utf8')) : null;
if (lay && lay.length !== packed.items.length) console.log(`layers.json is old (${lay.length} items, now ${packed.items.length}): one picture. Run layers.mjs ${name}`);
const level = lay && lay.length === packed.items.length ? lay : packed.items.map(() => 0), item = (it) => `<g${it.n ? ` data-n="${it.n}"` : ''}${it.cls ? ` class="${it.cls}"` : ''}>${it.svg}</g>`, rootStyle = now.root?.attr?.style ? ` style="${now.root.attr.style}"` : '';
const svg = Array.from({ length: Math.max(...level) + 1 }, (_, l) => `<svg class="iso-svg${l ? ' over' : ''}" data-k="root"${rootStyle} viewBox="0 0 ${W} ${H}" ${l ? 'aria-hidden="true"' : `role="img" aria-label="${E(spec.LABEL)}"`}>${l ? '' : `<defs>${packed.defs}${slots(spec.DEFS ?? '')}</defs>`}${slots(packed.items.filter((_, i) => level[i] === l).map(item).join(''))}</svg>`).join('');

// controls, cells and sentence come from the live module, so that page and build cannot differ
const ctrl = live.CONTROLS.map((c) => c.type === 'range' ? `<label><span>${c.label}</span><input type="range" data-c="${c.key}" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.value}" aria-label="${E(c.aria ?? c.label)}" aria-valuetext="${E(live.format(c.key, c.value))}"><output>${live.format(c.key, c.value)}</output></label>` : `<button type="button" data-c="${c.key}">${c.label}</button>`).join('');
const r = live.read(state), cells = r.cells ? `<div class="s1-cells"${r.of ? ` role="group" aria-label="${E(r.of)}"` : ''}>${r.of ? `<span class="s1-of">${r.of}</span>` : ''}${r.cells.map((c) => `<span class="s1-cell"><i>${c[0]}</i><b>${c[1]}</b></span>`).join('')}</div>` : '';
let body = frame({ ctrl, svg, hint: spec.HINT, read: r.status ?? '' }).replace('class="iso stl-iso"', `class="iso stl-iso stl-one" data-machine="${name}"`)
  .replace('class="si-stage"', `class="si-stage" tabindex="0" role="group" aria-label="${E(spec.KEYS ?? 'Arrow keys name the parts one after the other, Escape ends it.')}"`)
  .replace('<div class="si-foot">', `${cells}${r.say ? `<p class="s1-say">${r.say}</p>` : ''}<div class="si-foot">`).replace(/<\/div>$/, '<span class="s1-sr" aria-live="polite"></span></div>');

const scope = (css) => css.replace(/\/\*[^]*?\*\//g, '').replace(/@media[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, '').replace(/@keyframes[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, '').replace(/([^{}]+)\{([^{}]*)\}/g, (_, sel, rule) => { const s = sel.trim(); if (s === '.iso' || /iso-(figure|plate|legend|key|swatch|wire)|data-(flow|pulse|dashed|dotted)/.test(s)) return ''; return `${s.split(',').map((q) => (q.trim().startsWith('.iso[data-theme') ? '.stl-one.iso' : `.stl-one ${q.trim()}`)).join(',')}{${rule}}`; });
const css = (scope(k.ISO_CSS) + HOUSE_CSS.replace(/\.stl-iso\{/, '.stl-one.iso.stl-iso{') + read('single.css') + (spec.CSS ?? '')).replace(/\n\s*/g, '').replace(/\.stl-one(?!\[data-machine)/g, `.stl-one:is([data-machine=${name}],[data-m=${name}])`); // several machines stand on one page: without the name, the style of the machine loaded last wins over the others
const strip = (src) => src.replace(/^import .*$/gm, '').replace(/^export (const|function|let)/gm, '$1').replace(/^export \{.*$/gm, '').replace(/^\s*\/\/.*$/gm, '');
const data = { P: { ...P, origin: P.origin.map((v) => +v.toFixed(3)), scale: +P.scale.toFixed(6) }, s: +scale.toFixed(6), views, args };
const script = `(()=>{${strip(read('../house.mjs'))}\n${strip(read('geo.mjs'))}\nconst PHYS={${(spec.USES ?? []).map((f) => `${f}:${phys[f].toString()}`).join(',')}};\nconst LIVE=(()=>{${strip(read(`machines/${name}.live.js`))}\nreturn {CONTROLS,PARTS,init,step,draw,read,format,act:typeof act==='function'?act:null,pan:typeof pan==='function'?pan:null};})();\nconst DATA=${JSON.stringify(data)};\n${strip(read('live.js'))}\ndocument.querySelectorAll('.stl-one[data-machine=${name}]:not([data-on])').forEach(mount);})();`.replace(/<\/script/g, '<\\/script');
const out = join(HERE, process.argv.includes('--plain') ? 'shots/.plain' : whole ? 'shots/.flat' : 'out', name); mkdirSync(out, { recursive: true });
const fragment = `<style>${css}</style>${body}<script>${script}</script>`; writeFileSync(join(out, 'fragment.html'), fragment);
writeFileSync(join(out, 'index.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${spec.TITLE}</title><style>body{margin:0;background:#fff;font:16px/1.6 Inter,system-ui,-apple-system,"Segoe UI",sans-serif;color:#04204b}main{max-width:${V.page ?? 780}px;margin:28px auto;padding:0 16px}figure{margin:0;border:1px solid #dde3ec;border-radius:14px;overflow:hidden}figcaption{padding:.7rem .9rem .9rem;font-size:.86rem;line-height:1.55;color:#4a5670;border-top:1px solid #e6eaf1}header{padding:.8rem .9rem .6rem;font-weight:600;border-bottom:1px solid #e6eaf1}@media(max-width:620px){main{padding:0 8px;margin:10px auto}}</style></head><body><main><figure><header>${spec.TITLE}</header>${fragment}<figcaption>${spec.CAPTION}</figcaption></figure></main></body></html>`);
console.log(`${name}: ${R.items.length} items · ${R.solids.length} solids · ${(svg.match(/<path|<circle|<use/g) || []).length} shapes, ${packed.shared} repeated ones shared · stage ${W} x ${H} · ${ppm.toFixed(1)} px per metre · fragment ${(fragment.length / 1024).toFixed(0)} KB · ${((Date.now() - t0) / 1000).toFixed(1)} s${Math.max(...level) ? ` · ${Math.max(...level) + 1} pictures` : ''}`);
A.auditOrExit(R, P);
