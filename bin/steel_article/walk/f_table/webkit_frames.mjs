// where the time goes in WebKit: single frames of the overview and of two flights
import { createRequire } from 'node:module'; import { dirname, join } from 'node:path'; import { fileURLToPath } from 'node:url';
const { webkit } = createRequire(process.env.HOME + '/code/Website/')('playwright'), HERE = dirname(fileURLToPath(import.meta.url));
const b = await webkit.launch({ executablePath: process.env.HOME + '/.cache/ms-playwright/webkit-2311/pw_run.sh' }), p = await b.newPage({ viewport: { width: 1280, height: 1000 } });
await p.goto('file://' + join(HERE, 'index.html')); await p.waitForTimeout(1000);
const frames = (ms, pre = '') => p.evaluate(([ms, pre]) => new Promise((r) => { eval(pre); const d = []; let l = performance.now(); const t0 = l, f = (n) => { d.push(Math.round(n - l)); l = n; n - t0 < ms ? requestAnimationFrame(f) : r(d); }; requestAnimationFrame(f); }), [ms, pre]);
const T = "const s=document.querySelector('.sf').steelTable;", mean = (d) => (d.reduce((a, c) => a + c, 0) / d.length).toFixed(0) + ' ms a frame';
console.log('table, first 3 s', (await frames(3000)).join(' ')); console.log('table, after that', mean(await frames(1500)));
console.log('flight to 3', (await frames(6000, T + 's.go(2)')).slice(0, 60).join(' ')); console.log('flight to 5', (await frames(6000, T + 's.go(4)')).slice(0, 60).join(' ')); await b.close();
