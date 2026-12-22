// Measures the height of every finished figure at the usual window widths and writes the table into assets/js/tbm-figs.js, which keeps that
// much room free until a figure is drawn. Run it again when figures, captions or controls change:
//   node bin/tbm_article/dev/heights.mjs http://127.0.0.1:4011/blog/2026/tunnel-boring-machine/
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path';
const { chromium } = createRequire(process.env.HOME + '/code/Website/node_modules/')('playwright'), url = process.argv[2], F = path.resolve(import.meta.dirname, '../../../assets/js/tbm-figs.js');
const b = await chromium.launch({ executablePath: process.env.HOME + '/.cache/ms-playwright/chromium-1228/chrome-linux64/chrome', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--disable-gl-drawing-for-tests'] }), H = {};
for (const w of [390, 768, 1024, 1440, 1920]) {
  const p = await b.newPage({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' }); await p.goto(url, { waitUntil: 'load' }); await p.waitForTimeout(1000);
  const n = await p.$$eval('figure[data-tb]', (f) => f.length); for (let i = 0; i < n; i++) { await p.evaluate((i) => document.querySelectorAll('figure[data-tb]')[i].scrollIntoView(), i); await p.waitForFunction((i) => document.querySelectorAll('figure[data-tb]')[i].dataset.done, i, { timeout: 90000 }); }
  await p.waitForTimeout(500); for (const [k, cw, h] of await p.$$eval('figure[data-tb]', (f) => f.map((x) => [x.dataset.tb, x.clientWidth, Math.round(x.getBoundingClientRect().height)]))) (H[k] ||= []).push([cw, h]);
  await p.close(); console.log(w, n);
}
for (const k in H) H[k] = H[k].sort((x, y) => x[0] - y[0]).filter((q, i, a) => !i || q[0] !== a[i - 1][0]);
fs.writeFileSync(F, fs.readFileSync(F, 'utf8').replace(/\/\*heights\*\/[\s\S]*?\/\*end\*\//, () => '/*heights*/' + JSON.stringify(H) + '/*end*/')); await b.close();
