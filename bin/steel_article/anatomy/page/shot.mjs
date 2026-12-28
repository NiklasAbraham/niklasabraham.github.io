// pictures of figures on the staged page: node shot.mjs <id,id> [width] [seconds]; writes page/shots/<id>_<width>.png, reports errors and how much is wider than the page
import { createRequire } from 'module'; import { mkdirSync } from 'fs'; const { chromium } = createRequire(process.env.HOME + '/code/Website/package.json')('playwright');
const ids = process.argv[2].split(','), w = +(process.argv[3] || 1280), sec = +(process.argv[4] || 3), out = new URL('./shots/', import.meta.url).pathname; mkdirSync(out, { recursive: true });
const b = await chromium.launch({ executablePath: process.env.HOME + '/.cache/ms-playwright/chromium-1228/chrome-linux64/chrome' }), p = await b.newPage({ viewport: { width: w, height: 1100 }, deviceScaleFactor: w < 500 ? 2 : 1.5 });
p.on('pageerror', (e) => console.log('page error', e.message)); p.on('console', (m) => { if (m.type() === 'error') console.log('console', m.text()); });
await p.goto('http://127.0.0.1:4014/blog/2026/steel/', { waitUntil: 'load' }); await p.addStyleTag({ content: 'header.sticky-top,.fixed-top,nav{visibility:hidden!important}' });
for (const k of ids) { const e = p.locator('#' + k); await e.evaluate((x) => x.scrollIntoView({ block: 'center' })); await p.waitForTimeout(1200); await e.evaluate((x) => x.scrollIntoView({ block: 'center' })); await p.waitForTimeout(sec * 1000); await e.screenshot({ path: out + `${k}_${w}.png` }); }
console.log('page', w, 'over by', await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)); await b.close();
