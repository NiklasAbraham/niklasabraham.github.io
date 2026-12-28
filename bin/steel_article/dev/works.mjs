// The drawn works in the page: node dev/works.mjs <width> [webkit] [still] -> shots/steel/wp_<width>_<id>.png, and the controls of the run (preview server on 4013)
import { createRequire } from 'module'; const q = createRequire(process.env.HOME + '/code/Website/package.json'); const pw = q('playwright');
const W = +process.argv[2], wk = process.argv.includes('webkit'), still = process.argv.includes('still'), out = process.env.HOME + '/code/NiklasOS/040_desk/shots/steel/';
const b = wk ? await pw.webkit.launch() : await pw.chromium.launch({ executablePath: process.env.HOME + '/.cache/ms-playwright/chromium-1228/chrome-linux64/chrome' });
const c = await b.newContext({ viewport: { width: W, height: 900 }, reducedMotion: still ? 'reduce' : 'no-preference', hasTouch: W < 500 }), p = await c.newPage(); const err = [];
p.on('pageerror', (e) => err.push(e.message)); p.on('console', (m) => m.type() === 'error' && err.push(m.text()));
await p.goto('http://127.0.0.1:4013/blog/2026/steel/', { waitUntil: 'load' });
const ids = await p.$$eval('[data-works]', (a) => a.map((x) => x.id)), tag = W + (wk ? 'w' : '') + (still ? 's' : '');
for (const id of ids) {
  const el = p.locator('#' + id); await el.scrollIntoViewIfNeeded(); await p.evaluate((i) => document.getElementById(i).scrollIntoView({ block: 'center' }), id); const t0 = Date.now();
  let ok = true; try { await p.waitForFunction((i) => document.querySelector('#' + i + ' .w-stage').classList.contains('ready'), id, { timeout: 25000 }); } catch { ok = false; }
  const ms = Date.now() - t0; await p.waitForTimeout(still ? 500 : 2500); await el.screenshot({ path: out + `wp_${tag}_${id}.png` });
  const ov = await p.evaluate((i) => { const f = document.getElementById(i), r = f.getBoundingClientRect(); return [...f.querySelectorAll('.w-labels > *, .w-steps > *, button')].filter((e) => { const q = e.getBoundingClientRect(); return q.width && getComputedStyle(e).visibility !== 'hidden' && +getComputedStyle(e).opacity > 0.1 && (q.left < r.left - 1 || q.right > r.right + 1); }).map((e) => e.textContent.slice(0, 30)); }, id);
  console.log(tag, id, ok ? 'ready' : 'NOT READY', ms + ' ms', ov.length ? 'outside: ' + ov.join(' | ') : '');
}
const run = p.locator('#works-run'); if (await run.count()) { await p.evaluate(() => document.getElementById('works-run').scrollIntoView({ block: 'center' })); const txt = () => run.locator('.w-text').innerText();
  const a = await txt(); await run.locator('.w-next').click(); await p.waitForTimeout(3500); const d = await txt(); await run.locator('.w-tick').nth(6).click(); await p.waitForTimeout(4500); const e = await txt(); await run.screenshot({ path: out + `wp_${tag}_run7.png` });
  await run.locator('.w-flow [data-v="gas"]').click(); await p.waitForTimeout(4000); await run.screenshot({ path: out + `wp_${tag}_gas.png` }); await run.locator('.w-flow button').first().click(); await p.waitForTimeout(500);
  await run.locator('.w-play').click(); const lab = await run.locator('.w-play').innerText(); await p.waitForTimeout(9000); await run.screenshot({ path: out + `wp_${tag}_play.png` }); await run.locator('.w-play').click();
  console.log('next:', a.slice(0, 40).replace(/\n/g, ' '), '->', d.slice(0, 40).replace(/\n/g, ' '), '-> tick 7:', e.slice(0, 40).replace(/\n/g, ' '), '| play button says', lab); }
console.log(tag, 'errors', err.length, err.slice(0, 5)); await b.close();
