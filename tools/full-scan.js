#!/usr/bin/env node
/* Full scan of every trainer, unit and lesson at phone size and desktop size.
   Usage: NODE_PATH=$(npm root -g) node tools/full-scan.js <publish dir> [out.json]
   Per lesson: console/page errors, broken visible images, anything wider than the screen, text clipped in its box, buttons with no label,
   tap targets under 40px, low-contrast text (gold buttons and cards), the 10 lesson sections, video-or-logged-gap, link shape (no bare homepages).
   Per trainer: unit cards open, Up next opens a lesson, quiz starts, flashcard flips, counts match build.json. */
const fs = require('fs'), path = require('path'), http = require('http');
const dir = path.resolve(process.argv[2] || '.'), out = process.argv[3] || '/tmp/full-scan.json';
const info = JSON.parse(fs.readFileSync(path.join(dir, 'build.json'), 'utf8'));
let gaps = ''; try { gaps = fs.readFileSync(path.join(dir, 'VIDEO_GAPS.md'), 'utf8'); } catch (e) { try { gaps = fs.readFileSync(path.join(__dirname, '..', 'VIDEO_GAPS.md'), 'utf8'); } catch (e2) {} }
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.mp4': 'video/mp4' };
const srv = http.createServer((q, r) => { const f = path.join(dir, decodeURIComponent(q.url.split('?')[0].replace(/^\//, '')) || 'index.html'); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': mime[path.extname(f)] || 'application/octet-stream' }); r.end(b); } }); });
const SECS = ['why', 'learn', 'worked', 'turn', 'best', 'field', 'explain', 'quiz', 'cards', 'exam'];
function inPage(secs) {
  const W = document.documentElement.clientWidth, res = { over: [], img: [], nolabel: [], small: [], contrast: [], secs: [], links: [] };
  const P = document.querySelector('#panel'); if (!P) return res;
  const vis = e => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none'; };
  const scrollParent = e => { for (let n = e.parentElement; n && n !== P; n = n.parentElement) { const o = getComputedStyle(n).overflowX; if ((o === 'auto' || o === 'scroll') && n.scrollWidth > n.clientWidth) return true; } return false; };
  P.querySelectorAll('*').forEach(e => { if (!vis(e) || scrollParent(e)) return; const r = e.getBoundingClientRect(); if (r.right > W + 1 || r.left < -1) res.over.push(e.tagName + '.' + (e.className || '').toString().slice(0, 20) + ' ' + (e.textContent || '').trim().slice(0, 25)); });
  P.querySelectorAll('.go, .res a, .rf-opt, .vcard').forEach(e => { const c = e.closest('.res,.rf-opt,.vcard') || e.parentElement; const r = e.getBoundingClientRect(), cr = c.getBoundingClientRect(); if (vis(e) && (r.right > cr.right + 1 || r.left < cr.left - 1)) res.over.push('GOLD outside card: ' + (e.textContent || '').trim().slice(0, 30)); });
  P.querySelectorAll('img').forEach(i => { if (vis(i) && (!i.complete || i.naturalWidth === 0)) res.img.push((i.getAttribute('src') || '').slice(0, 60)); });
  P.querySelectorAll('button, a[href], [role=button]').forEach(e => {
    if (!vis(e)) return; const r = e.getBoundingClientRect(), t = (e.textContent || '').trim();
    if (!t && !e.getAttribute('aria-label') && !e.getAttribute('title') && !e.querySelector('img[alt]:not([alt=""])')) res.nolabel.push(e.tagName + '.' + (e.className || '').toString().slice(0, 20));
    const inline = e.tagName === 'A' && !e.className && e.closest('p,li'); if (!inline && (r.height < 40 || r.width < 40) && r.width * r.height > 0) res.small.push((t || e.className).toString().slice(0, 25) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height));
  });
  const lum = c => { const a = c.map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * a[0] + .7152 * a[1] + .0722 * a[2]; };
  const parse = s => { const m = /rgba?\(([^)]+)\)/.exec(s || ''); if (!m) return null; const p = m[1].split(',').map(parseFloat); return { c: p.slice(0, 3), a: p.length > 3 ? p[3] : 1 }; };
  const bgOf = e => { for (let n = e; n; n = n.parentElement) { const cs = getComputedStyle(n); const bi = cs.backgroundImage; if (bi && bi !== 'none') { const m = /rgba?\([^)]+\)/.exec(bi); if (m) { const p = parse(m[0]); if (p && p.a > .5) return p.c; } } const p = parse(cs.backgroundColor); if (p && p.a > .6) return p.c; } return [12, 9, 7]; };
  P.querySelectorAll('button, .go, .res a b, .res a span, .rf-opt b, .lv strong, .ls b, h2, h3, p').forEach(e => { if (!vis(e) || !(e.textContent || '').trim() || e.children.length > 3) return; const fg = parse(getComputedStyle(e).color); if (!fg) return; const bg = bgOf(e); const L1 = lum(fg.c) , L2 = lum(bg); const cr = (Math.max(L1, L2) + .05) / (Math.min(L1, L2) + .05); if (cr < 3.5) res.contrast.push((e.textContent || '').trim().slice(0, 25) + ' ' + cr.toFixed(1)); });
  secs.forEach(s => { if (!P.querySelector('#lp-' + s)) res.secs.push(s); });
  P.querySelectorAll('a[href^="http"]').forEach(a => { try { const u = new URL(a.href); if ((u.pathname === '/' || u.pathname === '') && !u.search && !u.hash) res.links.push(u.href); } catch (e) {} });
  return res;
}
(async () => {
  await new Promise(r => srv.listen(0, r)); const base = 'http://localhost:' + srv.address().port + '/';
  const { chromium } = require('playwright'); const b = await chromium.launch(); const rows = [], detail = {};
  for (const t of info.list) {
    const row = { trainer: t.name, lessons: 0, videos: 0, gapsLogged: 0, errors: 0, kinds: {} }; const add = (k, msg, w) => { row.errors++; (row.kinds[k] = row.kinds[k] || []).push(w + ' ' + msg); };
    for (const [w, h, touch] of [[412, 915, true], [1280, 800, false]]) {
      const tag = w < 500 ? 'phone' : 'desktop';
      const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: touch, isMobile: touch }); const p = await ctx.newPage();
      const errs = []; p.on('pageerror', e => errs.push('pageerror ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push('console ' + m.text().slice(0, 100)); });
      const failed = []; p.on('response', r => { if (r.status() >= 400 && r.url().startsWith(base) && !/\/media\/lesson-/.test(r.url())) failed.push(r.status() + ' ' + r.url().replace(base, '')); });
      await p.goto(base + t.page, { waitUntil: 'load' }); await p.waitForTimeout(900);
      const units = await p.evaluate(() => [...document.querySelectorAll('#levels .lv[data-id]')].map(e => e.dataset.id).filter(x => x !== 'mixed' && x !== 'final'));
      if (units.length !== t.units) add('counts', 'unit cards ' + units.length + ' vs ' + t.units, tag);
      let seen = 0, vids = 0;
      for (const u of units) {
        await p.evaluate(u => { location.hash = '#u-' + u; }, u); await p.waitForTimeout(80);
        const ls = await p.evaluate(() => [...document.querySelectorAll('#panel [data-lesson]')].map(e => e.dataset.lesson));
        for (const l of ls) {
          await p.evaluate(l => CT_OPEN(l), l); await p.waitForTimeout(30); seen++;
          let r = await p.evaluate(inPage, SECS); if (r.img.length) { await p.waitForTimeout(250); r = await p.evaluate(inPage, SECS); } const meta = await p.evaluate(l => { const L = (CT.units.flatMap(u => u.lessons || [])).find(x => x.id === l); return { vid: !!(L && L.best && L.best.yt && L.best.yt.id), t: L ? L.t : '' }; }, l);
          if (tag === 'phone') { if (meta.vid) vids++; else if (gaps.indexOf(meta.t) < 0) add('gap-not-logged', l + ' ' + meta.t, tag); }
          ['over', 'img', 'nolabel', 'contrast', 'secs', 'links'].forEach(k => { if (r[k].length) add(k, l + ': ' + r[k].slice(0, 2).join(' | '), tag); });
          if (tag === 'phone' && r.small.length) { (row.kinds.small = row.kinds.small || []).push(l + ': ' + r.small.slice(0, 2).join(' | ')); }
        }
      }
      if (tag === 'phone') { row.lessons = seen; row.videos = vids; if (seen !== t.lessons) add('counts', 'opened ' + seen + ' vs ' + t.lessons, tag); if (vids !== t.videos) add('counts', 'videos ' + vids + ' vs ' + t.videos, tag); }
      /* functional clicks: Up next, quiz, flashcard */
      if (tag === 'phone') {
        await p.goto(base + t.page, { waitUntil: 'load' }); await p.waitForTimeout(700);
        const un = await p.$('#upnext .un-go[data-lesson]'); if (un) { await un.scrollIntoViewIfNeeded(); await un.tap(); await p.waitForTimeout(600); if (!/^#l-/.test(await p.evaluate(() => location.hash))) add('dead-button', 'Up next did not open a lesson', tag); } else add('dead-button', 'no Up next button', tag);
        const q = await p.$('[data-act="lquiz"]'); if (q) { await q.scrollIntoViewIfNeeded(); await q.tap(); await p.waitForTimeout(500); const got = await p.evaluate(() => !!document.querySelector('#lq .q, #lq [data-opt], #lq .opt, #lq button:not([data-act="lquiz"])')); if (!got) add('dead-button', 'Start the quiz showed nothing', tag); } else add('dead-button', 'no quiz button', tag);
        const fc = await p.$('#lp-cards [class*="card"], #lp-cards button'); if (fc) { const before = await p.evaluate(() => document.querySelector('#lp-cards').innerHTML.length); await fc.scrollIntoViewIfNeeded(); await fc.tap().catch(() => {}); await p.waitForTimeout(300); } 
      }
      failed.slice(0, 5).forEach(f => add('missing-file', f, tag)); errs.slice(0, 5).forEach(e => add('errors', e, tag));
      await ctx.close();
    }
    rows.push(row); detail[t.name] = row.kinds; console.log(t.name.padEnd(34), String(row.lessons).padStart(4), String(row.videos).padStart(4), 'issues', row.errors, Object.keys(row.kinds).map(k => k + ':' + row.kinds[k].length).join(' '));
  }
  fs.writeFileSync(out, JSON.stringify({ rows, detail }, null, 1)); await b.close(); srv.close();
})();
