// node tools/shot.mjs review | film : screenshots through the page's own __seek()
import { createRequire } from 'module';
import { mkdirSync } from 'fs';
const require = createRequire(process.env.HOME + '/code/Website/node_modules/');
const { chromium } = require('playwright');
const root = new URL('..', import.meta.url).pathname;
const mode = process.argv[2] || 'review';
const args = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--allow-file-access-from-files'];
const b = await chromium.launch({ executablePath: process.env.HOME + '/.cache/ms-playwright/chromium-1228/chrome-linux64/chrome', args });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
const errors = [];
p.on('pageerror', (e) => errors.push(e.message)); p.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
await p.goto('file://' + root + 'index.html?film');
if (mode === 'ui') await p.goto('file://' + root + 'index.html');
const items = await p.evaluate(() => { let t = 0; return WALK.flatMap((s, i) => s.media.map((m, j) => { const o = { i, j, t, show: m.show }; t += m.show; return o; })); });
if (mode === 'ui') {
  mkdirSync(root + 'cache/ui', { recursive: true });
  const st = () => p.evaluate(() => [document.querySelector('.wk-cap h3').textContent, document.querySelector('[data-a=play]').textContent, document.querySelector('video.on')?.currentTime ?? null, document.querySelector('.wk-bar i').style.width]);
  await p.waitForTimeout(800); console.log('load', await st());
  await p.click('[data-a=play]'); await p.waitForTimeout(2500); console.log('playing', await st());
  await p.click('[data-a=play]'); console.log('paused', await st());
  await p.click('.wk-chapters button:nth-child(5)'); console.log('jump 5', await st());
  await p.focus('#walk'); await p.keyboard.press('ArrowRight'); console.log('key right', await st());
  await p.keyboard.press('ArrowLeft'); await p.keyboard.press('ArrowLeft'); console.log('key left x2', await st());
  await p.keyboard.press('End'); await p.keyboard.press(' '); await p.waitForTimeout(600); console.log('end+space', await st());
  await p.screenshot({ path: root + 'cache/ui/desk.png', fullPage: true });
  const m = await b.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2, reducedMotion: 'reduce' });
  m.on('pageerror', (e) => errors.push(e.message));
  await m.goto('file://' + root + 'index.html'); await m.waitForTimeout(800);
  await m.tap('.wk-chapters button:nth-child(4)'); await m.waitForTimeout(800);
  console.log('phone', await m.evaluate(() => [document.documentElement.scrollWidth, document.querySelector('.wk-cap h3').textContent, document.querySelector('[data-a=play]').textContent]));
  await m.screenshot({ path: root + 'cache/ui/phone.png', fullPage: true });
  await m.tap('.wk-chapters button:nth-child(2)'); await m.tap('[data-a=next]'); await m.waitForTimeout(500);
  console.log('phone next', await m.evaluate(() => document.querySelector('.wk-cap h3').textContent));
  await m.screenshot({ path: root + 'cache/ui/phone2.png', fullPage: true });
} else if (mode === 'review') {
  mkdirSync(root + 'cache/review', { recursive: true });
  for (const it of items) { await p.evaluate((T) => window.__seek(T), it.t + it.show * 0.6); await p.waitForTimeout(80); await p.screenshot({ path: `${root}cache/review/${String(it.i + 1).padStart(2, '0')}_${it.j}.jpg`, quality: 85 }); }
} else {
  mkdirSync(root + 'cache/frames', { recursive: true });
  const len = await p.evaluate(() => window.__len), fps = 10;
  for (let n = 0; n < Math.round(len * fps); n++) { await p.evaluate((T) => window.__seek(T), n / fps); await p.screenshot({ path: `${root}cache/frames/${String(n).padStart(5, '0')}.jpg`, quality: 90 }); if (n % 100 === 0) console.log(n, '/', Math.round(len * fps)); }
  console.log('seconds', len);
}
console.log('errors', errors.slice(0, 5));
await b.close();
