#!/usr/bin/env node
/* REQUIRED before every republish of the pinned Master Trainer (manual or nightly).
   Usage: node tools/prerepublish-check.js <dir-that-will-be-published> [--media-only]
   1. Every media/vendor/ct-data file named in the pages and scripts exists in the publish dir (a missing book picture once left the S25 book with no pages).
   2. Phone path in touch-emulated Chromium at 412x915, 412x700, 360x640 and 915x412:
      home opens, Semester 1 book opens, contents are tappable, turn a page, pick a class, open a unit, open a lesson,
      swipe left = next lesson, swipe right = previous, up/down and diagonal drags do not move, a video card is tappable, no page errors.
   Exit code 1 on any failure. Needs `playwright` (preinstalled in the cloud container; NODE_PATH=$(npm root -g)). */
const fs = require('fs'), path = require('path'), http = require('http');
const dir = path.resolve(process.argv[2] || '.');
let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };

/* 1. referenced files exist */
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const files = walk(dir).map(f => path.relative(dir, f));
const text = files.filter(f => /\.(html|js|css)$/.test(f) && !f.startsWith('david/') && !f.startsWith('vendor/')).map(f => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n');
const refs = new Set((text.match(/media\/[A-Za-z0-9_\-./]+\.(?:jpg|jpeg|png|webp|mp4|svg|mp3)/g) || []));
const have = new Set(files);
const lessonImg = r => /^media\/lesson-/.test(r);           /* lesson pictures are optional and hidden when missing */
const missing = [...refs].filter(r => !have.has(r) && !lessonImg(r));
ok(missing.length === 0, 'all referenced media present (' + refs.size + ' refs)' + (missing.length ? ': missing ' + missing.slice(0, 12).join(', ') : ''));
['index.html', 'media/open-fa26.jpg', 'media/desk-phone.jpg', 'media/turn-fwd.mp4', 'ct-engine.js', 'ct.css'].forEach(f => ok(have.has(f), 'has ' + f));
if (process.argv.includes('--media-only')) process.exit(fails ? 1 : 0);

/* 2. phone path */
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.mp4': 'video/mp4' };
const srv = http.createServer((q, r) => { const f = path.join(dir, decodeURIComponent(q.url.split('?')[0].replace(/^\//, '')) || 'index.html'); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': mime[path.extname(f)] || 'application/octet-stream' }); r.end(b); } }); });
(async () => {
  await new Promise(res => srv.listen(0, res)); const base = 'http://localhost:' + srv.address().port + '/';
  const { chromium } = require('playwright'); const b = await chromium.launch();
  for (const [w, h] of [[412, 915], [412, 700], [360, 640], [915, 412]]) {
    const tag = w + 'x' + h + ' ';
    const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 }); const p = await ctx.newPage();
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    const hit = (sel) => p.evaluate(s => { const e = typeof s === 'string' ? document.querySelector(s) : s; if (!e) return false; e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); if (!r.width) return false; const t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return t === e || e.contains(t); }, sel);
    await p.goto(base + 'index.html', { waitUntil: 'load' }); await p.waitForTimeout(2200);
    const pt = await p.evaluate(() => { const e = [...document.querySelectorAll('.hs[data-k="fa26"]')].find(e => e.getBoundingClientRect().width > 0); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
    ok(!!pt, tag + 'home: Semester 1 book is on screen'); if (!pt) { await ctx.close(); continue; }
    await p.touchscreen.tap(pt.x, pt.y); await p.waitForTimeout(2800);
    const rd = await p.evaluate(() => { const r = document.getElementById('reader'); const bt = [...r.querySelectorAll('button')].filter(e => /Python|Math|Business|Ethics|Writing/.test(e.textContent)); return { show: r.classList.contains('show') && r.classList.contains('in'), n: bt.length, tap: bt.map(e => { const q = e.getBoundingClientRect(), t = document.elementFromPoint(q.x + q.width / 2, q.y + q.height / 2); return t === e || e.contains(t); }) }; });
    ok(rd.show && rd.n === 5 && rd.tap.every(Boolean), tag + 'book opens with 5 tappable contents rows');
    const bookImg = await p.evaluate(() => { const i = document.getElementById('rBook'); return i && i.complete && i.naturalWidth > 0; }); ok(bookImg, tag + 'book picture loaded');
    const t0 = await p.evaluate(() => document.getElementById('reader').innerText.slice(0, 80));
    const nx = await p.evaluate(() => { const r = document.getElementById('rNext').getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }); await p.touchscreen.tap(nx.x, nx.y); await p.waitForTimeout(1600);
    const t1 = await p.evaluate(() => document.getElementById('reader').innerText.slice(0, 80)); ok(t0 !== t1, tag + 'turn the page works (' + t1.replace(/\n/g, ' ').slice(0, 30) + ')');
    /* straight to a class page (the book rows link there); then unit, lesson, swipe, video */
    await p.goto(base + 'cop1047c.html', { waitUntil: 'load' }); await p.waitForTimeout(900);
    const u = await p.$('.lv[data-id]'); ok(!!u && await hit('.lv[data-id]'), tag + 'class page: unit card tappable');
    await p.tap('.lv[data-id]'); await p.waitForTimeout(700);
    ok(await hit('#panel [data-lesson]'), tag + 'unit opens, lessons tappable');
    await p.tap('#panel [data-lesson]'); await p.waitForTimeout(900);
    const h0 = await p.evaluate(() => location.hash); ok(/^#l-/.test(h0), tag + 'lesson opens (' + h0 + ')');
    const c = await ctx.newCDPSession(p);
    const swipe = async (dx, dy) => { const x = w / 2, y = Math.round(h * .5); await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); for (let i = 1; i <= 8; i++) await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x + dx * i / 8, y: y + dy * i / 8 }] }); await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await p.waitForTimeout(600); };
    await swipe(-200, 0); const h1 = await p.evaluate(() => location.hash); ok(h1 !== h0, tag + 'swipe left -> next lesson (' + h1 + ')');
    await swipe(200, 0); ok(await p.evaluate(() => location.hash) === h0, tag + 'swipe right -> previous lesson');
    await swipe(-10, -200); await swipe(-100, 60); ok(await p.evaluate(() => location.hash) === h0, tag + 'vertical and diagonal drags do not change lesson');
    /* a lesson with a video card */
    const vid = await p.evaluate(() => { const ids = (window.CT && CT.units || []).flatMap(u => u.lessons || []).filter(L => L.best && L.best.yt).map(L => L.id); return ids[0] || null; });
    if (vid) { await p.evaluate(id => CT_OPEN(id), vid); await p.waitForTimeout(800); const v = await p.evaluate(() => { const e = document.querySelector('.vcard, [data-vid-box] a, .vid-stage'); if (!e) return null; e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); const t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return { ok: t === e || e.contains(t), href: e.getAttribute('href') || '' }; }); ok(!!v && v.ok, tag + 'video card tappable' + (v && v.href ? ' (opens ' + v.href.slice(0, 40) + ')' : '')); }
    else ok(false, tag + 'no lesson with a video found to test');
    ok(errs.length === 0, tag + 'no page errors' + (errs.length ? ': ' + errs[0] : ''));
    await ctx.close();
  }
  await b.close(); srv.close();
  console.log(fails ? '\n' + fails + ' CHECK(S) FAILED: do not republish.' : '\nAll checks passed.'); process.exit(fails ? 1 : 0);
})();
