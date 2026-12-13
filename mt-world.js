/* Jewlz World · trainer progress panel (11/29/2026).
   Loaded by cc-skin.js into every class trainer. Replaces the old planet-world layer:
   no scenes, no animation loop, no sounds. It shows a plain panel with the class name,
   your progress, a Continue button to the next unfinished unit, Back to Study, and a row
   of clickable units. It also saves each trainer's progress to localStorage 'mt.units',
   which is how the Study desk (index.html) knows your percentages.
   It only reads each trainer's own saved progress. Trainer content and logic are untouched. */
(function () {
  'use strict';
  var host = document.querySelector('script[src$="cc-skin.js"][data-id]');
  var ID = host && host.dataset.id;
  var CLASSES = {
    fde:      { color: '#F0C75E', name: 'FDE Lab',        code: 'Forward Deployed Engineer', unit: 'lesson',      done: 'passed' },
    python:   { color: '#E39A7F', name: 'Intro to Python', code: 'COP 1047C · Fall 2026',   unit: 'unit',        done: 'mastered (100%)' },
    math:     { color: '#E8A33D', name: 'Math Placement', code: 'Placement test prep',      unit: 'unit',        done: 'test-ready' },
    business: { color: '#4CC9A0', name: 'AI in Business', code: 'GEB 1432 · Fall 2026',   unit: 'unit',        done: 'mastered (100%)' },
    ethics:   { color: '#74A9F0', name: 'Ethics Octagon', code: 'PHI 2680 · Fall 2026',     unit: 'unit',        done: 'mastered (100%)' },
    english:  { color: '#B08AE8', name: 'Writing Room',   code: 'ENC 1101 · English Comp',  unit: 'unit',        done: 'mastered (100%)' }
  };
  /* a class whose trainer moved onto the ct engine (python, math, ethics, business): use the engine's own unit list and clicks */
  if (CLASSES[ID] && window.CT && window.CT.id === ID) CLASSES[ID].ct = true;
  /* class trainers built on ct-engine.js (Semesters 2–6) describe themselves in window.CT */
  if (!CLASSES[ID] && window.CT && window.CT.id === ID) {
    var JW = { '#ff4fb0': '#E39A7F', '#ff9e45': '#E8A33D', '#2fe6c8': '#4CC9A0', '#6fc3ff': '#74A9F0', '#b48cff': '#B08AE8', '#ffd25a': '#F0C75E', '#e84bff': '#C98AE0', '#4f7bff': '#7F9CE8', '#9df7ff': '#8FD3CF', '#ff6b6b': '#E0605A' };
    CLASSES[ID] = { color: JW[String(window.CT.color).toLowerCase()] || window.CT.color, name: window.CT.name, code: window.CT.code + ' · ' + window.CT.term, unit: 'unit', done: 'mastered (100%)', ct: true };
  }
  var C = CLASSES[ID]; if (!C) return;
  /* deadlines (jw-deadlines.js): the soonest open one pulls Up next toward the units it needs */
  if (!window.JW_DEADLINES) { var ds = document.createElement('script'); ds.src = 'jw-deadlines.js'; ds.onload = function () { if (typeof paint === 'function') paint(); }; document.head.appendChild(ds); }
  var DAYMS = 864e5, WDN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  function dDays(str) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str || ''); if (!m) return null; var n = new Date(), t = new Date(n.getFullYear(), n.getMonth(), n.getDate()); return Math.round((new Date(+m[1], +m[2] - 1, +m[3]) - t) / DAYMS); }
  function dueLabel(x) { var n = dDays(x.d); if (x.end && n > 0) return 'starts ' + (n === 1 ? 'tomorrow' : 'in ' + n + ' days'); if (x.tba) return 'by ' + x.d.slice(5).replace('-', '/'); if (n <= 0) return x.end && dDays(x.end) >= 0 && n < 0 ? 'this week' : n < 0 ? 'overdue' : 'today'; if (n === 1) return 'tomorrow'; var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(x.d), dt = new Date(+m[1], +m[2] - 1, +m[3]); return n < 7 ? WDN[dt.getDay()] : (dt.getMonth() + 1) + '/' + dt.getDate(); }
  function dueWord(x) { var l = dueLabel(x); return /^(starts|this week|overdue|by )/.test(l) ? l : 'due ' + l; }
  /* open deadlines for this class that point at trainer units, soonest first, inside the next 3 weeks */
  function classDues() {
    var L = window.JW_DEADLINES; if (!Array.isArray(L)) return [];
    var done = get('mt.due.done', {}) || {};
    return L.filter(function (x) { if (!x || x.c !== ID || !x.units || !x.units.length || done[x.id] || x.nodate) return false; var e = dDays(x.end || x.d); return e !== null && e >= -2 && dDays(x.d) <= 21; })
      .sort(function (a, b) { return dDays(a.d) - dDays(b.d); });
  }
  function get(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
  function setLS(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* ---------- read each trainer's own progress (unchanged logic) ---------- */
  function units() {
    try {
      if (C.ct && typeof window.CT_UNITS === 'function') return window.CT_UNITS();
      if (ID === 'python') { var D = typeof DATA !== 'undefined' ? DATA : null; if (!D || !D.levels) return [];
        var s = get('pot.solved', {}), w = get('pot.wsolved', {});
        return D.levels.map(function (l) { var d = 0, n = 0; (l.practice || []).forEach(function (p) { n++; if (s[p.id]) d++; }); (l.write || []).forEach(function (x) { n++; if (w[x.id]) d++; });
          return { key: 'level-' + l.num, label: 'Level ' + l.num, title: l.title, frac: n ? d / n : 0, go: { h: '#level-' + l.num } }; }); }
      if (ID === 'math') { var M = typeof CONTENT !== 'undefined' ? CONTENT : null; if (!M || !M.units) return [];
        var u = (get('mpt.v1', {}) || {}).u || {};
        return M.units.map(function (x) { var r = (u[x.id] && u[x.id].r) || '', ones = (r.match(/1/g) || []).length, ready = r.length >= 10 && ones >= 8;
          return { key: x.id, label: 'Unit ' + x.n, title: x.title, frac: ready ? 1 : Math.min(.9, ones / 8), go: { h: '#u-' + x.id } }; }); }
      if (ID === 'business') { var B = window.TRAINER_DATA; if (!B || !B.chapters) return [];
        var q = (get('geb1432-trainer-v1', {}) || {}).q || {};
        return B.chapters.map(function (ch) { var ids = (ch.quiz || []).concat(ch.practice || []).map(function (z) { return z.id; }), d = ids.filter(function (i) { return q[i] && q[i].ok; }).length;
          return { key: ch.id, label: 'Ch ' + ch.num, title: ch.short, frac: ids.length ? d / ids.length : 0, go: { set: { k: 'geb1432-trainer-v1', f: 'level', v: ch.id } } }; }); }
      if (ID === 'ethics') { var F = typeof FIGHTERS !== 'undefined' ? FIGHTERS : null; if (!F) return [];
        var an = (get('phi2680-octagon-v1', {}) || {}).answers || {};
        return F.filter(function (f) { return f.status !== 'preview'; }).map(function (f) { var ids = (f.quiz || []).map(function (z) { return z.id; }), d = ids.filter(function (i) { return an[i] && an[i].last === 1; }).length;
          return { key: f.id, label: f.name, title: f.status === 'covered' ? 'Covered in class' : 'Bonus', frac: ids.length ? d / ids.length : 0, go: { h: '#f-' + f.id } }; }); }
      if (ID === 'english') { var btns = [].slice.call(document.querySelectorAll('#levels .lv[data-id]')).filter(function (b) { return b.dataset.id !== 'mixed'; });
        var best = (get('writing-room-v1', {}) || {}).best || {};
        return btns.map(function (b, i) { var sc = typeof best[b.dataset.id] === 'number' ? best[b.dataset.id] : 0, t = b.querySelector('strong');
          return { key: b.dataset.id, label: 'Skill ' + (i + 1), title: t ? t.textContent : b.dataset.id, frac: sc >= 90 ? 1 : Math.min(.9, sc / 100), go: { set: { k: 'writing-room-v1', f: 'last', v: b.dataset.id } } }; }); }
      if (ID === 'fde') { var ids2 = typeof LESSON_IDS !== 'undefined' ? LESSON_IDS : null, DD = typeof DATA !== 'undefined' ? DATA : null; if (!ids2 || !DD) return [];
        var ps = (get('fdelab.v1', {}) || {}).passes || {}, ORDER = 'SAIL';
        var list = ids2.map(function (i) { var arr = ps[i] || [], d = arr.filter(Boolean).length, L = (DD.lessons[i] && DD.lessons[i].lanes) || ['S'];
          return { key: i, label: i, title: (DD.lessons[i] && DD.lessons[i].title) || '', frac: d / 4, lane: L[0], lanes: L, go: { h: '#l-' + i } }; });
        list.sort(function (a, b) { return ORDER.indexOf(a.lane) - ORDER.indexOf(b.lane); });
        return list; }
    } catch (e) { return []; }
    return [];
  }
  /* ---------- Up next: find the trainer's own card for a unit ---------- */
  function findEl(u) {
    if (!u) return null;
    try {
      var k = String(u.key);
      if (C.ct) return document.querySelector('#levels .lv[data-id="' + k + '"]');
      if (ID === 'python') return document.querySelector('#levels .chip[data-n="' + k.replace('level-', '') + '"]');
      if (ID === 'math') return document.querySelector('button.tile[aria-label^="' + u.label + ',"]');
      if (ID === 'business') return document.querySelector('.chip[data-level="' + k + '"]');
      if (ID === 'ethics') return document.querySelector('a.fighter-tile[href="#f-' + k + '"]');
      if (ID === 'english') return document.querySelector('#levels .lv[data-id="' + k + '"]');
      if (ID === 'fde') return [].slice.call(document.querySelectorAll('.tile')).filter(function (t) { var i = t.querySelector('.tid'); return i && i.textContent.trim() === k; })[0] || null;
    } catch (e) {}
    return null;
  }
  var marked = null, pulsed = false;
  function mark() {
    if (C.ct) return; /* ct trainers draw their own Up next card with a real button */
    var el = findEl(nextU);
    if (marked && marked !== el) { marked.classList.remove('mt-upnext', 'mt-pulse'); var old = marked.querySelector(':scope > .mt-upnext-tag, :scope > .mt-sr'); while (old) { old.remove(); old = marked.querySelector(':scope > .mt-upnext-tag, :scope > .mt-sr'); } }
    marked = el; if (!el) return;
    var pct = Math.round((nextU.frac || 0) * 100), txt = 'Up next' + (nextU.due ? ' <b>· ' + esc(dueWord(nextU.due)) + '</b>' : pct > 0 ? ' <b>· ' + pct + '%</b>' : '');
    var tag = el.querySelector(':scope > .mt-upnext-tag');
    if (!tag) { tag = document.createElement('span'); tag.className = 'mt-upnext-tag'; tag.setAttribute('aria-hidden', 'true'); el.appendChild(tag);
      var sr = document.createElement('span'); sr.className = 'mt-sr'; sr.textContent = ' (up next)'; el.appendChild(sr); }
    if (tag.innerHTML !== txt) tag.innerHTML = txt;
    el.classList.add('mt-upnext');
    if (!pulsed) { pulsed = true; el.classList.add('mt-pulse'); }
  }
  function openNext() {
    if (C.ct && window.CT_NEXT) { var nl = window.CT_NEXT(nextU && nextU.key); if (nl) { window.CT_OPEN(nl); return; } }
    var el = findEl(nextU);
    if (!el) { if (nextU) go(nextU.go); return; }
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    el.classList.remove('mt-pulse'); void el.offsetWidth; el.classList.add('mt-pulse');
    setTimeout(function () { el.click(); }, 450);
  }

  var LANE_NAMES = { S: 'Software', A: 'AI engineering', I: 'Infrastructure', L: 'Liaison' };
  function go(target) {
    if (!target) return;
    /* class trainers built on ct-engine jump to a unit instantly by hash: no reload, no wait */
    if (C.ct && target.h) {
      if (location.hash === target.h) dispatchEvent(new HashChangeEvent('hashchange')); else location.hash = target.h;
      setTimeout(paint, 60); return;
    }
    if (target.set) { var o = get(target.set.k, {}) || {}; o[target.set.f] = target.set.v; setLS(target.set.k, o); }
    /* fade out first, then switch, so the jump never flashes */
    var d = document.documentElement, RMq = matchMedia('(prefers-reduced-motion: reduce)').matches, curtain = document.getElementById('cc-curtain');
    if (curtain && !RMq) d.classList.add('cc-leave');
    setTimeout(function () { if (target.h && location.hash !== target.h) location.hash = target.h; location.reload(); }, curtain && !RMq ? 290 : 30);
  }

  /* ---------- styles: plain neon-on-black card ---------- */
  var css = document.createElement('style');
  css.textContent = [
    '.mtp{margin:14px max(14px,env(safe-area-inset-left)) 8px;padding:16px 18px;border-radius:14px;background:rgba(0,0,0,.6);border:1px solid color-mix(in srgb,var(--mtp) 60%,transparent);box-shadow:0 0 22px -8px var(--mtp)}',
    '.mtp-top{display:flex;flex-wrap:wrap;gap:12px 18px;align-items:center;justify-content:space-between}',
    '.mtp-k{font:700 10.5px/1.2 Orbitron,"Exo 2",sans-serif;letter-spacing:.2em;color:var(--mtp);text-transform:uppercase}',
    '.mtp-t{margin:4px 0 2px;font:800 clamp(18px,2.2vw,26px)/1.1 Orbitron,"Exo 2",sans-serif;letter-spacing:.04em;color:#fff}',
    '.mtp-s{font:500 13.5px/1.45 "Exo 2",system-ui,sans-serif;color:#d8deea}.mtp-s b{color:#fff}',
    '.mtp-acts{display:flex;flex-wrap:wrap;gap:8px}',
    '.mtp-btn{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;min-height:40px;padding:0 14px;border-radius:8px;font:700 11px/1 Orbitron,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#fff;border:1.5px solid var(--mtp);background:color-mix(in srgb,var(--mtp) 14%,transparent)}',
    '.mtp-btn:hover,.mtp-btn:focus-visible{background:color-mix(in srgb,var(--mtp) 30%,transparent)}',
    '.mtp-btn.alt{border-color:rgba(255,255,255,.35);background:transparent}',
    '.mtp-bar{height:6px;margin:12px 0 10px;border-radius:3px;background:rgba(255,255,255,.12);overflow:hidden}.mtp-bar i{display:block;height:100%;background:var(--mtp)}',
    '.mtp-units{display:flex;flex-wrap:wrap;gap:6px}',
    '.mtp-u{all:unset;box-sizing:border-box;cursor:pointer;min-width:30px;height:30px;padding:0 7px;border-radius:7px;display:inline-grid;place-items:center;font:700 10.5px/1 Orbitron,sans-serif;color:#cfd6e6;border:1.5px solid rgba(255,255,255,.22)}',
    '.mtp-u.part{border-color:#FF9E45;color:#ffd2a6}',
    '.mtp-u.done{border-color:var(--mtp);background:color-mix(in srgb,var(--mtp) 45%,#000);color:#fff}',
    '.mtp-u.now{box-shadow:0 0 0 2px #F0C75E,0 0 12px rgba(240,199,94,.55);color:#F0C75E}',
    '.mtp-u:hover,.mtp-u:focus-visible{border-color:#fff}',
    '.mtp-leg{margin-top:8px;display:flex;gap:12px;flex-wrap:wrap;font:500 11.5px/1 "Exo 2",sans-serif;color:#aab3c6}',
    '.mtp-leg span::before{content:"";display:inline-block;width:8px;height:8px;border-radius:2px;margin-right:5px;vertical-align:-1px;border:1.5px solid rgba(255,255,255,.4)}',
    '.mtp-leg .p::before{border-color:#FF9E45}.mtp-leg .d::before{border-color:var(--mtp);background:var(--mtp)}',
    /* gold Up next marker on the trainer's own card for the next unit */
    '.mt-upnext{position:relative!important;overflow:visible!important;outline:2px solid #F0C75E!important;outline-offset:2px;box-shadow:0 0 0 1px rgba(26,16,9,.9),0 0 18px rgba(240,199,94,.55),0 0 42px rgba(240,199,94,.22)!important;z-index:2}',
    '.mt-upnext::selection{background:transparent}',
    '.mt-upnext-tag{position:absolute;z-index:3;top:-11px;left:50%;transform:translateX(-50%);pointer-events:none;white-space:nowrap;padding:4px 9px 3px;border-radius:999px;font:700 9.5px/1 Cinzel,Georgia,serif;letter-spacing:.16em;text-transform:uppercase;color:#1a1009;background:linear-gradient(180deg,#f8e2a0,#d4a24a);box-shadow:0 2px 8px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,250,230,.8)}',
    '.mt-upnext-tag b{font-weight:700;opacity:.75;letter-spacing:.06em}',
    '.mt-upnext.mt-pulse{animation:mt-glow 1.6s ease-in-out 3}',
    '@keyframes mt-glow{50%{box-shadow:0 0 0 1px rgba(26,16,9,.9),0 0 30px rgba(240,199,94,.85),0 0 70px rgba(240,199,94,.35)}}',
    '@media (prefers-reduced-motion:reduce){.mt-upnext.mt-pulse{animation:none}}',
    '.mtp-due{color:#F0C75E;font-weight:600}',
    '.mt-sr{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}',
    '@media (max-width:680px){.mtp{margin:10px}.mtp-u{min-width:28px;height:28px}}'
  ].join('\n');
  document.head.appendChild(css);
  document.documentElement.style.setProperty('--mtp', C.color);

  /* ---------- the panel ---------- */
  var panel = document.createElement('section'); panel.className = 'mtp'; panel.setAttribute('aria-label', C.name + ' progress');
  panel.innerHTML = '<div class="mtp-top"><div><div class="mtp-k">' + esc(C.code) + '</div><div class="mtp-t">' + esc(C.name) + '</div><div class="mtp-s" id="mtp-sum"></div></div>' +
    '<div class="mtp-acts"><button class="mtp-btn mtp-next" type="button" id="mtp-go">Up next ›</button><a class="mtp-btn alt" href="index.html">Back to Study</a></div></div>' +
    '<div class="mtp-bar"><i id="mtp-fill" style="width:0"></i></div><div class="mtp-units" id="mtp-units"></div>' +
    '<div class="mtp-leg"><span>Not started</span><span class="p">In progress</span><span class="d">' + esc(C.done.charAt(0).toUpperCase() + C.done.slice(1)) + '</span></div>';
  function place() {
    var heroEl = document.querySelector('.cc-hero'), top = document.querySelector('.cc-top'), strip = document.querySelector('.mt-strip');
    if (heroEl && heroEl.parentNode) heroEl.parentNode.insertBefore(panel, heroEl);
    else if (strip && strip.parentNode) strip.parentNode.insertBefore(panel, strip.nextSibling);
    else if (top && top.parentNode) top.parentNode.insertBefore(panel, top.nextSibling); else document.body.insertBefore(panel, document.body.firstChild);
  }
  place();
  /* some trainers redraw their page; put the panel back if it gets dropped */
  var rafQ = 0;
  new MutationObserver(function () {
    if (!panel.isConnected) { place(); paint(); return; }
    /* trainers redraw their menus when you click around: keep the Up next marker on */
    if (nextU && !rafQ && (!marked || !marked.isConnected || !marked.classList.contains('mt-upnext'))) rafQ = requestAnimationFrame(function () { rafQ = 0; mark(); });
  }).observe(document.body, { childList: true, subtree: true });

  var U = [], nextU = null;
  function paint() {
    U = units();
    var done = U.filter(function (u) { return u.frac >= 1; }).length, n = U.length;
    nextU = null; var dueFor = null;
    classDues().some(function (x) { var hit = x.units.map(function (k) { return U.filter(function (u) { return String(u.key) === String(k); })[0]; }).filter(function (u) { return u && u.frac < 1; })[0]; if (hit) { nextU = hit; dueFor = x; return true; } return false; });
    if (!nextU) nextU = U.filter(function (u) { return u.frac < 1; })[0] || null;
    if (nextU) nextU.due = dueFor;
    /* share progress with the Study desk */
    if (n) { var all = get('mt.units', {}) || {}; if (!C.ct && all[ID] && all[ID].ct) { /* a Drill Lab page must not replace the class trainer's unit list */ } else all[ID] = { at: Date.now(), ct: !!C.ct, list: U.map(function (u) { return { id: String(u.key), name: ID === 'english' || (ID === 'ethics' && !C.ct) ? (ID === 'ethics' ? u.label : u.title) : u.label + (u.title && u.title !== u.label ? ' · ' + u.title : ''), frac: Math.round(u.frac * 100) / 100, go: u.go, lanes: u.lanes }; }) }; setLS('mt.units', all); }
    var sum = document.getElementById('mtp-sum'); if (!sum) return;
    if (!n) { sum.textContent = 'Your progress shows here once the trainer loads.'; }
    else {
      var line = '<b>' + done + ' of ' + n + '</b> ' + C.unit + 's ' + C.done.replace(/\s*\(.*\)$/, '');   /* the legend shows the bar (e.g. 100%); the sentence stays plain */
      if (ID === 'fde') { var lanes = { S: [0, 0], A: [0, 0], I: [0, 0], L: [0, 0] }; U.forEach(function (u) { (u.lanes || [u.lane]).forEach(function (l) { if (lanes[l]) { lanes[l][1]++; if (u.frac >= 1) lanes[l][0]++; } }); });
        line += ' · ' + 'SAIL'.split('').map(function (k) { return LANE_NAMES[k] + ' ' + lanes[k][0] + '/' + lanes[k][1]; }).join(' · '); }
      sum.innerHTML = line + (nextU ? '<br>Up next: <b>' + esc(nextU.label) + (nextU.title && nextU.title !== nextU.label ? ' · ' + esc(nextU.title) : '') + '</b>' + (nextU.due ? ' <span class="mtp-due">for ' + esc(nextU.due.t) + ', ' + esc(dueWord(nextU.due)) + '</span>' : '') : '<br><b>Every section complete.</b>');
    }
    var gb = document.getElementById('mtp-go'); if (gb) { gb.hidden = !nextU; if (C.ct) gb.textContent = 'Start next lesson ›'; }
    mark();
    var fill = document.getElementById('mtp-fill'); if (fill) fill.style.width = (n ? Math.round(done / n * 100) : 0) + '%';
    var box = document.getElementById('mtp-units');
    if (box) box.innerHTML = U.map(function (u, i) {
      var st = u.frac >= 1 ? 'done' : u.frac > 0 ? 'part' : '', now = u === nextU ? ' now' : '';
      var short = ID === 'ethics' && !C.ct ? u.label.split(' ').slice(-1)[0] : String(i + 1);
      return '<button type="button" class="mtp-u ' + st + now + '" data-i="' + i + '" title="' + esc(u.label + (u.title && u.title !== u.label ? ' · ' + u.title : '') + ' · ' + Math.round(u.frac * 100) + '%') + '" aria-label="' + esc(u.label + ' ' + (u.title || '') + ', ' + Math.round(u.frac * 100) + ' percent') + '">' + esc(short) + '</button>';
    }).join('');
  }
  panel.addEventListener('click', function (e) {
    if (e.target.closest('#mtp-go')) { openNext(); return; }
    var b = e.target.closest('.mtp-u'); if (b) { var u = U[+b.dataset.i]; if (u) go(u.go); }
  });
  /* paint right away (behind the arrival curtain) so nothing pops in after the page shows */
  paint(); setTimeout(paint, 120); setTimeout(paint, 900); setInterval(paint, 6000);
  addEventListener('storage', function (e) { if (e.key === 'mt.due.done') paint(); });
  /* share the latest scores with the Study desk the moment you leave (a quiz finished right before 'Back to Study' counts) */
  addEventListener('pagehide', function () { try { paint(); } catch (e) {} });
  document.addEventListener('visibilitychange', function () { if (document.hidden) { try { paint(); } catch (e) {} } });
  document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[href]'); if (a && !/^#/.test(a.getAttribute('href') || '')) { try { paint(); } catch (x) {} } }, true);
})();
