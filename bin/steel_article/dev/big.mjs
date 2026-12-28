import { createRequire } from 'module'; const q = createRequire(process.env.HOME + '/code/Website/package.json'); const { chromium } = q('playwright'); const out = process.env.HOME + '/code/NiklasOS/040_desk/shots/steel/';
const b = await chromium.launch({ executablePath: process.env.HOME + '/.cache/ms-playwright/chromium-1228/chrome-linux64/chrome' });
for (const [w, h] of [[1440, 900], [390, 844]]) { const p = await b.newPage({ viewport: { width: w, height: h } }); const err = []; p.on('pageerror', (e) => err.push(e.message));
  await p.goto('http://127.0.0.1:4013/blog/2026/steel/', { waitUntil: 'load' }); await p.evaluate(() => document.getElementById('works-run').scrollIntoView({ block: 'center' })); await p.waitForFunction(() => document.querySelector('#works-run .w-stage').classList.contains('ready'));
  await p.locator('#works-run .w-tick').nth(3).click(); await p.waitForTimeout(3500); await p.locator('#works-run .w-big').click(); await p.waitForTimeout(2500); await p.screenshot({ path: out + `big_${w}.png` });
  await p.locator('#works-run .w-next').click(); await p.waitForTimeout(4000); await p.screenshot({ path: out + `big_${w}_5.png` });
  const m = await p.evaluate(() => { const r = document.getElementById('works-run').getBoundingClientRect(), t = document.querySelector('#works-run .w-text').getBoundingClientRect(); return [r.width, r.height, Math.round(t.bottom), innerHeight]; });
  await p.keyboard.press('Escape'); await p.waitForTimeout(1500); console.log(w, 'big', m, 'closed', await p.evaluate(() => !document.querySelector('.big') && getComputedStyle(document.documentElement).overflow), err); await p.locator('#works-run').screenshot({ path: out + `big_${w}_closed.png` }); await p.close(); }
await b.close();
