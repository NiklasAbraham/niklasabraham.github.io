// Which parts move, how far, and in how many pictures the machine has to lie so that still parts are never painted again: node layers.mjs <machine> [most pictures, 9]
// Measured on the flat build in the browser: the machine runs through its work and through the ends of its sliders. Writes machines/<machine>.layers.json, which build.mjs reads.
import { createRequire } from 'module'; import { execFileSync } from 'child_process'; import { writeFileSync } from 'fs'; import { dirname, join } from 'path'; import { fileURLToPath, pathToFileURL } from 'url';
const { chromium } = createRequire(process.env.HOME + '/code/Website/package.json')('playwright'), HERE = dirname(fileURLToPath(import.meta.url)), name = process.argv[2], most = +(process.argv[3] || 9);
execFileSync('node', [join(HERE, 'build.mjs'), name, '--flat'], { stdio: 'inherit' });
const b = await chromium.launch({ executablePath: process.env.HOME + '/.cache/ms-playwright/chromium-1228/chrome-linux64/chrome' }), p = await b.newPage({ viewport: { width: 1280, height: 1000 } }); p.on('pageerror', (e) => console.log('page error', e.message));
await p.goto(pathToFileURL(join(HERE, 'shots/.flat', name, 'index.html')).href); await p.waitForTimeout(400);
const r = await p.evaluate(([name, most]) => {
  const root = document.querySelector(`.stl-one[data-machine=${name}]`), f = root.figure, svg = root.querySelector('.si-stage svg'), items = [...svg.children].filter((e) => e.tagName !== 'defs'); f.loop?.stop();
  const times = new Map(), box = new Map(), mo = new MutationObserver(() => {}), own = (e) => { while (e && e.parentNode !== svg) e = e.parentNode; return e; };
  const grow = (e) => { const b = e.getBBox(); if (!b.width && !b.height) return; const o = box.get(e); box.set(e, o ? [Math.min(o[0], b.x), Math.min(o[1], b.y), Math.max(o[2], b.x + b.width), Math.max(o[3], b.y + b.height)] : [b.x, b.y, b.x + b.width, b.y + b.height]); };
  mo.observe(svg, { subtree: true, childList: true, attributes: true, characterData: true }); let steps = 0;
  const take = (count) => { const now = new Set(mo.takeRecords().map((m) => own(m.target)).filter(Boolean)); for (const e of now) { times.set(e, (times.get(e) || 0) + (count ? 1 : 0)); grow(e); } };
  items.forEach(grow); const run = (n, s) => { for (let i = 0; i < n; i++) { f.run(s); steps++; take(true); } };
  run(10, 0.1); const btns = [...root.querySelectorAll('button[data-c]')]; const seen = new Set(), look = () => seen.add((root.querySelector('.si-read')?.textContent || '').replace(/[\d.,]+/g, '#')); for (let n = 0; n < 5; n++) for (const q of btns) { if (q.disabled) continue; q.click(); take(false); for (let i = 0; i < 12; i++) { run(5 + n * 3, 0.35); look(); } } // several rounds: a second press goes on where the first one ended
  for (const q of root.querySelectorAll('input[data-c]')) for (const v of [q.min, q.max, q.defaultValue]) { f.set({ [q.dataset.c]: v }); f.run(0.1); take(false); run(12, 0.2); }
  const weigh = (e) => e.querySelectorAll('path,use,circle,text').length, hit = (a, c) => a[0] < c[2] + 1.5 && c[0] < a[2] + 1.5 && a[1] < c[3] + 1.5 && c[1] < a[3] + 1.5, moves = new Set(items.filter((e) => (times.get(e) || 0) > steps * 0.02)), first = moves.size; let lev, n;
  for (;;) { // a level per item: above everything it covers; even levels stand still, odd ones move
    lev = []; items.forEach((e, i) => { const d = moves.has(e) ? 1 : 0, c = box.get(e); let l = d; if (c) for (let j = 0; j < i; j++) { const q = box.get(items[j]); if (q && hit(c, q)) l = Math.max(l, lev[j] % 2 === d ? lev[j] : lev[j] + 1); } lev.push(l); });
    n = Math.max(...lev) + 1; if (n <= most) break; let low = null, w = Infinity; for (let l = 2; l < n; l += 2) { const s = items.reduce((a, e, i) => a + (lev[i] === l ? weigh(e) : 0), 0); if (s < w) { w = s; low = l; } } if (low === null) break; items.forEach((e, i) => { if (lev[i] === low) moves.add(e); }); // the lightest still picture joins the moving one below it
  }
  const used = [...new Set(lev)].sort((a, c) => a - c); lev = lev.map((l) => used.indexOf(l));
  return { seen: [...seen], lev, first, now: moves.size, steps, sum: used.map((l, k) => `${l % 2 ? 'moving' : 'still'} ${items.reduce((a, e, i) => a + (lev[i] === k ? weigh(e) : 0), 0)}`) };
}, [name, most]);
await b.close(); writeFileSync(join(HERE, 'machines', `${name}.layers.json`), JSON.stringify(r.lev)); console.log(`${name}: ${r.lev.length} items, ${r.first} move in ${r.steps} steps, ${r.now} painted with them; pictures and their shapes: ${r.sum.join(', ')}`);
console.log('states seen: ' + r.seen.join(' | ')); execFileSync('node', [join(HERE, 'build.mjs'), name], { stdio: 'inherit' });
