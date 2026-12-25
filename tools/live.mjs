// node tools/live.mjs — кадры движения: галстук, ремень, бабочка, сумка, украшение по времени (shots/live_*.jpg)
import { chromium } from 'playwright-core'; import fs from 'node:fs'; fs.mkdirSync('shots', { recursive: true });
const b = await chromium.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' });
const T = [60, 180, 340, 560, 900, 1600];
const run = async (name, id) => {
  const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage(); p.on('pageerror', (e) => console.log(name, e.message)); p.on('response', (r) => r.status() > 399 && console.log(r.status(), r.url()));
  await p.goto('http://localhost:5183/'); await p.waitForFunction(() => !document.documentElement.classList.contains('is-loading')); await p.waitForTimeout(2300);
  const h = p.locator('.hit[aria-label^="' + id + '"]'), out = async () => { const x = await h.boundingBox(); return x; };
  let q = await out(); for (let i = 0; i < 12 && (q.x > 1150 || q.x < 150); i++) { await p.mouse.move(700, 860); await p.mouse.wheel(0, q.x > 1150 ? 500 : -300); await p.waitForTimeout(900); q = await out(); }
  // первый заход прогревает снимки, второй снимаем
  await p.mouse.move(q.x + q.width / 2, q.y + 60); await p.waitForTimeout(900); await p.mouse.move(700, 880); await p.waitForTimeout(900);
  const clip = { x: Math.max(0, Math.min(1140, q.x + q.width / 2 - 150)), y: 190, width: 300, height: 650 }, cdp = await p.context().newCDPSession(p), fr = [];
  cdp.on('Page.screencastFrame', (f) => { fr.push([f.metadata.timestamp, f.data]); cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }); }); await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 80 });
  await p.waitForTimeout(150); const t0 = Date.now() / 1000; await p.mouse.move(q.x + q.width / 2, q.y + 60); await p.waitForTimeout(1750); await p.mouse.move(700, 880); await p.waitForTimeout(260); await cdp.send('Page.stopScreencast');
  const near = (ms) => fr.reduce((a, f) => (Math.abs(f[0] - t0 - ms / 1000) < Math.abs(a[0] - t0 - ms / 1000) ? f : a)); const im = [...T, 1950].map((m) => near(m)[1]);
  await p.setContent(`<body style="margin:0;display:flex;gap:6px;background:#f0f">${im.map((d) => `<div style="width:${clip.width}px;height:${clip.height}px;background:url(data:image/jpeg;base64,${d}) -${clip.x}px -${clip.y}px"></div>`).join('')}</body>`); await p.setViewportSize({ width: 306 * 7, height: 650 }); await p.screenshot({ path: `shots/live_${name}.jpg`, type: 'jpeg', quality: 82 }); console.log(name, fr.length, 'кадров'); await p.context().close();
};
const all = { tie: 'Бордовый галстук', belt: 'Коричневый ремень', bow: 'Чёрная бабочка', bag: 'Винный саквояж', case: 'Чёрный портфель', chain: 'Золотистые бусы', kosa: 'Ремень «Коса»' };
for (const g of [['tie', 'belt', 'bow'], ['bag', 'case', 'chain', 'kosa']]) await Promise.all(g.map((n) => run(n, all[n]).catch((e) => console.log(n, e.message.split('\n')[0]))));
await b.close();
