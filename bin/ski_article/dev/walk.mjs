// Whole post in tiles: node dev/walk.mjs <width> <tile height> -> shots/skipost/walk_<width>_NN.png (preview server on 4015)
import { createRequire } from 'module'; const q = createRequire(process.env.HOME + '/code/Website/package.json'); const { chromium } = q('playwright');
const W = +process.argv[2], T = +process.argv[3], out = process.env.HOME + '/code/NiklasOS/040_desk/shots/' + (process.env.SHOTS || 'skipost') + '/';
const b = await chromium.launch({ executablePath: process.env.HOME + '/.cache/ms-playwright/chromium-1228/chrome-linux64/chrome' }), p = await b.newPage({ viewport: { width: W, height: T } }); const err = []; p.on('pageerror', (e) => err.push(e.message)); p.on('console', (m) => m.type() === 'error' && err.push(m.text()));
await p.goto('http://127.0.0.1:' + (process.env.PORT || 4015) + '/blog/2026/skiing/', { waitUntil: 'load' }); await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } });
await p.waitForTimeout(1200); const H = await p.evaluate(() => document.querySelector('#sources').getBoundingClientRect().top + scrollY + 1500); let n = 0;
for (let y = 0; y < H; y += T, n++) { await p.evaluate((v) => scrollTo(0, v), y); await p.waitForTimeout(350); await p.screenshot({ path: out + `walk_${W}_${String(n).padStart(2, '0')}.png` }); }
console.log(W, n, 'tiles', H, err.slice(0, 5)); await b.close();
