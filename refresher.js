/* Jewlz World · Semester 1 Refresher (12/12/2026).
   A daily 30-minute route through the Semester 1 trainers until Spring 2027 starts: one 6-minute block per class,
   each a short lesson review followed by 3 questions, missed ones first.
   It reads each trainer's own saved progress ('ct.<class id>.v1', written by ct-engine.js) and its ct-data file,
   and writes answers back to that same progress, so a question you clear here is cleared in the trainer too.
   Its own state (today's plan, streak, which lesson was reviewed when) lives under 'mt.refresher.v1'.
   Add or fix a class in CLASSES below. A class whose data file is missing is skipped, not an error. */
(function () {
  'use strict';
  var CLASSES = [
    { id: 'python',   name: 'Python',         data: 'ct-data/cop1047c.js',  page: 'cop1047c.html',  color: '#FF4FB0' },
    { id: 'math',     name: 'Math Placement', data: 'ct-data/accuplacer.js', page: 'accuplacer.html', color: '#FF9E45' },
    { id: 'english',  name: 'Writing Room',   data: 'ct-data/enc1101.js',   page: 'enc1101.html', color: '#B48CFF', upgrade: true },
    { id: 'ethics',   name: 'Ethics Octagon', data: 'ct-data/phi2680.js',   page: 'phi2680.html',  color: '#6FC3FF', upgrade: true },
    { id: 'business', name: 'AI Business',    data: 'ct-data/geb1432.js',   page: 'ai-business.html',     color: '#2FE6C8', upgrade: true }
  ];
  var BLOCK_MIN = 6, PER_BLOCK = 3, MAPS = ['best', 'tb', 'tbc', 'ms', 'lb', 'seen', 'miss', 'gen', 'lab', 'xg', 'fc', 'cap', 'exams', 'turn', 'rf'];
  var RKEY = 'mt.refresher.v1';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function rich(s) { return esc(s).replace(/&lt;(\/?)(b|i|code|em)&gt;/g, '<$1$2>'); }
  function plain(s) { return String(s == null ? '' : s).replace(/<[^>]+>/g, ''); }
  function shuffle(a, rnd) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  var $ = function (q, r) { return (r || document).querySelector(q); };
  var $$ = function (q, r) { return [].slice.call((r || document).querySelectorAll(q)); };

  /* ---------- dates ---------- */
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function dstr(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function dnum(s) { var p = s.split('-'); return Math.round(Date.UTC(+p[0], +p[1] - 1, +p[2]) / 864e5); }
  var TODAY = dstr(new Date());
  function seedRnd(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return function () { h += 0x6D2B79F5; var t = h; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  /* ---------- the refresher's own state ---------- */
  function rload() { var r; try { r = JSON.parse(localStorage.getItem(RKEY)); } catch (e) { r = null; } r = r && typeof r === 'object' ? r : {}; r.days = r.days || {}; r.rev = r.rev || {}; return r; }
  var R = rload();
  function rsave() { try { localStorage.setItem(RKEY, JSON.stringify(R)); } catch (e) {} }

  /* ---------- the trainers' saved progress ---------- */
  function sKey(id) { return 'ct.' + id + '.v1'; }
  function sload(id) { var s; try { s = JSON.parse(localStorage.getItem(sKey(id))); } catch (e) { s = null; } s = s && typeof s === 'object' ? s : {}; MAPS.forEach(function (k) { if (!s[k] || typeof s[k] !== 'object') s[k] = {}; }); return s; }
  function supd(id, fn) { var s = sload(id); fn(s); s.upd = Date.now(); try { localStorage.setItem(sKey(id), JSON.stringify(s)); } catch (e) {} }

  /* ---------- loading each class's data ---------- */
  var DATA = {};
  function loadClass(c) {
    return new Promise(function (res) {
      window.CT = undefined;
      var s = document.createElement('script'); s.src = c.data;
      s.onload = function () { var D = window.CT; window.CT = undefined; res(D && D.units ? D : null); };
      s.onerror = function () { res(null); };
      document.head.appendChild(s);
    });
  }
  function lessonsOf(D) {
    var out = [];
    D.units.forEach(function (u, ui) { (u.lessons || []).forEach(function (L, li) { if (L.soon || !(L.quiz && L.quiz.length)) return; L._n = (ui + 1) + '.' + (li + 1); L._u = u; out.push(L); }); });
    return out;
  }
  function bank(L, s) {
    var out = [];
    (L.quiz || []).forEach(function (q, k) { out.push({ key: 'b' + k, lid: L.id, q: q.q, o: q.o, a: q.a, why: q.why }); });
    (s.gen[L.id] || []).forEach(function (q, k) { out.push({ key: 'g' + k, lid: L.id, q: q.q, o: q.o, a: q.a, why: q.why }); });
    return out;
  }

  /* ---------- building today's plan ---------- */
  function pickLesson(c, rnd) {
    var s = sload(c.D.id), rev = R.rev[c.id] || {}, today = dnum(TODAY), best = null;
    c.L.forEach(function (L, i) {
      var miss = (s.miss[L.id] || []).length, b = s.lb[L.id], attempted = typeof b === 'number', mastered = attempted && b >= 100;
      var last = rev[L.id] ? today - dnum(rev[L.id]) : 30;
      var score = miss * 10 + (attempted && !mastered ? 4 : 0) + (attempted ? 0 : 1) + Math.min(last, 30) * .5 - (last < 3 ? 8 : 0) - (mastered && !miss ? 3 : 0) + rnd() * .4 - i * .001;
      if (!best || score > best.score) best = { L: L, score: score, miss: miss };
    });
    return best;
  }
  function pickQuestions(c, L, rnd) {
    var s = sload(c.D.id), out = [], seen = {};
    function add(q, tag) { var k = q.lid + '|' + q.key; if (seen[k] || out.length >= PER_BLOCK) return; seen[k] = 1; out.push({ lid: q.lid, key: q.key, tag: tag }); }
    c.L.forEach(function (x) { /* every missed question of the chosen lesson first, then misses from the rest of the class */ });
    bank(L, s).forEach(function (q) { if ((s.miss[L.id] || []).indexOf(q.key) >= 0) add(q, 'missed'); });
    shuffle(c.L.filter(function (x) { return x !== L && (s.miss[x.id] || []).length; }), rnd).forEach(function (x) { bank(x, s).forEach(function (q) { if ((s.miss[x.id] || []).indexOf(q.key) >= 0) add(q, 'missed'); }); });
    var prior = (s.seen[L.id] || []);
    shuffle(bank(L, s), rnd).sort(function (a, b) { return (prior.indexOf(a.key) < 0 ? 0 : 1) - (prior.indexOf(b.key) < 0 ? 0 : 1); }).forEach(function (q) { add(q, 'practice'); });
    return out;
  }
  function planToday() {
    var day = R.days[TODAY];
    if (day && day.plan && day.plan.length) return day;
    var rnd = seedRnd(TODAY), avail = CLASSES.filter(function (c) { return c.D; });
    var shift = avail.length ? dnum(TODAY) % avail.length : 0;
    var order = avail.slice(shift).concat(avail.slice(0, shift));
    day = { plan: [], done: {} };
    order.forEach(function (c) {
      var pk = pickLesson(c, rnd); if (!pk) return;
      day.plan.push({ cls: c.id, lid: pk.L.id, qs: pickQuestions(c, pk.L, rnd) });
    });
    R.days[TODAY] = day; rsave(); return day;
  }

  /* ---------- config: when Spring starts (never guessed) ---------- */
  function springInfo() {
    var cfg = window.JW_CONFIG, sem = cfg && (cfg.semesters || []).filter(function (x) { return x.id === 'sp27'; })[0];
    var st = sem && sem.starts; if (!st || !/^\d{4}-\d{2}-\d{2}$/.test(st)) return { known: false };
    var left = dnum(st) - dnum(TODAY); return { known: true, date: st, left: left };
  }
  function streak() {
    var n = 0, d = dnum(TODAY);
    if (!(R.days[TODAY] && Object.keys(R.days[TODAY].done || {}).length)) d--;
    for (;; d--) { var key = dstr(new Date(d * 864e5 + 12 * 36e5)); var x = R.days[key]; if (x && Object.keys(x.done || {}).length) n++; else break; }
    return n;
  }

  /* ---------- screen ---------- */
  var root, day, cur = 0, phase = 'review', qi = 0, right = 0, qs = [], missedHere = [];
  function clsOf(id) { return CLASSES.filter(function (c) { return c.id === id; })[0]; }
  function minutesLeft() { var left = day.plan.filter(function (b) { return !day.done[b.cls]; }).length; return left * BLOCK_MIN; }

  function head() {
    var sp = springInfo(), line;
    if (!sp.known) line = 'Runs every day until Spring 2027 classes start. The start date is not set yet (it goes in jw-config.js as <code>starts</code> once the syllabus gives it).';
    else if (sp.left > 0) line = '<b>' + sp.left + ' day' + (sp.left === 1 ? '' : 's') + '</b> until Spring 2027 classes start.';
    else line = 'Spring 2027 has started. This route is paused, but you can still run it any day.';
    var st = streak();
    return '<header class="hero rf-hero"><div class="kicker">Semester 1 · Refresher</div><h1>Daily <span>30 minutes</span></h1>' +
      '<p class="lede">' + (day.plan.length) + ' short blocks, about ' + BLOCK_MIN + ' minutes each: a quick lesson review, then 3 questions. Questions you missed before come first, so every gap gets another try.</p>' +
      '<p class="rf-meta">' + line + (st ? ' · <b>' + st + '-day streak</b>' : '') + '</p></header>';
  }
  function chips() {
    return '<nav class="rf-chips" aria-label="Today\'s blocks">' + day.plan.map(function (b, i) {
      var c = clsOf(b.cls), d = day.done[b.cls];
      return '<button type="button" class="rf-chip' + (i === cur ? ' on' : '') + (d ? ' done' : '') + '" data-i="' + i + '" style="--c:' + c.color + '"><span class="n">' + (d ? '✓' : (i + 1)) + '</span><span class="t">' + esc(c.name) + '</span></button>';
    }).join('') + '</nav>';
  }
  function reviewHTML(c, L) {
    var chunks = (L.learn || []).slice(0, 3).map(function (x) {
      return '<div class="rf-chunk">' + (x.h ? '<h4>' + rich(x.h) + '</h4>' : '') + (x.p || []).slice(0, 1).map(function (p) { return '<p>' + rich(p) + '</p>'; }).join('') + (x.ex ? '<p class="rf-ex">' + rich(x.ex) + '</p>' : '') + '</div>';
    }).join('');
    return '<div class="rf-step"><span class="tag">Step 1 · review · about 3 min</span><h3>' + esc(L._n + ' ' + L.t) + '</h3><p class="rf-why">' + rich(L.why || '') + '</p>' + chunks +
      (L.field && L.field.ask ? '<p class="rf-field"><b>In client work:</b> ' + rich(L.field.ask) + '</p>' : '') +
      '<div class="actions"><button type="button" class="btn" data-act="quiz" style="--c:' + c.color + '">Quiz me ›</button><a class="btn ghost" href="' + esc(c.page) + '#l-' + esc(L.id) + '" style="--c:' + c.color + '">Open the full lesson</a></div></div>';
  }
  function buildQs(b, c) {
    var s = sload(c.D.id), L;
    return b.qs.map(function (x) {
      L = c.L.filter(function (l) { return l.id === x.lid; })[0]; if (!L) return null;
      var q = bank(L, s).filter(function (z) { return z.key === x.key; })[0]; if (!q) return null;
      var rnd = seedRnd(TODAY + x.lid + x.key), o = shuffle(q.o.map(function (t, k) { return { t: t, ok: k === q.a }; }), rnd);
      return { lid: x.lid, key: x.key, q: q.q, o: o, why: q.why, from: (x.tag === 'missed' ? 'Missed before · ' : 'Practice · ') + L._n + ' ' + L.t };
    }).filter(Boolean);
  }
  function quizHTML(c) {
    var Q = qs[qi];
    return '<div class="rf-step"><span class="tag">Step 2 · quiz</span><div class="qhead"><span class="meta">Question <b>' + (qi + 1) + '</b> of ' + qs.length + '</span><span class="meta">Right so far <b>' + right + '</b></span></div>' +
      '<div class="qcard" style="--c:' + c.color + '"><span class="kind">' + esc(Q.from) + '</span><div class="q">' + rich(Q.q) + '</div><div class="opts">' +
      Q.o.map(function (o, k) { return '<button type="button" class="opt" data-o="' + k + '"><span class="k">' + 'ABCD'.charAt(k) + '</span><span>' + rich(o.t) + '</span></button>'; }).join('') + '</div><div class="qfb"></div></div></div>';
  }
  function doneHTML(c, b) {
    var d = day.done[b.cls] || { right: right, total: qs.length }, i = cur, next = null;
    for (var k = 1; k <= day.plan.length; k++) { var j = (i + k) % day.plan.length; if (!day.done[day.plan[j].cls]) { next = j; break; } }
    var s = sload(c.D.id), left = Object.keys(s.miss).reduce(function (a, k) { return a + (s.miss[k] || []).length; }, 0);
    return '<div class="rf-step"><span class="tag">Block done</span><div class="done"><div class="big">' + d.right + '/' + d.total + '</div><p>right in ' + esc(c.name) + '. ' + (left ? left + ' missed question' + (left === 1 ? '' : 's') + ' still waiting in this class.' : 'No missed questions waiting in this class.') + '</p></div>' +
      (missedHere.length ? '<div class="missed"><b>Review these:</b><ul>' + missedHere.map(function (q) { return '<li>' + rich(q.q) + ' <i>' + rich(q.why || '') + '</i></li>'; }).join('') + '</ul></div>' : '') +
      '<div class="actions">' + (next != null ? '<button type="button" class="btn" data-act="next" data-i="' + next + '">Next block: ' + esc(clsOf(day.plan[next].cls).name) + ' ›</button>' : '') + '<a class="btn ghost" href="' + esc(c.page) + '">Open ' + esc(c.name) + '</a></div></div>';
  }
  function allDoneHTML() {
    var tot = 0, ok = 0; day.plan.forEach(function (b) { var d = day.done[b.cls]; if (d) { tot += d.total; ok += d.right; } });
    var sp = springInfo();
    return '<section class="box gold rf-all"><h3>Today\'s 30 minutes are done</h3><p>' + ok + ' of ' + tot + ' right across ' + day.plan.length + ' classes. Come back tomorrow: the route picks the lessons and missed questions that need the most work.' + (sp.known && sp.left > 0 ? ' ' + sp.left + ' days to go.' : '') + '</p></section>';
  }
  function paint() {
    var c = clsOf(day.plan[cur].cls), b = day.plan[cur], L = c.L.filter(function (l) { return l.id === b.lid; })[0];
    var body;
    if (phase === 'review') body = reviewHTML(c, L);
    else if (phase === 'quiz') body = quizHTML(c);
    else body = doneHTML(c, b);
    var finished = day.plan.every(function (x) { return day.done[x.cls]; });
    root.innerHTML = head() + '<div class="sec-h" id="cmap"><h2>Today\'s <em>route</em></h2><p>' + (finished ? 'all blocks done' : minutesLeft() + ' min left') + '</p></div>' + chips() +
      '<section class="box rf-block" style="--c:' + c.color + '" aria-live="polite">' + '<h3>' + esc(c.name) + '</h3>' + body + '</section>' + (finished ? allDoneHTML() : '') + footer();
  }
  function footer() {
    var gone = CLASSES.filter(function (c) { return !c.D; });
    if (!gone.length) return '';
    return '<section class="box dash rf-pending"><h3>Joining the route soon</h3><p>' + gone.map(function (c) { return '<a href="' + esc(c.page) + '">' + esc(c.name) + '</a>'; }).join(' · ') + ' will join the daily route when their upgraded trainer is live. Open them from the Course Map in the meantime.</p></section>';
  }

  function openBlock(i) {
    cur = i; var b = day.plan[i], c = clsOf(b.cls);
    phase = day.done[b.cls] ? 'done' : 'review'; qi = 0; right = 0; missedHere = []; qs = buildQs(b, c);
    paint(); var el = $('.rf-block'); if (el && i !== 0) scrollToTop(el);
  }
  function scrollToTop(el) { var bar = $('#crumbs'), off = bar ? bar.offsetHeight + 8 : 8; var y = el.getBoundingClientRect().top + scrollY - off - 56; scrollTo({ top: Math.max(0, y), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }

  function answer(k) {
    var c = clsOf(day.plan[cur].cls), Q = qs[qi], pick = Q.o[k], pane = $('.qcard');
    $$('.opt', pane).forEach(function (x, j) { x.disabled = true; if (Q.o[j].ok) x.classList.add('right'); });
    if (pick.ok) right++; else { $$('.opt', pane)[k].classList.add('wrong'); missedHere.push(Q); }
    /* write back to the trainer's own progress */
    supd(c.D.id, function (s) {
      var m = s.miss[Q.lid] || [], at = m.indexOf(Q.key);
      if (pick.ok) { if (at >= 0) m.splice(at, 1); } else if (at < 0) m.push(Q.key);
      if (m.length) s.miss[Q.lid] = m; else delete s.miss[Q.lid];
    });
    var last = qi === qs.length - 1;
    $('.qfb', pane).innerHTML = '<div class="fb ' + (pick.ok ? 'ok' : 'no') + '"><strong>' + (pick.ok ? 'Correct' : 'Not quite') + '</strong><p>' + rich(Q.why || '') + '</p></div><div class="actions"><button type="button" class="btn qn" style="--c:' + c.color + '">' + (last ? 'Finish block' : 'Next question ›') + '</button></div>';
    var n = $('.qn', pane); n.focus({ preventScroll: true });
    n.addEventListener('click', function () { if (last) finish(); else { qi++; paint(); } });
  }
  function finish() {
    var b = day.plan[cur];
    day.done[b.cls] = { right: right, total: qs.length, at: Date.now() };
    (R.rev[b.cls] = R.rev[b.cls] || {})[b.lid] = TODAY; rsave();
    phase = 'done'; paint();
  }

  document.addEventListener('click', function (e) {
    var ch = e.target.closest('.rf-chip'); if (ch) { openBlock(+ch.dataset.i); return; }
    var a = e.target.closest('[data-act]');
    if (a && a.dataset.act === 'quiz') { if (!qs.length) { var c = clsOf(day.plan[cur].cls); finish(); return; } phase = 'quiz'; qi = 0; right = 0; missedHere = []; paint(); return; }
    if (a && a.dataset.act === 'next') { openBlock(+a.dataset.i); return; }
    var o = e.target.closest('.opt'); if (o && !o.disabled) answer(+o.dataset.o);
  });

  function boot() {
    root = $('#rf'); document.documentElement.classList.remove('cc-boot');
    Promise.all(CLASSES.map(function (c) {
      return loadClass(c).then(function (D) { if (D && D.id) { c.D = D; c.L = lessonsOf(D); if (!c.L.length) c.D = null; } });
    })).then(function () {
      if (!CLASSES.some(function (c) { return c.D; })) { root.innerHTML = '<section class="box"><h3>Nothing to review yet</h3><p>No Semester 1 trainer data could be loaded. Open a trainer once while online, then come back.</p></section>'; return; }
      day = planToday();
      var first = 0; for (var i = 0; i < day.plan.length; i++) if (!day.done[day.plan[i].cls]) { first = i; break; }
      openBlock(first);
    });
  }
  boot();
})();
