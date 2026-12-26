// Headless check of figures: console errors, overflow, a screenshot per figure and state. One browser, one tab.
//   node bin/steel_article/dev/shot.mjs d3:machine,biz:suppliers [--phone] [--port 4021] [--js "code run in the page before a second shot"] [--wait ms]
//   node bin/steel_article/dev/shot.mjs --url http://…/blog/2026/tunnel-boring-machine/ --only d3-machine,biz-share   (built page)
// Shots: ~/code/NiklasOS/040_desk/shots/steel/<prefix><kind>[_2].png. Serves the repository itself on --port.
import { createRequire } from 'module'; import http from 'http'; import fs from 'fs'; import path from 'path';
const { chromium } = createRequire(process.env.HOME + '/code/Website/node_modules/')('playwright');
const a = process.argv.slice(2), opt = (n, d) => { const i = a.indexOf('--' + n); return i < 0 ? d : a[i + 1]; };
const phone = a.includes('--phone'), port = +opt('port', 4021), wait = +opt('wait', 1500), js = opt('js'), only = opt('only')?.split(',');
const root = path.resolve(import.meta.dirname, '../../..'), MIME = { js: 'text/javascript', mjs: 'text/javascript', css: 'text/css', html: 'text/html', json: 'application/json', svg: 'image/svg+xml', glb: 'model/gltf-binary', webp: 'image/webp', png: 'image/png' };
let url = opt('url'), srv;
if (!url) {
  srv = http.createServer((q, r) => { if (q.url === '/favicon.ico') { r.writeHead(204); return r.end(); } const f = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname)); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': MIME[f.split('.').pop()] || 'application/octet-stream' }); r.end(b); }); }).listen(port, '127.0.0.1');
  url = `http://127.0.0.1:${port}/bin/steel_article/dev/index.html?k=${a[0]}`;
}
const out = process.env.HOME + '/code/NiklasOS/040_desk/shots/steel/'; fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ executablePath: process.env.HOME + '/.cache/ms-playwright/chromium-1228/chrome-linux64/chrome', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: phone ? { width: 390, height: 844 } : { width: 1280, height: 1000 } });
const errs = []; p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); }); p.on('pageerror', (e) => errs.push('pageerror ' + e.message)); p.on('requestfailed', (r) => errs.push('failed ' + r.url()));
p.on('response', (r) => { if (r.status() >= 400) errs.push(r.status() + ' ' + r.url()); });
await p.goto(url, { waitUntil: 'load' });
const ids = (await p.$$eval('figure[data-st]', (f) => f.map((x) => x.id))).filter((i) => !only || only.includes(i));
const pre = phone ? 'ph_' : '';
for (const id of ids) {
  const put = () => p.evaluate((i) => document.getElementById(i).scrollIntoView({ block: 'start' }), id);
  await put(); await p.waitForTimeout(wait); await put(); await p.waitForTimeout(300);
  const snap = async (n) => { const r = await p.evaluate((i) => { const q = document.getElementById(i).getBoundingClientRect(); return { x: Math.max(0, q.x), y: Math.max(0, q.y), width: Math.min(innerWidth, q.width), height: q.height }; }, id);
    const vh = p.viewportSize().height; if (r.height + r.y > vh) { await p.setViewportSize({ width: p.viewportSize().width, height: Math.min(2600, Math.ceil(r.height + r.y + 10)) }); await p.waitForTimeout(500); await put(); }
    const q = await p.evaluate((i) => { const z = document.getElementById(i).getBoundingClientRect(); return { x: Math.max(0, z.x), y: Math.max(0, z.y), width: z.width, height: z.height }; }, id);
    try { await p.screenshot({ path: `${out}${pre}${id}${n}.png`, clip: q, timeout: 25000 }); } catch (e) { errs.push('shot ' + id + ' ' + e.message.split('\n')[0]); } };
  await snap('');
  if (js) { await p.evaluate(js); await p.waitForTimeout(wait); await snap('_2'); }
}
const ov = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth), bad = await p.$$eval('.bx-err', (e) => e.map((x) => x.textContent));
console.log(JSON.stringify({ figs: ids, overflow: ov, errs, bad })); await b.close(); srv?.close(); process.exit(errs.length || bad.length || ov > 0 ? 1 : 0);
