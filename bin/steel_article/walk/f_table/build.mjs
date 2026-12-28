// node build.mjs [--audit] → index.html (standalone), fragment.html (markup + style + mount script, for the article)
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { k, A } from './bench.mjs';
import { geo, bound } from './geo.mjs';
import { CAMERA, HOUSE_CSS, heat, heatTones, frame } from '../../anatomy/house.mjs';
import * as M from './model.mjs';
import { base, plinth } from './machines/base.mjs';

const HERE = dirname(fileURLToPath(import.meta.url)), t0 = Date.now(), read = (f) => readFileSync(join(HERE, f), 'utf8');
export const VB = [1600, 860];
const K = VB[0] / M.HOME.w, P = { origin: [VB[0] / 2, VB[1] / 2 + 8], scale: K / Math.sqrt(1.6), azimuth: CAMERA.azimuth, elevation: CAMERA.elevation };
const g = geo(P), R = A.recorder(P);
const PLAN = [ // file, place on the table, table units per metre, plinth, printed name
  ['yard', [-222, -48, 1.6], 1.5, [-290, -120, -154, -12], 'Stockyard', { belt: 147.6 }],
  ['coke', [-64, -76, 1.6], 2.5, [-150, -120, -14, -8], 'Coke ovens'],
  ['furnace', [118, -72, 1.6], 1.5, [-10, -120, 284, -30], 'Blast furnace', { plate: [32, -37.5] }],
  ['wagon', [160, -22.5, 0], 2, null, 'Torpedo wagon'],
  ['converter', [176, 60, 1.6], 3.8, [144, 14, 236, 96], 'Converter'],
  ['ladle', [124, 60, 1.6], 3.8, [100, 14, 142, 96], 'Ladle'],
  ['caster', [49, 60, 1.6], 4.4, [-6, 14, 98, 96], 'Continuous caster'],
  ['mill', [-86, 60, 1.6], 4.4, [-162, 14, -8, 96], 'Hot strip mill'],
  ['coiler', [-232, 60, 1.6], 4.4, [-290, 14, -166, 96], 'Coiler'],
];
const only = (process.argv.find((a) => a.startsWith('--only=')) || '').slice(7);
const machines = [];
const table = base(P, R, g, M.STATIONS);
for (const [st, [file, at, s, plan, name, more = {}]] of PLAN.entries()) {
  if (!existsSync(join(HERE, 'machines', `${file}.mjs`)) || (only && !only.split(',').includes(file))) continue;
  if (plan) plinth(P, R, g, st, st + 1, name, plan, s, more);
  const { machine } = await import(`./machines/${file}.mjs`);
  machines.push({ st, id: file, b: machine(P, at, s, { R, st, ...more }) });
}
A.settle(R, P, { step: 1, tolerance: 0.5, least: 2.5 });
R.items.sort((a, b) => a.key - b.key);
// first picture: run every drive once, so that the page is complete before its script starts
const now = {}, sink = { html: (n, h) => ((now[n] ??= {}).html = h), move: (n, v) => ((now[n] ??= {}).move = v), attr: (n, a, v) => (((now[n] ??= {}).attr ??= {})[a] = v) };
const prog = M.progress(-1, 1), api = machines.map((m) => ({ ...m, api: bound(g, m.b.at, m.b.s, m.id, m.b.args, sink, heat, heatTones) }));
for (const m of api) if (m.b.drive) m.b.drive(m.api, { u: prog[m.st], all: prog, run: 0, on: 0 });
// smaller markup: one decimal and relative steps, except inside a plane that is measured in metres
const small = (d) => { if (/[^MLZ\d\s.,-]/.test(d)) return d.replace(/-?\d+\.\d+/g, (n) => String(+(+n).toFixed(1))); let x = 0, y = 0, sx = 0, sy = 0, out = ''; for (const [, c, body] of d.matchAll(/([MLZ])([^MLZ]*)/g)) { if (c === 'Z') { out += 'z'; x = sx; y = sy; continue; } const n = body.match(/-?\d*\.?\d+(?:e-?\d+)?/g) || []; for (let i = 0; i < n.length; i += 2) { const X = Math.round(n[i] * 10), Y = Math.round(n[i + 1] * 10); if (c === 'M' && !i) { out += `M${X / 10} ${Y / 10}`; sx = X; sy = Y; } else { const dx = X - x, dy = Y - y; if (dx || dy) out += `l${dx / 10}${dy < 0 ? '' : ' '}${dy / 10}`; } x = X; y = Y; } } return out; };
const slim = (svg) => { let depth = 0, plane = 0; return svg.replace(/<(\/?)g\b([^>]*)>|( d=")([^"]*)"/g, (all, close, attrs, key, d) => { if (key) return plane ? all : `${key}${small(d)}"`; if (close) { if (depth === plane) plane = 0; depth--; } else { depth++; if (!plane && /transform="matrix/.test(attrs)) plane = depth; } return all; }); };
const E = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const itemSvg = (it) => { const l = it.live && now[it.live]; return `<g class="it ${it.cls}" data-st="${it.st}"${it.n ? ` data-n="${E(it.n)}"` : ''}${it.live ? ` data-k="${it.live}"` : ''}${l?.move ? ` transform="translate(${l.move[0].toFixed(1)} ${l.move[1].toFixed(1)})"` : ''}${l?.attr ? Object.entries(l.attr).map(([a, v]) => ` ${a}="${v}"`).join('') : ''}>${it.svg}${l?.html ?? ''}</g>`; };
const label = 'A model of a steelworks on a table. Back row: stockyard, coke ovens, blast furnace cut open. A torpedo wagon carries iron round the right end. Front row, from right to left: converter, ladle, continuous caster, hot strip mill, coiler with finished coils.';
const svg = `<svg class="iso-svg" viewBox="0 0 ${VB[0]} ${VB[1]}" role="img" aria-label="${label}"><g class="sf-world">${slim(table + R.items.map(itemSvg).join(''))}</g></svg>`;

const scope = (css) => css.replace(/\/\*[^]*?\*\//g, '').replace(/@keyframes iso-/g, '@keyframes sf-iso-').replace(/animation:iso-/g, 'animation:sf-iso-').replace(/(^|\})([^{}@]+)\{/g, (_, a, sel) => `${a}${sel.split(',').map((q) => { const s = q.trim(); return s.startsWith('.iso[data-theme') ? '.sf' : s === '.iso' ? '.sf' : /^(to|from|\d)/.test(s) ? s : `.sf ${s}`; }).join(',')}{`);
const css = scope(k.ISO_CSS.replace(/@media[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, '')) + HOUSE_CSS.replace(/\.stl-iso\{/, '.sf.stl-iso{') + read('sf.css') + `.sf .sf-hotcoil{${heatTones(520)}}`;
const btn = (a, t, l) => `<button type="button" data-do="${a}"${l ? ` aria-label="${l}"` : ''}>${t}</button>`;
const ctrl = btn('play', 'Play the run') + `<span class="sf-pair">${btn('back', '←', 'Station before')}${btn('next', '→', 'Next station')}</span>` + btn('home', 'Whole table') + `<span class="sf-stops" role="group" aria-label="Stations">${M.STATIONS.map((s, i) => `<button type="button" data-go="${i}" aria-label="Station ${i + 1}: ${s.name}"><b>${i + 1}</b><span>${s.name}</span></button>`).join('')}</span>`;
const ticks = [20, 600, 900, 1100, 1300, 1500, 1650], grad = Array.from({ length: 34 }, (_, i) => `${heat(20 + (i / 33) * 1680).fill} ${((i / 33) * 100).toFixed(1)}%`).join(',');
const note = `<div class="sf-note"><p class="sf-text"></p><div class="sf-heat" aria-hidden="true"><span class="sf-bar" style="background:linear-gradient(90deg,${grad})"><i></i></span><span class="sf-scale"><em>cold</em>${[600, 1000, 1500].map((T) => `<em style="left:${((T - 20) / 1680) * 100}%">${T.toLocaleString('en')} °C</em>`).join('')}</span></div></div>`;
let body = frame({ ctrl, svg, hint: 'Tap a machine to go there, Escape to come back', read: '' }).replace('class="iso stl-iso"', 'class="iso stl-iso sf"').replace('class="si-stage"', 'class="si-stage" tabindex="0" role="group" aria-label="Model of the works. Space plays the run, arrow keys go from station to station, Escape shows the whole table."').replace('class="si-read"', 'class="si-read" data-readout').replace(/<\/div>$/, `${note}</div>`);
const strip = (src) => src.replace(/^import .*$/gm, '').replace(/^export (const|function|let)/gm, '$1').replace(/^export \{.*$/gm, '');
const data = { P, VB, K, machines: machines.map((m) => ({ st: m.st, id: m.id, at: m.b.at, s: m.b.s, args: m.b.args })) };
const script = `(()=>{${strip(read('../../anatomy/house.mjs'))}\n${strip(read('geo.mjs'))}\n${strip(read('model.mjs'))}\nconst DRIVES={${machines.filter((m) => m.b.drive).map((m) => `${m.id}:${m.b.drive.toString()}`).join(',')}};\nconst DATA=${JSON.stringify(data)};\n${strip(read('live.js'))}\n(window.steelTable=window.steelTable||{}).mount=mount;document.querySelectorAll('.sf:not([data-on])').forEach(mount);})();`;
const cap = 'A model works, from the ore pile to the finished coil. It is not to scale as a whole: every machine has its own scale, shown by the people, who are 1.75 m tall, and by the ten-metre bars. The machines stand far closer together than in reality, slab and strip are drawn too thick, and hours pass in seconds. Some machines are cut open, those that would hide the coke ovens or the blast furnace step aside, and the sinter plant, halls, cranes and most pipes are left out.';
writeFileSync(join(HERE, 'fragment.html'), `<style>${css}</style>${body}<script>${script.replace(/<\/script/g, '<\\/script')}</script>`);
writeFileSync(join(HERE, 'index.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>The works on a table</title><style>body{margin:0;background:#fff;font:16px/1.6 Inter,system-ui,-apple-system,"Segoe UI",sans-serif;color:#04204b}main{max-width:1080px;margin:28px auto;padding:0 16px}figure{margin:0;border:1px solid #dde3ec;border-radius:14px;overflow:hidden}figcaption{padding:.7rem .9rem .9rem;font-size:.86rem;line-height:1.55;color:#4a5670;border-top:1px solid #e6eaf1}header{padding:.8rem .9rem .5rem;font-weight:600}${css}</style></head><body><main><figure class="iso-plate-page"><header>A run through the works: <span style="font-weight:400">one charge of iron, from the ore pile to the coil</span></header>${body}<figcaption>${cap}</figcaption></figure></main><script>${script.replace(/<\/script/g, '<\\/script')}</script></body></html>`);
const solids = R.solids.length; const { gzipSync } = await import('node:zlib'); const page = readFileSync(join(HERE, 'index.html')); console.log(`${machines.length} machines · ${R.items.length} items · ${solids} solids · ${(svg.match(/<path|<circle|<text/g) || []).length} shapes in the first picture · index ${(page.length / 1024).toFixed(0)} KB, gzip ${(gzipSync(page).length / 1024).toFixed(0)} KB · ${((Date.now() - t0) / 1000).toFixed(1)} s`);
A.auditOrExit(R, P);
