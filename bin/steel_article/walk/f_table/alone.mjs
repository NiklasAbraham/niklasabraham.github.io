// One machine on its own: node alone.mjs <file> [u] → shots/alone_<file>.html. The start for the single figures of the article.
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { k, A } from './bench.mjs';
import { geo, bound } from './geo.mjs';
import { CAMERA, HOUSE_CSS, heat, heatTones } from '../../anatomy/house.mjs';
const HERE = dirname(fileURLToPath(import.meta.url));
// machine file, progress u of its motion, seconds of idle motion → { svg, R, b }; P = projection, s = drawing units per metre
export async function alone(file, u = 0.6, { P, at = [0, 0, 0], s = 4, run = 3, opt = {} }) {
  const { machine } = await import(`./machines/${file}.mjs`), g = geo(P), R = A.recorder(P), b = machine(P, at, s, { R, st: 0, ...opt }), now = {};
  A.settle(R, P, { step: 1, tolerance: 0.5, least: 2.5 }); R.items.sort((p, q) => p.key - q.key);
  const sink = { html: (n, h) => ((now[n] ??= {}).html = h), move: (n, v) => ((now[n] ??= {}).move = v), attr: () => {} };
  b.drive?.(bound(g, at, s, b.id, b.args, sink, heat, heatTones), { u, all: Array(9).fill(1), run, on: 1, at: 0 });
  const svg = R.items.map((it) => { const l = it.live && now[it.live]; return `<g class="it"${l?.move ? ` transform="translate(${l.move.join(' ')})"` : ''}>${it.svg}${l?.html ?? ''}</g>`; }).join('');
  return { svg, R, b };
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [file, u = 0.6] = process.argv.slice(2), P = { origin: [0, 0], scale: 1.6, azimuth: CAMERA.azimuth, elevation: CAMERA.elevation }, { svg } = await alone(file, +u, { P });
  const n = [...svg.matchAll(/M(-?[\d.]+) (-?[\d.]+)/g)].map((m) => [+m[1], +m[2]]).filter(([x, y]) => Math.abs(x) + Math.abs(y) > 25), X = n.map((p) => p[0]), Y = n.map((p) => p[1]), box = [Math.min(...X) - 30, Math.min(...Y) - 40, Math.max(...X) - Math.min(...X) + 60, Math.max(...Y) - Math.min(...Y) + 80].map((v) => v.toFixed(0));
  const { readFileSync } = await import('node:fs'), css = k.ISO_CSS + HOUSE_CSS + readFileSync(join(HERE, 'sf.css'), 'utf8').replace(/\.sf /g, '.stl-iso ');
  writeFileSync(join(HERE, 'shots', `alone_${file}.html`), `<!doctype html><meta charset="utf-8"><style>${css}body{margin:0;background:#fff}</style><div class="iso stl-iso sf"><div class="iso-plate"><svg class="iso-svg" style="width:900px;height:600px" viewBox="${box.join(' ')}">${svg}</svg></div></div>`);
}
