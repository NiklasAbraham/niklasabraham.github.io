// pictures of the chart figures from the staged page: node shot.mjs [kinds,comma] [width]; writes shots/<kind>_<width>.png
import { createRequire } from 'module'; const { chromium } = createRequire(process.env.HOME + '/code/Website/package.json')('playwright');
const ks = (process.argv[2] || 'phase,quench,flow,copper,race,cost').split(','), w = +(process.argv[3] || 1280), out = new URL('./shots/', import.meta.url).pathname;
const b = await chromium.launch({ executablePath: process.env.HOME + '/.cache/ms-playwright/chromium-1228/chrome-linux64/chrome' }), p = await b.newPage({ viewport: { width: w, height: 1000 }, deviceScaleFactor: w < 500 ? 2 : 1.5 });
p.on('pageerror', (e) => console.log('page error', e.message)); p.on('console', (m) => { if (m.type() === 'error') console.log('console', m.text()); });
await p.goto('http://127.0.0.1:4014/blog/2026/steel/', { waitUntil: 'load' }); await p.addStyleTag({ content: 'header.sticky-top,.fixed-top,nav{visibility:hidden!important}' });
for (const k of ks) { const e = p.locator('#st-' + k); await e.evaluate((x) => x.scrollIntoView({ block: 'center' })); await p.waitForTimeout(900); await e.screenshot({ path: out + `${k}_${w}.png` }); }
console.log('ok', ks.join(' '), w); await b.close();
