// Headless check of the coffee post: console errors, failed requests, horizontal overflow, one screenshot per figure.
//   node bin/coffee_article/shots.mjs [url] [--phone]
import { createRequire } from 'module';
const require = createRequire(process.env.HOME + '/code/Website/node_modules/');
const { chromium } = require('playwright');
const url = process.argv.find((a) => a.startsWith('http')) || 'http://127.0.0.1:4011/blog/2026/coffee/';
const phone = process.argv.includes('--phone');
const out = process.env.HOME + '/code/NiklasOS/040_desk/shots/coffee/';
const b = await chromium.launch({ executablePath: process.env.HOME + '/.cache/ms-playwright/chromium-1228/chrome-linux64/chrome', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: phone ? { width: 390, height: 844 } : { width: 1280, height: 900 }, deviceScaleFactor: 1 });
const errs = [];
p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
p.on('pageerror', (e) => errs.push('pageerror ' + e.message));
p.on('requestfailed', (r) => errs.push('failed ' + r.url()));
await p.goto(url, { waitUntil: 'networkidle' });
const figs = await p.$$('figure.concept, figure.cf-img, figure[data-cf]');
let i = 0;
for (const f of figs) {
  i++;
  await f.scrollIntoViewIfNeeded(); await p.waitForTimeout(1800);
  await f.scrollIntoViewIfNeeded(); await p.waitForTimeout(phone ? 1500 : 2500);
  const id = await f.evaluate((e) => e.dataset.cf || e.dataset.anat || e.id || (e.querySelector('img')?.src.split('/').pop()) || 'fig');
  try { await f.screenshot({ path: `${out}${phone ? 'ph_' : ''}${String(i).padStart(2, '0')}_${id}.png`, timeout: 20000 }); } catch (e) { errs.push('shot ' + id + ' ' + e.message.split('\n')[0]); }
}
const ov = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
const bad = await p.evaluate(() => [...document.querySelectorAll('.bx-err, .concept-error')].map((e) => e.textContent));
console.log(JSON.stringify({ figs: figs.length, overflow: ov, errs, bad }, null, 1));
await b.close();
