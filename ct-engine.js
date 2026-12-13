/* Jewlz World · class trainer engine v2 (12/12/2026).
   One engine, one data file per class (ct-data/<id>.js sets window.CT).

   v1 units (learn / quiz / teach / res) still work exactly as before.
   v2 units add `lessons: [...]`. Each lesson follows the 10-part template:
     1 why · 2 learn (+ analogy) · 3 worked · 4 lab · 5 best (outside lesson) · 6 field (FDE client scenario)
     7 explain (explain it back, checked by the tutor) · 8 quiz bank (rotates; 5 per attempt) · 9 cards · 10 exam
   plus links (other lessons, any class), skill (FDE skill tag), lanes, teacher { notes, slides }.
   A lesson with soon:true shows in the list as "being written".

   Extras: Ask the tutor (sample), explain-it-back grading, fresh AI questions once the bank runs dry,
   unit checkpoints, practice final, teacher mode, Español (translated on demand, cached), skill radar,
   cross-class links, spaced-review flashcards, progress synced across devices (db), student copy (downloads).

   Progress: this browser under 'ct.<id>.v1' (same key as v1, so nothing is lost) and, when signed in,
   the private db doc data/users/<you>/ct-<id>. Feeds for the desk: localStorage 'mt.skills' and 'mt.weak'. */
(function () {
  'use strict';
  var D = window.CT; if (!D) return;
  /* every class has its own study scene (12/12/2026): media/study-<class id>.jpg. Set before cc-skin.js and the page shell read CT.bg */
  var OWN_BG = ['cai1001c', 'cgs1540c', 'cts1145', 'pos2041', 'cai2100c', 'mac1105', 'cgs1060c', 'cai2300c', 'cai2840c', 'sta2023', 'cts1800', 'cai2820c', 'mad2104', 'phi2010', 'phy1020'];
  if (OWN_BG.indexOf(D.id) >= 0) D.bg = D.id;
  /* scenes whose subject sits wider or further right than the default framing (.735 across, .47 wide) */
  var FRAME = { pos2041: [.74, .52], cai2820c: [.74, .5], phi2010: [.74, .56] }[D.id];
  if (FRAME) { document.documentElement.style.setProperty('--cc-focus', FRAME[0]); document.documentElement.style.setProperty('--cc-span', FRAME[1]); }
  /* Semester 1 trainers that show the Refresher card on their Course Map (refresher.js has the route) */
  var REFRESH_IDS = ['python', 'math', 'english', 'ethics', 'business'];
  var STUDENT = !!window.CT_STUDENT;
  var KEY = (STUDENT ? 'ct.student.' : 'ct.') + D.id + '.v1';
  var LANES = { S: 'Software', A: 'AI engineering', I: 'Infrastructure', L: 'Liaison' };
  var MASTER = 100, PER_QUIZ = 5;
  var COLORS = ['#FF4FB0', '#FF9E45', '#2FE6C8', '#6FC3FF', '#B48CFF', '#FFD25A'];
  var MAPS = ['best', 'tb', 'tbc', 'ms', 'lb', 'seen', 'miss', 'gen', 'lab', 'xg', 'fc', 'cap', 'exams', 'turn', 'rf'];

  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function fill(s) { MAPS.forEach(function (k) { if (!s[k] || typeof s[k] !== 'object') s[k] = {}; }); return s; }
  var S = fill(load());
  function save() { S.upd = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} sync.dirty(); feeds(); }

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  /* data text may carry <b>, <i>, <code>, <em> only */
  function rich(s) { return esc(s).replace(/&lt;(\/?)(b|i|code|em)&gt;/g, '<$1$2>'); }
  function plain(s) { return String(s == null ? '' : s).replace(/<[^>]+>/g, ''); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  var $ = function (q, r) { return (r || document).querySelector(q); };
  var $$ = function (q, r) { return [].slice.call((r || document).querySelectorAll(q)); };
  document.documentElement.style.setProperty('--c', D.color || '#B48CFF');
  document.title = D.name;

  /* ---------- lookups ---------- */
  var LESSONS = [], LBYID = {};
  D.units.forEach(function (u, ui) {
    (u.lessons || []).forEach(function (L, li) { L._u = u; L._ui = ui; L._n = (ui + 1) + '.' + (li + 1); LESSONS.push(L); LBYID[L.id] = L; });
  });
  function unitOf(id) { return D.units.filter(function (u) { return u.id === id; })[0]; }
  function ready(L) { return L && !L.soon; }
  function lfrac(L) { var b = S.lb[L.id]; return typeof b === 'number' ? (b >= MASTER ? 1 : Math.min(.9, b / 100)) : 0; }
  function ufrac(u) {
    var b = S.best[u.id], cp = typeof b === 'number' ? (b >= MASTER ? 1 : Math.min(.9, b / 100)) : 0;
    var ls = (u.lessons || []);
    if (!ls.some(ready)) return cp;
    var sum = ls.reduce(function (a, L) { return a + lfrac(L); }, 0);
    return (sum + cp) / (ls.length + 1);
  }
  function mastered(u) { return (u.lessons || []).filter(function (L) { return lfrac(L) >= 1; }).length; }

  /* ---------- progress for the desk (mt-progress.js reads this) ---------- */
  window.CT_UNITS = function () {
    return D.units.map(function (u, i) {
      return { key: u.id, label: 'Unit ' + (i + 1), title: u.title, frac: ufrac(u), lanes: u.lanes || [], go: { h: '#u-' + u.id } };
    });
  };
  /* skill radar + weak spots, read by the desk and FDE Lab */
  function laneScores() {
    var out = {}; Object.keys(LANES).forEach(function (k) { out[k] = { n: 0, s: 0 }; });
    D.units.forEach(function (u) {
      var items = (u.lessons || []).filter(ready);
      if (items.length) items.forEach(function (L) { (L.lanes || u.lanes || []).forEach(function (k) { if (out[k]) { out[k].n++; out[k].s += lfrac(L); } }); });
      else (u.lanes || []).forEach(function (k) { if (out[k]) { out[k].n++; out[k].s += ufrac(u); } });
    });
    var r = {}; Object.keys(out).forEach(function (k) { r[k] = out[k].n ? out[k].s / out[k].n : null; }); return r;
  }
  function skillScores() {
    var t = {};
    LESSONS.filter(ready).forEach(function (L) { if (!L.skill) return; (t[L.skill] = t[L.skill] || { n: 0, s: 0 }); t[L.skill].n++; t[L.skill].s += lfrac(L); });
    return Object.keys(t).map(function (k) { return { k: k, v: t[k].s / t[k].n, n: t[k].n }; }).sort(function (a, b) { return a.v - b.v; });
  }
  function weakList() {
    var w = [];
    LESSONS.forEach(function (L) {
      (S.miss[L.id] || []).forEach(function (key) { var q = qByKey(L, key); if (q) w.push({ c: D.id, cls: D.code, l: L.id, n: L._n, t: L.t, q: plain(q.q), h: (D.trainerFile || (D.id + '.html')) + '#l-' + L.id }); });
    });
    return w;
  }
  function feeds() {
    if (STUDENT) return;
    try {
      var sk = JSON.parse(localStorage.getItem('mt.skills') || '{}') || {};
      sk[D.id] = { code: D.code, lanes: laneScores(), skills: skillScores(), at: Date.now() };
      localStorage.setItem('mt.skills', JSON.stringify(sk));
      var wk = JSON.parse(localStorage.getItem('mt.weak') || '{}') || {};
      wk[D.id] = weakList().slice(0, 40);
      localStorage.setItem('mt.weak', JSON.stringify(wk));
    } catch (e) {}
  }

  /* ---------- capabilities (all optional; the page works without each one) ---------- */
  var CAP = { sample: null, db: null, user: null, dict: null, dl: null };
  function use(n) { return (window.claude && typeof window.claude.use === 'function') ? Promise.resolve(window.claude.use(n)).catch(function () { return null; }) : Promise.resolve(null); }
  if (!STUDENT) {
    use('sample').then(function (s) { CAP.sample = s; paintAI(); });
    use('dictation').then(function (d) { CAP.dict = d; paintAI(); });
    use('downloads').then(function (d) { CAP.dl = d; paintBar(); });
  }

  /* ---------- sync across devices ---------- */
  var sync = (function () {
    var ref = null, busy = false, again = false, t = 0, st = 'local';
    function mark(s) { st = s; var el = $('#ct-sync'); if (el) { el.textContent = { local: 'Saved on this device', syncing: 'Syncing…', synced: 'Synced · phone + Mac', off: 'Saved on this device' }[s] || s; el.dataset.st = s; } }
    function merge(R) {
      if (!R || typeof R !== 'object') return;
      ['best', 'lb'].forEach(function (k) { var a = R[k] || {}; Object.keys(a).forEach(function (id) { if (typeof a[id] === 'number' && !(S[k][id] >= a[id])) S[k][id] = a[id]; }); });
      ['mixed', 'final'].forEach(function (k) { if (typeof R[k] === 'number' && !(S[k] >= R[k])) S[k] = R[k]; });
      var newer = (R.upd || 0) > (S.upd || 0);
      ['tb', 'tbc', 'ms', 'seen', 'miss', 'gen', 'lab', 'xg', 'fc', 'cap', 'exams', 'turn', 'rf'].forEach(function (k) {
        var a = R[k] || {}; Object.keys(a).forEach(function (id) { if (!(id in S[k]) || newer) S[k][id] = a[id]; });
      });
      if (!S.last && R.last) S.last = R.last;
    }
    function push() {
      if (!ref) return;
      if (busy) { again = true; return; }
      busy = true; again = false; mark('syncing');
      var body = {}; Object.keys(S).forEach(function (k) { if (k !== 'teacher' && k !== 'lang') body[k] = S[k]; });
      ref.set({ s: body, at: Date.now() }).then(function () { mark('synced'); }, function () { mark('local'); })
        .then(function () { busy = false; if (again) push(); });
    }
    function start() {
      if (STUDENT) return;
      Promise.all([use('db'), use('user')]).then(function (r) {
        var db = r[0], user = r[1]; if (!db || !user) { mark('local'); return; }
        return Promise.resolve(user.id()).then(function (id) {
          if (!id) { mark('local'); return; }
          ref = db.collection('data/users/' + id).doc('ct-' + D.id);
          var timer = setTimeout(function () { mark('local'); }, 10000);
          return ref.get().then(function (snap) {
            clearTimeout(timer);
            if (snap.exists) { var d = snap.data(); merge(d && d.s); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} rerender(); }
            push();
          }, function () { clearTimeout(timer); mark('local'); });
        });
      }).catch(function () { mark('local'); });
    }
    return { start: start, dirty: function () { if (!ref) return; clearTimeout(t); t = setTimeout(push, 1500); }, flush: function () { if (ref) { clearTimeout(t); push(); } }, mark: mark };
  })();

  /* ---------- page ---------- */
  var root = document.getElementById('ct'); if (!root) return;
  var tt = D.title || [D.name, ''];
  root.innerHTML =
    '<nav class="crumbs" id="crumbs" aria-label="Breadcrumb"></nav>' +
    '<header class="hero">' +
      '<div class="kicker">' + esc(D.code) + ' · ' + esc(D.term || '') + '</div>' +
      '<h1>' + esc(tt[0]) + (tt[1] ? ' <span>' + esc(tt[1]) + '</span>' : '') + '</h1>' +
      '<p class="lede">' + rich(D.lede) + '</p>' +
      '<div class="why">' + (D.why || []).map(function (w) { return '<div><b>' + esc(w.b) + '</b><span>' + rich(w.s) + '</span></div>'; }).join('') + '</div>' +
    '</header>' +
    '<div class="ctbar" id="ctbar" role="toolbar" aria-label="Trainer tools"></div>' +
    '<section class="examcd" id="examcd" aria-label="Exam countdown"></section>' +
    '<div class="sec-h" id="cmap"><h2>Course <em>Map</em></h2><p>' + (LESSONS.length ? LESSONS.length + ' lessons · ' : '') + '100% = mastered</p></div>' +
    '<section class="upnext-wrap" id="upnext" aria-label="Up next"></section>' +
    (REFRESH_IDS.indexOf(D.id) >= 0 ? '<section class="upnext-wrap" aria-label="Semester 1 Refresher"><a class="rf-card" href="refresher.html"><span><b>Semester 1 Refresher</b><small>Daily 30 minutes across Python, Math, Writing, Ethics and AI Business. Missed questions come back.</small></span><span class="btn">Today\'s route ›</span></a></section>' : '') +
    '<section class="levels" id="levels" aria-label="Units"></section>' +
    '<section class="panel" id="panel" aria-live="polite"></section>' +
    '<section class="box radar-box" id="radar" aria-label="FDE skill radar"></section>' +
    '<section class="box gold" id="fde" aria-label="How this class trains you for FDE"></section>' +
    '<section class="box gold" id="capstone" aria-label="Capstone" hidden></section>' +
    '<section class="box" id="cert" aria-label="Certification track" hidden></section>' +
    '<section class="box" id="certplan" aria-label="Certification plan"></section>' +
    '<section class="box" id="interview" aria-label="FDE interview prep" hidden></section>' +
    '<section class="box" id="cheat" aria-label="Cheat sheet" hidden></section>' +
    '<section class="box" id="path" aria-label="Learning path"></section>' +
    '<section class="box gold mission" id="mission" aria-label="FDE mission"></section>' +
    '<section class="box dash" id="syllabus" aria-label="Syllabus"></section>' +
    '<section class="weak" id="weak" aria-label="Weak spots"></section>';

  var cur = null, curL = null, tab = 'learn', flushTeach = function () {};
  addEventListener('pagehide', function () { flushTeach(); sync.flush(); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) { flushTeach(); sync.flush(); } });

  /* ---------- toolbar ---------- */
  function paintBar() {
    var B = $('#ctbar'); if (!B) return;
    B.innerHTML =
      '<button type="button" class="tbtn' + (S.teacher ? ' on' : '') + '" data-act="teacher" aria-pressed="' + !!S.teacher + '">Teacher mode</button>' +
      '<button type="button" class="tbtn' + (S.lang === 'es' ? ' on' : '') + '" data-act="lang" aria-pressed="' + (S.lang === 'es') + '">' + (S.lang === 'es' ? 'Español ✓' : 'Español') + '</button>' +
      (LESSONS.length ? '<button type="button" class="tbtn" data-act="final">Practice final</button>' : '') +
      (!STUDENT && CAP.dl ? '<button type="button" class="tbtn" data-act="student">Student copy</button>' : '') +
      (STUDENT ? '' : '<span class="sync" id="ct-sync" data-st="local">Saved on this device</span>');
    document.documentElement.classList.toggle('ct-teacher', !!S.teacher);
  }

  /* ---------- unit tiles ---------- */
  function lanePills(lanes) { return '<span class="lanes">' + (lanes || []).map(function (l) { return '<span class="lane">' + esc(LANES[l] || l) + '</span>'; }).join('') + '</span>'; }
  function levels() {
    $('#levels').innerHTML = D.units.map(function (u, i) {
      var c = COLORS[i % COLORS.length], f = ufrac(u), ls = (u.lessons || []).some(ready) ? u.lessons : [];
      var tag = ls.length ? mastered(u) + ' of ' + ls.length + ' lessons' + (typeof S.best[u.id] === 'number' ? ' · checkpoint ' + S.best[u.id] + '%' : '')
        : (typeof S.best[u.id] === 'number' ? (S.best[u.id] >= MASTER ? 'Mastered' : 'Best ' + S.best[u.id] + '%') : 'Not started');
      return '<button type="button" class="lv' + (cur === u.id ? ' on' : '') + '" data-id="' + esc(u.id) + '" style="--c:' + c + '"' + (cur === u.id ? ' aria-current="true"' : '') + '>' +
        '<span class="row"><span class="n">' + (i + 1) + '</span><strong>' + esc(u.title) + '</strong></span>' +
        '<small>' + rich(u.sum) + '</small>' + lanePills(u.lanes) +
        '<span class="bar"><i style="width:' + Math.round(f * 100) + '%"></i></span>' +
        '<span class="tag"><span>' + esc(tag) + '</span><span class="go" aria-hidden="true">Open ›</span></span></button>';
    }).join('') +
    '<button type="button" class="lv' + (cur === 'mixed' ? ' on' : '') + '" data-id="mixed" style="--c:#FFD25A"><span class="row"><span class="n">★</span><strong>Mixed test</strong></span><small>10 random questions from every unit. Exam warm-up.</small><span class="tag">' + (typeof S.mixed === 'number' ? 'Best ' + S.mixed + '%' : 'Any time') + '</span></button>' +
    (LESSONS.length ? '<button type="button" class="lv' + (cur === 'final' ? ' on' : '') + '" data-id="final" style="--c:#F0C75E"><span class="row"><span class="n">◆</span><strong>Practice final</strong></span><small>30 questions across the whole class, timed like the real thing.</small><span class="tag">' + (typeof S.final === 'number' ? 'Best ' + S.final + '%' : 'When you\'re ready') + '</span></button>' : '');
    upnext(); crumbs();
  }

  /* ---------- Up next card: the next lesson to do, with a real button ---------- */
  function nextLesson(uid) {
    var pool = (uid && unitOf(uid) && unitOf(uid).lessons || []).filter(ready);
    var fresh = function (L) { return typeof S.lb[L.id] !== 'number'; };
    return pool.filter(fresh)[0] || LESSONS.filter(ready).filter(fresh)[0] || LESSONS.filter(ready).filter(function (L) { return lfrac(L) < 1; })[0] || null;
  }
  function upnext() {
    var box = $('#upnext'); if (!box) return;
    if (!LESSONS.filter(ready).length) { box.innerHTML = ''; box.hidden = true; return; }
    box.hidden = false;
    var L = nextLesson();
    if (!L) { box.innerHTML = '<div class="upnext done"><div class="un-main"><span class="un-k">All lessons done</span><strong>Take the practice final</strong><small>30 questions across the whole class, built from what you missed.</small></div><button type="button" class="btn un-go" data-act="final">Start the final ›</button></div>'; return; }
    var u = L._u, tried = typeof S.lb[L.id] === 'number';
    box.innerHTML = '<div class="upnext" data-lesson="' + esc(L.id) + '" style="--c:' + esc(COLORS[D.units.indexOf(u) % COLORS.length]) + '"><div class="un-main"><span class="un-k">' + (tried ? 'Keep going' : 'Up next') + '</span>' +
      '<strong>' + esc(L._n) + ' · ' + esc(L.t) + '</strong>' +
      '<small>Unit ' + (D.units.indexOf(u) + 1) + ' · ' + esc(u.title) + (L.mins ? ' · about ' + esc(L.mins) + ' min' : '') + '</small></div>' +
      '<button type="button" class="btn un-go" data-lesson="' + esc(L.id) + '">' + (tried ? 'Continue lesson' : 'Start lesson') + ' ›</button></div>';
  }
  window.CT_NEXT = function (uid) { var L = nextLesson(uid); return L ? L.id : null; };
  window.CT_OPEN = function (lid) { openLesson(lid); };

  /* ---------- navigation ---------- */
  /* Unit/lesson tap -> scroll so the title sits just under the sticky breadcrumb bar. Driven by our own animation that re-measures
     every frame and re-checks after layout settles, so late layout shifts (images, fonts, re-render) cannot leave you short. */
  var scrollAnim = 0;
  function crumbOffset() { var c = $('#crumbs'); return (c ? c.getBoundingClientRect().height : 0) + 14; }
  function scrollToEl(el) {
    var id = ++scrollAnim, stop = false, from = scrollY, t0 = performance.now(), D = 600;
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    function abort() { stop = true; }
    addEventListener('touchstart', abort, { once: true, passive: true }); addEventListener('wheel', abort, { once: true, passive: true });
    function target() { return Math.max(0, el.getBoundingClientRect().top + scrollY - crumbOffset()); }
    function settle(n) { if (stop || id !== scrollAnim) return; var tg = target(); if (Math.abs(tg - scrollY) > 3) scrollTo(0, tg); if (n < 5) setTimeout(function () { settle(n + 1); }, 300); }
    function step(now) { if (stop || id !== scrollAnim) return; var k = reduce ? 1 : Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - k, 3); scrollTo(0, from + (target() - from) * e); if (k < 1) requestAnimationFrame(step); else settle(0); }
    requestAnimationFrame(step);
  }
  function flash(el) { if (!el) return; el.classList.remove('hl-flash'); void el.offsetWidth; el.classList.add('hl-flash'); setTimeout(function () { el.classList.remove('hl-flash'); }, 2300); }
  function scrollPanel() {
    requestAnimationFrame(function () { requestAnimationFrame(function () {
      var p = $('#panel'); if (!p) return;
      scrollToEl(p); flash($('.panel-head', p) || p); flash($('#levels .lv.on'));
    }); });
  }
  /* breadcrumb trail + one-step-at-a-time history (added 2026-12-12; see LESSON_STANDARD.md "Navigation rule") */
  try { history.scrollRestoration = 'manual'; } catch (e) {}
  var RET = null; try { RET = JSON.parse(sessionStorage.getItem('mt.restore')); sessionStorage.removeItem('mt.restore'); } catch (e) {}
  function setHash(h) {
    if (!h || location.hash === h) return;
    try { history.replaceState(Object.assign({}, history.state, { y: Math.round(scrollY) }), ''); history.pushState({ y: 0 }, '', h); } catch (e) { location.hash = h; }
  }
  var yTimer = 0;
  addEventListener('scroll', function () { clearTimeout(yTimer); yTimer = setTimeout(function () { try { history.replaceState(Object.assign({}, history.state, { y: Math.round(scrollY) }), ''); } catch (e) {} }, 150); }, { passive: true });
  function wantY() {
    if (RET && RET.h === location.hash && typeof RET.y === 'number' && Date.now() - (RET.at || 0) < 6e5) { var y = RET.y; RET = null; return y; }
    var st = history.state; return st && typeof st.y === 'number' && st.y > 0 ? st.y : null;
  }
  function trail() {
    var t = [{ t: D.crumb || D.name || 'Trainer', k: 'top' }, { t: 'Course Map', k: 'map', h: '#map' }];
    if (cur === 'mixed' || cur === 'final') { t.push({ t: cur === 'mixed' ? 'Mixed test' : 'Practice final', h: '#' + cur }); return t; }
    var u = unitOf(cur); if (!u) return t;
    t.push({ t: 'Unit ' + (D.units.indexOf(u) + 1), full: u.title, h: '#u-' + u.id });
    if (curL && LBYID[curL]) t.push({ t: LBYID[curL]._n + ' ' + LBYID[curL].t, h: '#l-' + curL });
    return t;
  }
  function crumbs() {
    var b = $('#crumbs'); if (!b) return; var tr = trail();
    b.innerHTML = '<ol>' + tr.map(function (c, i) {
      return '<li><button type="button" data-crumb="' + esc(c.k || c.h) + '"' + (c.full ? ' title="' + esc(c.full) + '"' : '') + (i === tr.length - 1 ? ' aria-current="location"' : '') + '><span class="ct">' + esc(c.t) + '</span></button></li>';
    }).join('') + '</ol>';
    var ol = b.firstChild; if (ol) { ol.scrollLeft = ol.scrollWidth; requestAnimationFrame(function () { ol.scrollLeft = ol.scrollWidth; }); }
  }
  function goMap() { var h = $('#cmap'); if (h) { scrollToEl(h); flash(h); } }
  function unitLabel(u) { return 'Unit ' + (D.units.indexOf(u) + 1); }
  function saveReturn(el) {
    /* from the Course Map (Learning Path etc.) the way back is the Course Map; from a lesson or unit panel it is that exact place */
    var tr = trail(); if (!(el && el.closest && el.closest('#panel'))) tr = tr.slice(0, 2);
    try { sessionStorage.setItem('mt.ret', JSON.stringify({ page: location.pathname.split('/').pop() || '', h: location.hash, y: Math.round(scrollY), trail: tr.filter(function (c) { return c.k !== 'top'; }), name: tr[0].t, at: Date.now() })); } catch (e) {}
  }
  function openUnit(id, t2, noScroll) {
    flushTeach(); stopTutor();
    cur = id; curL = null; tab = t2 || 'learn'; S.last = id; save();
    levels(); panel(); crumbs();
    if (!noScroll) scrollPanel();
    setHash((id === 'mixed' || id === 'final') ? '#' + id : '#u-' + id);
  }
  function openLesson(lid, noScroll) {
    var L = LBYID[lid]; if (!ready(L)) return;
    flushTeach();
    cur = L._u.id; curL = lid; S.last = cur; S.lastL = lid; save();
    levels(); panel(); crumbs();
    if (!noScroll) scrollPanel();
    setHash('#l-' + lid);
  }

  /* ---------- swipe between lessons (phones) + arrow keys (computers) ----------
     Swipe left = next lesson, swipe right = previous, crossing into the next/previous unit at the ends.
     Ignored for vertical scrolls, anything inside a sideways-scrolling box (code, tables, crumbs), typing, video frames, multi-finger gestures and text selection. */
  function lessonStep(dir) {
    if (!curL || !LBYID[curL]) return false;
    var seq = LESSONS.filter(ready), i = seq.findIndex(function (L) { return L.id === curL; }), T = seq[i + dir];
    if (i < 0 || !T) return false;
    openLesson(T.id); return true;
  }
  (function () {
    var x0 = 0, y0 = 0, t0 = 0, sy0 = 0, ok = false;
    function blocked(el) {
      for (var n = el; n && n.nodeType === 1 && n !== document.body; n = n.parentElement) {
        if (/^(INPUT|TEXTAREA|SELECT|IFRAME|VIDEO|AUDIO)$/.test(n.tagName) || n.isContentEditable) return true;
        if (n.id === 'crumbs' || n.id === 'tutor') return true;
        if (n.scrollWidth > n.clientWidth + 2) { var ox = getComputedStyle(n).overflowX; if (ox === 'auto' || ox === 'scroll') return true; }
      }
      return false;
    }
    function editing() { var a = document.activeElement; return !!a && (/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || a.isContentEditable); }
    addEventListener('touchstart', function (e) {
      ok = false; if (e.touches.length !== 1 || !curL || !$('#panel') || !$('#panel').contains(e.target) || blocked(e.target)) return;
      var t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; t0 = Date.now(); sy0 = scrollY; ok = true;
    }, { passive: true });
    addEventListener('touchmove', function (e) { if (ok && e.touches.length > 1) ok = false; }, { passive: true });
    addEventListener('touchcancel', function () { ok = false; }, { passive: true });
    addEventListener('touchend', function (e) {
      if (!ok) return; ok = false;
      var t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0;
      if (Math.abs(dx) < 70 || Math.abs(dx) < Math.abs(dy) * 2 || Date.now() - t0 > 900 || Math.abs(scrollY - sy0) > 12 || editing()) return;
      var sel = getSelection && getSelection(); if (sel && String(sel).length) return;
      lessonStep(dx < 0 ? 1 : -1);
    }, { passive: true });
    addEventListener('keydown', function (e) {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || editing() || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
      if (e.target && blocked(e.target)) return;
      if (lessonStep(e.key === 'ArrowRight' ? 1 : -1)) e.preventDefault();
    });
  })();
  function rerender() { paintBar(); levels(); panel(); boxes(); weak(); radar(); exams(); }

  function panel() {
    var P = $('#panel');
    if (cur === 'mixed') { mixed(P); return; }
    if (cur === 'final') { finalExam(P); return; }
    var u = unitOf(cur); if (!u) { P.innerHTML = ''; P.hidden = true; return; }
    P.hidden = false;
    if (curL && LBYID[curL]) { lessonView(P, LBYID[curL]); return; }
    if (u.lessons && u.lessons.some(ready)) { unitHome(P, u); return; }
    v1Panel(P, u);
  }

  /* ---------- v2: unit home (lesson list) ---------- */
  function unitHome(P, u) {
    var i = D.units.indexOf(u);
    P.innerHTML = '<div class="panel-head"><div class="lesson-nav"><button type="button" class="btn ghost" data-act="map">‹ Back to Course Map</button></div><span class="tag">Unit ' + (i + 1) + ' of ' + D.units.length + ' · ' + mastered(u) + ' of ' + u.lessons.length + ' lessons mastered</span><h2>' + esc(u.title) + '</h2><p>' + rich(u.sum) + '</p>' +
      '<div class="chip-row">' + (u.lanes || []).map(function (l) { return '<span>FDE · ' + esc(LANES[l]) + '</span>'; }).join('') + '</div></div>' +
      '<ol class="lessons">' + u.lessons.map(function (L) {
        var f = lfrac(L), b = S.lb[L.id];
        return '<li><button type="button" class="ls' + (L.soon ? ' soon' : '') + (f >= 1 ? ' done' : '') + '" ' + (L.soon ? 'disabled' : 'data-lesson="' + esc(L.id) + '"') + '>' +
          '<span class="ln">' + esc(L._n) + '</span><span class="lt"><b>' + esc(L.t) + '</b><small>' +
          (L.soon ? 'Being written · coming soon' : (L.skill ? 'FDE skill · ' + esc(L.skill) : '') + (typeof b === 'number' ? ' · best ' + b + '%' : '')) + '</small></span>' +
          '<span class="lst">' + (L.soon ? '' : f >= 1 ? 'Mastered' : typeof b === 'number' ? 'Keep going' : 'Start') + '</span></button></li>';
      }).join('') + '</ol>' +
      '<div class="actions"><button type="button" class="btn" data-act="checkpoint">Unit checkpoint · 10 questions</button>' +
      (u.learn && u.learn.length ? '<button type="button" class="btn ghost" data-act="overview">Unit overview</button>' : '') + '</div>' +
      '<div id="uov"></div>';
  }
  function checkpoint(u) {
    var pool = [];
    u.lessons.filter(ready).forEach(function (L) { bank(L).forEach(function (q) { pool.push(q); }); });
    (u.quiz || []).forEach(function (q, k) { pool.push(norm(q, 'u' + k, null, 'Unit overview')); });
    var P = $('#panel');
    P.innerHTML = '<div class="panel-head"><span class="tag">Unit checkpoint</span><h2>' + esc(u.title) + '</h2><p>Ten questions from every lesson in this unit. 100% marks the unit mastered.</p></div><div class="pane" id="pane"></div>' +
      '<div class="actions"><button type="button" class="btn ghost" data-unit-home="' + esc(u.id) + '">‹ Back to ' + unitLabel(u) + '</button></div>';
    runQuiz($('#pane'), shuffle(pool).slice(0, 10), { kind: 'unit', u: u });
  }

  /* ---------- v2: the lesson ---------- */
  var ES = {}; /* translated lessons in memory */
  function esKey(L) { return 'ct.es.' + D.id + '.' + L.id; }
  function textOf(L) {
    var pick = ['t', 'why', 'learn', 'analogy', 'worked', 'lab', 'field', 'explain', 'exam', 'cards'], o = {};
    pick.forEach(function (k) { if (L[k] != null) o[k] = L[k]; });
    if (L.best) o.best = { s: L.best.s };
    return o;
  }
  function view(L) {
    if (S.lang !== 'es') return L;
    var T = ES[L.id]; if (!T) { try { T = JSON.parse(localStorage.getItem(esKey(L)) || 'null'); } catch (e) { T = null; } if (T) ES[L.id] = T; }
    if (!T) return L;
    var o = {}; Object.keys(L).forEach(function (k) { o[k] = L[k]; });
    Object.keys(T).forEach(function (k) { if (k === 'best') o.best = Object.assign({}, L.best, { s: T.best && T.best.s }); else o[k] = T[k]; });
    return o;
  }
  function translate(L) {
    if (!CAP.sample || ES[L.id] === 'busy') return;
    ES[L.id] = 'busy';
    var src = JSON.stringify(textOf(L));
    CAP.sample.json('Translate every human-readable string value in this JSON from English into clear, friendly Latin American Spanish for an adult student. Keep the exact same JSON shape, keys, arrays and numbers. Keep <b>, <i>, <code>, <em> tags and any code, URLs and tool names unchanged. Return only the JSON.\n\n' + src, { modelTier: 'default' })
      .then(function (T) {
        if (!T || typeof T !== 'object') throw 0;
        ES[L.id] = T; try { localStorage.setItem(esKey(L), JSON.stringify(T)); } catch (e) {}
        if (curL === L.id) panel();
      }).catch(function () { ES[L.id] = null; var n = $('#es-note'); if (n) n.textContent = 'Couldn\'t translate right now. Showing English.'; });
  }

  function secRaw(n, id, title, body, cls) { return '<section class="lp chunk' + (cls ? ' ' + cls : '') + '" id="lp-' + id + '"><h3><span class="pn">' + n + '</span>' + esc(title) + '</h3>' + body + '</section>'; }
  /* official course video (YouTube id from the course's own page): plays in place when online, link only when offline */
  var YT_OK = /^[A-Za-z0-9_-]{11}$/;
  /* Phones (and the Claude Android app's web view) refuse YouTube embeds ("Webpage not available"), so there the video is a tap card that opens YouTube at the exact second. Computers keep the player, loaded only after a tap. */
  var PHONE = (function () { try { return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || (matchMedia('(hover: none) and (pointer: coarse)').matches); } catch (e) { return false; } })();
  var HOSTS = { 'cloud.google.com': 'Google Cloud', 'aws.amazon.com': 'AWS', 'docs.aws.amazon.com': 'AWS docs', 'learn.microsoft.com': 'Microsoft Learn', 'web.stanford.edu': 'Stanford', 'github.com': 'GitHub', 'docs.python.org': 'Python docs', 'developer.mozilla.org': 'MDN', 'en.wikipedia.org': 'Wikipedia', 'www.khanacademy.org': 'Khan Academy', 'khanacademy.org': 'Khan Academy', 'cs50.harvard.edu': 'CS50', 'developer.apple.com': 'Apple', 'www.nist.gov': 'NIST', 'platform.claude.com': 'Claude docs', 'anthropic.com': 'Anthropic', 'modernrobotics.northwestern.edu': 'Northwestern Robotics' };
  function goLabel(u, yt, type) {
    if (yt && YT_OK.test(yt.id || '')) return yt.start > 0 ? 'Watch at ' + clock(yt.start) : 'Watch on YouTube';
    u = String(u || '');
    if (/youtu\.?be/i.test(u) || type === 'video') { var m = /[?&]t=(\d+)/.exec(u); return m && +m[1] > 0 ? 'Watch at ' + clock(+m[1]) : 'Watch on YouTube'; }
    if (/\.pdf(?:$|[?#])/i.test(u)) return 'Open PDF';
    if (type === 'practice') return 'Start practice';
    if (type === 'podcast') return 'Listen';
    var h = ''; try { h = new URL(u, location.href).hostname; } catch (e) {}
    var nice = HOSTS[h] || HOSTS[h.replace(/^www\./, '')] || h.replace(/^(www|docs|en)\./, '').replace(/\.(com|org|edu|net|io|dev|gov|ac\.uk|co\.uk)$/, '');
    if (nice.length > 22 && nice.indexOf('.') > 0) nice = nice.split('.').pop();
    return nice ? 'Read on ' + nice.charAt(0).toUpperCase() + nice.slice(1) : 'Open link';
  }
  function videoHtml(best) {
    var v = best && best.yt; if (!v || !YT_OK.test(v.id || '')) return '';
    var off = navigator.onLine === false, watch = 'https://www.youtube.com/watch?v=' + v.id + (v.start ? '&t=' + v.start + 's' : ''), ttl = v.t || best.t, src = v.by || best.by || 'the course', part = v.start > 0 && v.end > v.start ? 'Watch ' + clock(v.start) + '–' + clock(v.end) + ' for this part.' : '';
    var fall = '<div class="vid-row"><a class="btn ghost" href="' + esc(watch) + '" target="_blank" rel="noopener" data-mt-ext>Watch on YouTube</a><small>Official video from ' + esc(src) + (v.t ? ' · ' + esc(v.t) : '') + '. ' + esc(part) + ' Plays only with internet.</small></div>';
    if (PHONE) {
      return '<div class="vid vid-phone" data-vid-box="' + esc(v.id) + '"><a class="vcard" href="' + esc(watch) + '" target="_blank" rel="noopener" data-mt-ext><span class="vplay" aria-hidden="true">▶</span><span class="vtxt"><b>' + esc(ttl) + '</b><span>' + esc(src) + (v.start > 0 ? ' · starts at ' + clock(v.start) : '') + '</span>' + (part ? '<span>' + esc(part) + '</span>' : '') + '</span><span class="go">' + esc(goLabel('', v)) + '</span></a>' +
        (off ? '<p class="vid-off">You are offline. The video needs internet, so use the card when you are back online.</p>' : '') + fall + '</div>';
    }
    return '<div class="vid" data-vid-box="' + esc(v.id) + '"><div class="vid-stage">' +
      (off ? '<p class="vid-off">You are offline. The video needs internet, so use the link below when you are back online.</p>'
        : '<button type="button" class="btn vid-play" data-vid="' + esc(v.id) + '" data-vt="' + esc(ttl) + '" data-vs="' + (+v.start || 0) + '" data-ve="' + (+v.end || 0) + '">▶ Watch the lecture here</button>') +
      '</div>' + fall + '</div>';
  }
  function para(a) { return (a || []).map(function (p) { return '<p>' + rich(p) + '</p>'; }).join(''); }
  function bullets(a, ordered) { var t = ordered ? 'ol' : 'ul'; return a && a.length ? '<' + t + '>' + a.map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</' + t + '>' : ''; }
  /* ---------- "Stuck? Refresh it": shared TOPIC_LINKS.json (one file for every trainer) ---------- */
  var TL = null, TLP = null;
  function topics() { if (!TLP) TLP = fetch('TOPIC_LINKS.json').then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) { TL = j; return j; }).catch(function () { TL = { topics: {} }; return TL; }); return TLP; }
  var TYPE_LBL = { video: 'Video', reading: 'Reading', practice: 'Practice', podcast: 'Podcast' };
  function clock(s) { s = s | 0; var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + ':' + (m < 10 ? '0' : '') : '') + m + ':' + (x < 10 ? '0' : '') + x; }
  function stuckHtml(L0) { return L0.refresh ? '<details class="stuck" id="stuck" data-topic="' + esc(L0.refresh) + '"><summary><span class="stuck-q">Stuck?</span> <span class="stuck-a">Refresh it</span></summary><div class="stuck-body" id="stuck-body"><p class="note">Loading…</p></div></details>' : ''; }
  function fillStuck(L0) {
    var box = $('#stuck-body'); if (!box || !L0.refresh) return;
    topics().then(function (j) {
      var t = j.topics && j.topics[L0.refresh], b = $('#stuck-body'); if (!b) return;
      if (!t) { var d = $('#stuck'); if (d) d.hidden = true; var bt = $('[data-act="stuck"]'); if (bt) bt.hidden = true; return; }
      var off = navigator.onLine === false;
      b.innerHTML = '<div class="recap"><h4>30-second recap · ' + esc(t.title) + '</h4><p>' + rich(t.recap.p) + '</p>' + (!t.recap.ex ? '' : t.recap.exKind === 'tip' ? '<p class="recap-tip"><b>Remember:</b> ' + rich(t.recap.ex) + '</p>' : '<pre class="recap-ex"><code>' + esc(t.recap.ex) + '</code></pre>') + '</div>' +
        '<h4 class="rf-h">Hear it from another teacher</h4>' + (off ? '<p class="note">You are offline. These links need internet. The recap above works without it.</p>' : '') +
        '<ul class="rf-list">' + t.options.map(function (o, i) {
          var time = o.mins ? 'about ' + o.mins + ' min' : (o.timeNote || ''), at = o.type === 'video' && o.yt ? (o.yt.start > 0 ? 'opens at ' + clock(o.yt.start) : 'whole video') : (o.partway ? 'topic starts partway in' : (o.section ? 'jumps to the section' : ''));
          return '<li><a class="rf-opt" data-rf="' + i + '" href="' + esc(o.link) + '" target="_blank" rel="noopener" data-mt-ext><span class="rf-type rf-' + esc(o.type) + '">' + esc(TYPE_LBL[o.type] || o.type) + '</span><b>' + esc(o.title) + '</b><span class="rf-meta">' + esc([o.src, time, at, o.note].filter(Boolean).join(' · ')) + '</span><span class="go">' + esc(goLabel(o.link, o.type === 'video' ? o.yt : null, o.type)) + '</span></a></li>';
        }).join('') + '</ul>' +
        '<p class="note rf-mark" id="rf-mark">' + (S.rf[L0.id] ? 'Marked for review: a question from this lesson will come back in a later quiz.' : 'If you open one, this lesson is marked so a question from it comes back in a later quiz.') + '</p>' +
        '<div class="actions"><button type="button" class="btn" data-act="stuck-back">Back to my lesson</button></div>';
    });
  }
  var stuckY = null;
  function wireStuck(L0) {
    var d = $('#stuck'); if (!d) return;
    fillStuck(L0);
    d.addEventListener('click', function (e) {
      var a = e.target.closest('[data-rf]');
      if (a) { S.rf[L0.id] = { t: Date.now() }; save(); var m = $('#rf-mark'); if (m) m.textContent = 'Marked for review: a question from this lesson will come back in a later quiz.'; return; }
      var bk = e.target.closest('[data-act="stuck-back"]');
      if (bk) { d.open = false; var y = stuckY; stuckY = null; if (y == null) { var l = $('#lp-learn'); y = l ? l.getBoundingClientRect().top + window.scrollY - 70 : 0; } window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' }); }
    });
    var open = $('[data-act="stuck"]');
    if (open) open.addEventListener('click', function () { stuckY = window.scrollY; d.open = true; setTimeout(function () { d.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 30); });
  }
  function lessonView(P, L0) {
    var L = view(L0), u = L0._u, idx = u.lessons.indexOf(L0);
    var prev = u.lessons.slice(0, idx).reverse().filter(ready)[0], next = u.lessons.slice(idx + 1).filter(ready)[0];
    var esWait = S.lang === 'es' && L === L0;
    if (esWait) translate(L0);
    var lab = L.lab || {}, best = L.best || {}, fld = L.field || {}, ex = L.exam || {}, wk = L.worked || {};
    var sn = 0, sec = function (n, id, title, body, cls) { return secRaw(++sn, id, title, body, cls); };
    var h = '<div class="panel-head lesson-head"><span class="tag">Lesson ' + esc(L0._n) + ' · ' + esc(u.title) + '</span><h2>' + esc(L.t) + '</h2>' +
      '<div class="chip-row">' + (L0.tags || []).map(function (t) { return '<span class="ltag ltag-' + esc(String(t).replace(/[^A-Za-z]/g, '').toLowerCase()) + '">' + esc(t) + '</span>'; }).join('') + (L0.lanes || u.lanes || []).map(function (l) { return '<span>FDE · ' + esc(LANES[l]) + '</span>'; }).join('') + (L0.skill ? '<span>Skill · ' + esc(L0.skill) + '</span>' : '') + (L0.mins ? '<span>' + esc(L0.mins) + ' min</span>' : '') + '</div>' +
      (esWait ? '<p class="note" id="es-note">' + (CAP.sample ? 'Traduciendo esta lección… (translating, about 20 seconds)' : 'Spanish needs the Claude connection. Open this on claude.ai.') + '</p>' : '') +
      '<div class="lesson-nav"><button type="button" class="btn ghost" data-unit-home="' + esc(u.id) + '">‹ Back to ' + unitLabel(u) + '</button>' +
      (L0.refresh ? '<button type="button" class="btn" data-act="stuck">Stuck? Refresh it</button>' : '') + (D.drill ? '<a class="btn ghost" href="' + esc(D.drill.u) + '" data-ret="1">' + esc(D.drill.t || 'Drill Lab') + ' ›</a>' : '') + (CAP.sample ? '<button type="button" class="btn" data-act="tutor">Ask the tutor</button>' : '') + '</div></div>';

    h += '<div class="lesson">';
    if (L0.links && L0.links.length) h += '<div class="xlinks"><b>Connects to</b>' + L0.links.map(function (x) {
      var href = x.h || ((x.c && x.c !== D.id ? x.c + '.html' : '') + (x.l ? '#l-' + x.l : x.u ? '#u-' + x.u : ''));
      return '<a href="' + esc(href) + '"' + (x.c && x.c !== D.id ? ' data-mt-ext' : '') + '>' + esc((x.code ? x.code + ' · ' : '') + x.t) + '</a>';
    }).join('') + '</div>';
    h += sec(1, 'why', 'Why it matters', '<p class="lead">' + rich(L.why) + '</p>' + (L0.img ? '<figure class="lvisual"><img src="' + esc(L0.img) + '" alt="' + esc(L0.imgAlt || L.t) + '" loading="lazy" decoding="async" onerror="this.parentNode.hidden=true"></figure>' : ''));
    h += sec(2, 'learn', 'The lesson', (L.learn || []).map(function (c) {
      return '<div class="lchunk">' + (c.h ? '<h4>' + esc(c.h) + '</h4>' : '') + para(c.p) + bullets(c.list) + (c.ex ? '<span class="ex good"><span class="lbl good">Example</span>' + rich(c.ex) + '</span>' : '') + '</div>';
    }).join('') + (L.analogy ? '<div class="callout ana"><span class="ic" aria-hidden="true">≈</span><div><h4>Think of it like this</h4><p>' + rich(L.analogy) + '</p></div></div>' : ''));
    h += stuckHtml(L0);
    h += sec(3, 'worked', 'Worked example', (wk.setup ? '<p>' + rich(wk.setup) + '</p>' : '') + (wk.steps ? '<ol class="steps">' + wk.steps.map(function (s) { return '<li><b>' + rich(s.do || s) + '</b>' + (s.why ? '<span class="whyline">Why: ' + rich(s.why) + '</span>' : '') + '</li>'; }).join('') + '</ol>' : '') + (wk.result ? '<p class="result">' + rich(wk.result) + '</p>' : ''));
    if (L.turn) h += sec(4, 'turn', 'Your turn', turnHtml(L0, L.turn));
    if (L.lab) h += sec(4, 'lab', 'Hands-on lab', (lab.tool ? '<p class="meta">Tool · ' + (lab.u ? '<a href="' + esc(lab.u) + '" target="_blank" rel="noopener" data-mt-ext>' + esc(lab.tool) + '</a>' : esc(lab.tool)) + (lab.mins ? ' · about ' + esc(lab.mins) + ' min' : '') + '</p>' : '') +
      bullets(lab.steps, true) + (lab.check ? '<p class="result"><b>You got it right if:</b> ' + rich(lab.check) + '</p>' : '') +
      '<label class="labdone"><input type="checkbox" data-lab="' + esc(L0.id) + '"' + (S.lab[L0.id] ? ' checked' : '') + '> I did the lab</label>');
    h += sec(5, 'best', L.turn ? 'Go deeper' : 'Best outside lesson', best.u ? '<div class="res"><a href="' + esc(best.u) + '" target="_blank" rel="noopener" data-mt-ext><em class="free">' + esc(best.tag || 'Free') + '</em><b>' + esc(best.t) + '</b><span>' + rich(best.s || '') + '</span><span class="credit">By ' + esc(best.by || '') + (best.date ? ' · ' + esc(best.date) : '') + (best.mins ? ' · ' + esc(best.mins) + ' min' : '') + '</span><span class="go">' + esc(goLabel(best.u, best.yt)) + '</span></a></div>' + videoHtml(best) + '<p class="note">Linked and credited, never copied. Watch or read it after this lesson, not instead of it.</p>' + (L.bridge && L.bridge.u ? '<div class="res"><a href="' + esc(L.bridge.u) + '"><em class="free">In this app</em><b>' + esc(L.bridge.t) + '</b><span>' + rich(L.bridge.s || '') + '</span></a></div>' : '') : '<p>Coming soon.</p>');
    h += sec(6, 'field', 'FDE in the field', '<div class="callout fde"><span class="ic" aria-hidden="true">◆</span><div><h4>' + esc(fld.client || 'Client scenario') + '</h4><p>' + rich(fld.ask || '') + '</p></div></div>' +
      (fld.you ? '<p><b>What you do:</b></p>' + bullets(fld.you, true) : '') + (fld.say ? '<p class="say"><b>What you say:</b> “' + rich(fld.say) + '”</p>' : ''));
    h += sec(7, 'explain', 'Explain it back', '<div class="tb"><label for="xbx">' + rich(L.explain || 'Explain this lesson in your own words, like you are teaching a client.') + '</label>' +
      '<textarea id="xbx" placeholder="Type it in your own words (or tap the mic)…">' + esc(S.tb['l:' + L0.id] || '') + '</textarea>' +
      '<div class="xb-actions">' + '<button type="button" class="btn ghost" id="xmic" hidden aria-pressed="false">🎙 Say it</button>' +
      '<button type="button" class="btn" id="xchk" hidden>Check it with the tutor</button><span class="saved" id="tbs">' + (S.tb['l:' + L0.id] ? 'Saved' : 'Saves as you type') + '</span></div>' +
      '<div id="xfb">' + xgHtml(S.xg[L0.id]) + '</div></div>');
    h += sec(8, 'quiz', 'Quiz', '<p>' + PER_QUIZ + ' questions, different ones each time you come back. 5 of 5 masters the lesson.' + (typeof S.lb[L0.id] === 'number' ? ' Best so far: <b>' + S.lb[L0.id] + '%</b>.' : '') + '</p><div id="lq"><div class="actions"><button type="button" class="btn" data-act="lquiz">Start the quiz</button></div></div>');
    h += sec(9, 'cards', 'Flashcards', cardsHtml(L0, L));
    h += sec(10, 'exam', 'Exam tie-in', '<div class="syl">' + (ex.comp ? '<div><b>MDC competency</b><span>' + rich(ex.comp) + '</span></div>' : '') + (ex.cert ? '<div><b>Certification</b><span>' + rich(ex.cert) + '</span></div>' : '') + '</div>' + (ex.tip ? '<p class="note">Exam tip: ' + rich(ex.tip) + '</p>' : ''));
    h += teacherBox(L0, L);
    h += '<div class="lesson-nav end">' + (prev ? '<button type="button" class="btn ghost" data-lesson="' + esc(prev.id) + '">‹ ' + esc(prev._n) + ' ' + esc(prev.t) + '</button>' : '<span></span>') +
      (next ? '<button type="button" class="btn" data-lesson="' + esc(next.id) + '">Next: ' + esc(next._n) + ' ' + esc(next.t) + ' ›</button>' : '<button type="button" class="btn" data-act="checkpoint">Unit checkpoint ›</button>') + '</div>';
    h += '</div>';
    P.innerHTML = h;
    wireLesson(L0);
    wireStuck(L0);
    paintAI();
  }
  /* "Your turn": the learner answers first. Hint only on request; the worked answer unlocks after 2 tries. Saved per lesson. */
  function turnHtml(L0, T) {
    var st = S.turn[L0.id] || {};
    return '<p>' + rich(T.q) + '</p><div class="turn" data-turn="' + esc(L0.id) + '"><input type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" id="turn-in" aria-label="Your answer" placeholder="Type your answer" value="' + esc(st.v || '') + '">' +
      '<div class="xb-actions"><button type="button" class="btn" data-turn-act="check">Check</button><button type="button" class="btn ghost" data-turn-act="hint">Hint</button><button type="button" class="btn ghost" data-turn-act="sol"' + ((st.n || 0) >= 2 || st.ok ? '' : ' hidden') + '>Show the worked answer</button></div>' +
      '<p class="turn-fb" id="turn-fb" aria-live="polite">' + (st.ok ? '<b>Right.</b> You solved it yourself.' : '') + '</p><div id="turn-more"></div></div>';
  }
  function normAns(x) { return String(x == null ? '' : x).toLowerCase().replace(/[\s$,]/g, '').replace(/\u2212/g, '-').replace(/\u00d7/g, '*'); }
  function wireTurn(L0) {
    var L = view(L0), T = L.turn; if (!T) return;
    var root = $('[data-turn]'); if (!root) return;
    var inp = $('#turn-in'), fb = $('#turn-fb'), more = $('#turn-more'), solb = $('[data-turn-act="sol"]', root);
    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-turn-act]'); if (!b) return;
      var st = S.turn[L0.id] || { n: 0 };
      if (b.dataset.turnAct === 'hint') { more.innerHTML = '<p class="note"><b>Hint:</b> ' + rich(T.hint || 'Go back to the worked example and match each step.') + '</p>'; }
      else if (b.dataset.turnAct === 'check') {
        var v = inp.value, ok = (T.a || []).some(function (a) { return normAns(a) === normAns(v); });
        if (!normAns(v)) { fb.textContent = 'Type your answer first.'; return; }
        st.v = v; st.n = (st.n || 0) + (ok ? 0 : 1); if (ok) st.ok = true; S.turn[L0.id] = st; save();
        fb.innerHTML = ok ? '<b>Right.</b> You solved it yourself.' : '<b>Not yet.</b> Try again, or tap Hint.' + (st.n >= 2 ? ' You can open the worked answer below.' : '');
        if (ok || st.n >= 2) solb.hidden = false;
        if (ok && T.sol) more.innerHTML = '<p class="note"><b>How it works:</b> ' + rich(T.sol) + '</p>';
      } else if (b.dataset.turnAct === 'sol') { more.innerHTML = '<p class="note"><b>Worked answer:</b> ' + rich(T.sol || '') + '</p>'; }
    });
  }
  function teacherBox(L0, L) {
    var T = L0.teacher || {};
    var slides = T.slides || [L.t].concat((L.learn || []).map(function (c) { return c.h; }).filter(Boolean)).concat(['Worked example', 'Lab: ' + ((L.lab && L.lab.tool) || 'hands-on'), 'Check for understanding']);
    return '<section class="lp chunk tch" id="lp-teach"><h3><span class="pn">T</span>Teacher notes</h3>' +
      (T.notes ? bullets(T.notes) : '<p>Open with the "Why it matters" story, teach the lesson in two short chunks, run the worked example live, then let students try the lab in pairs.</p>') +
      '<h4>Slide outline</h4>' + bullets(slides, true) +
      '<h4>Answer key</h4><ol class="akey">' + bank(L0).map(function (q) { return '<li>' + rich(q.q) + ' <b>' + rich(q.o.filter(function (o) { return o.ok; })[0].t) + '</b></li>'; }).join('') + '</ol></section>';
  }
  function xgHtml(g) {
    if (!g) return '';
    return '<div class="fb ' + (g.score >= 8 ? 'ok' : 'no') + '"><strong>Tutor score: ' + esc(g.score) + '/10</strong>' +
      (g.good && g.good.length ? '<p><b>You nailed:</b> ' + g.good.map(esc).join(' · ') + '</p>' : '') +
      (g.missing && g.missing.length ? '<p><b>Add this:</b> ' + g.missing.map(esc).join(' · ') + '</p>' : '') +
      (g.tip ? '<p>' + esc(g.tip) + '</p>' : '') + '</div>';
  }
  function cardsHtml(L0, L) {
    var cards = L.cards || [], fc = S.fc[L0.id] || {}, now = Date.now();
    if (!cards.length) return '<p>No cards for this lesson.</p>';
    var due = cards.filter(function (c, k) { return !fc[k] || fc[k].due <= now; }).length;
    return '<p class="note">' + due + ' of ' + cards.length + ' due for review. Tap a card, then say if you knew it. Cards you know come back later; cards you miss come back sooner.</p>' +
      '<div class="flash">' + cards.map(function (c, k) {
        var st = fc[k], isDue = !st || st.due <= now;
        return '<div class="fcw' + (isDue ? '' : ' later') + '"><button type="button" data-fc="' + k + '" aria-label="Flashcard: ' + esc(plain(c[0])) + '"><b>' + rich(c[0]) + '</b></button>' +
          '<span class="fcb" hidden><button type="button" class="fk" data-fk="' + k + '" data-v="1">Knew it</button><button type="button" class="fk" data-fk="' + k + '" data-v="0">Again</button></span></div>';
      }).join('') + '</div>';
  }
  function wireLesson(L0) {
    var L = view(L0);
    /* explain it back */
    var ta = $('#xbx'), tm = 0, key = 'l:' + L0.id;
    var keep = function () { clearTimeout(tm); tm = 0; S.tb[key] = ta.value; save(); var s = $('#tbs'); if (s) s.textContent = 'Saved ' + new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); };
    ta.addEventListener('input', function () { clearTimeout(tm); tm = setTimeout(keep, 400); });
    ta.addEventListener('blur', function () { if (tm) keep(); });
    flushTeach = function () { if (tm) keep(); stopMic(); };
    $('#xchk').addEventListener('click', function () { if (tm) keep(); gradeExplain(L0, ta.value); });
    $('#xmic').addEventListener('click', function () { toggleMic(ta, keep); });
    wireTurn(L0);
    /* lab */
    $$('[data-lab]').forEach(function (b) { b.addEventListener('change', function () { S.lab[L0.id] = b.checked; save(); }); });
    /* flashcards */
    $$('[data-fc]').forEach(function (b) {
      b.addEventListener('click', function () {
        var c = (L.cards || [])[+b.dataset.fc]; if (!c) return;
        var on = b.classList.toggle('on'); b.innerHTML = on ? rich(c[1]) : '<b>' + rich(c[0]) + '</b>';
        var bx = b.parentElement.querySelector('.fcb'); if (bx) bx.hidden = !on;
      });
    });
    $$('[data-fk]').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = +b.dataset.fk, fc = S.fc[L0.id] || {}, st = fc[k] || { b: 0 };
        st.b = b.dataset.v === '1' ? Math.min(5, st.b + 1) : 0;
        var days = [0, 1, 3, 7, 14, 30][st.b];
        st.due = Date.now() + (days ? days * 864e5 : 6e5);
        fc[k] = st; S.fc[L0.id] = fc; save();
        var w = b.closest('.fcw'); w.classList.add('later'); w.querySelector('.fcb').hidden = true;
        var fb = w.querySelector('[data-fc]'); fb.classList.remove('on'); fb.innerHTML = '<b>' + rich(L.cards[k][0]) + '</b>';
      });
    });
  }

  /* ---------- explain it back: dictation + tutor grading ---------- */
  var mic = { on: false, base: '' };
  function toggleMic(ta, keep) {
    var d = CAP.dict; if (!d) return;
    var btn = $('#xmic');
    if (mic.on) { stopMic(); return; }
    mic.base = ta.value ? ta.value.replace(/\s*$/, ' ') : '';
    var p;
    try { p = d.start(); } catch (e) { return; }
    mic.on = true; if (btn) { btn.setAttribute('aria-pressed', 'true'); btn.textContent = '■ Stop'; }
    if (!mic.wired) {
      mic.wired = true;
      d.onPartial(function (e) { var t = $('#xbx'); if (t && mic.on) t.value = mic.base + (e.text || ''); });
      d.onFinal(function (e) { var t = $('#xbx'); if (!t) return; mic.base = mic.base + (e.text || '') + ' '; t.value = mic.base; t.dispatchEvent(new Event('input')); });
      d.onState(function (e) { if (e.state === 'idle') { mic.on = false; var b = $('#xmic'); if (b) { b.setAttribute('aria-pressed', 'false'); b.textContent = '🎙 Say it'; } } });
    }
    Promise.resolve(p).catch(function (e) { mic.on = false; if (btn) { btn.setAttribute('aria-pressed', 'false'); btn.textContent = '🎙 Say it'; } if (e && e.code === 'not_granted') { CAP.dict = null; btn.hidden = true; } });
  }
  function stopMic() { if (mic.on && CAP.dict) { mic.on = false; try { CAP.dict.stop(); } catch (e) {} } }
  function lessonBrief(L) {
    var v = view(L);
    return 'Lesson ' + L._n + ' "' + plain(v.t) + '" from ' + D.code + ' ' + D.name + '.\nWhy it matters: ' + plain(v.why) + '\nKey ideas: ' +
      (v.learn || []).map(function (c) { return plain((c.h ? c.h + ': ' : '') + (c.p || []).join(' ') + ' ' + (c.list || []).join(' ')); }).join('\n') +
      '\nKey terms: ' + (v.cards || []).map(function (c) { return plain(c[0]) + ' = ' + plain(c[1]); }).join('; ');
  }
  function learnerStyle() {
    return 'The learner is ' + (D.learner || 'an adult student') + ', returning to school after years away and training to become a Forward Deployed Engineer (FDE). ' +
      'Use plain English and short chunks. Define every technical term right after you use it. Use analogies from trading, cooking or music, never football. ' +
      'Explain why things work, not just what to do.' + (S.lang === 'es' ? ' Answer in Spanish.' : '');
  }
  function gradeExplain(L, text) {
    var out = $('#xfb'); if (!out) return;
    if (!CAP.sample) { out.innerHTML = '<p class="note">The tutor needs the Claude connection. Open this on claude.ai.</p>'; return; }
    if (!text || text.trim().split(/\s+/).length < 15) { out.innerHTML = '<p class="note">Write at least a few sentences first (15+ words), then check it.</p>'; return; }
    out.innerHTML = '<p class="note">The tutor is reading your answer…</p>';
    CAP.sample.json(learnerStyle() + '\n\nHe was asked: "' + plain(view(L).explain) + '"\n\n' + lessonBrief(L) +
      '\n\nHis answer:\n"""' + text.slice(0, 4000) + '"""\n\nGrade it like a supportive but honest teacher. Return JSON only: {"score": 0-10 integer, "good": [up to 3 short things he got right], "missing": [up to 3 short things to add or fix], "tip": one sentence on how to make it client-ready}.', { modelTier: 'default' })
      .then(function (g) {
        if (!g || typeof g.score !== 'number') throw 0;
        g.score = Math.max(0, Math.min(10, Math.round(g.score)));
        g.good = [].concat(g.good || []).slice(0, 3).map(String); g.missing = [].concat(g.missing || []).slice(0, 3).map(String); g.tip = g.tip ? String(g.tip) : '';
        S.xg[L.id] = g; save(); var o = $('#xfb'); if (o) o.innerHTML = xgHtml(g);
      }).catch(function (e) { var o = $('#xfb'); if (o) o.innerHTML = '<p class="note">' + (e && e.code === 'rate_limited' ? 'The tutor is busy. Try again in a minute.' : 'Couldn\'t reach the tutor right now. Your answer is saved.') + '</p>'; });
  }

  /* ---------- the tutor drawer ---------- */
  var tutor = { el: null, msgs: [], lid: null, ac: null };
  function openTutor(L) {
    if (!CAP.sample) return;
    if (!tutor.el) {
      var el = document.createElement('aside'); el.className = 'tutor'; el.setAttribute('aria-label', 'Ask the tutor');
      el.innerHTML = '<div class="tutor-h"><b>Tutor</b><span id="tut-l"></span><button type="button" class="tclose" aria-label="Close the tutor">✕</button></div>' +
        '<div class="tutor-log" id="tut-log" aria-live="polite"></div>' +
        '<div class="tutor-quick" id="tut-q"></div>' +
        '<form class="tutor-f" id="tut-f"><textarea id="tut-in" rows="2" placeholder="Ask anything about this lesson…"></textarea><button type="submit" class="btn">Ask</button></form>';
      document.body.appendChild(el); tutor.el = el;
      el.querySelector('.tclose').addEventListener('click', stopTutor);
      el.querySelector('#tut-f').addEventListener('submit', function (e) { e.preventDefault(); var i = $('#tut-in'); var q = i.value.trim(); if (!q) return; i.value = ''; ask(q); });
      el.querySelector('#tut-in').addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); el.querySelector('#tut-f').requestSubmit(); } });
      el.querySelector('#tut-q').addEventListener('click', function (e) { var b = e.target.closest('[data-q]'); if (b) ask(b.dataset.q); });
    }
    if (tutor.lid !== L.id) { tutor.msgs = []; tutor.lid = L.id; $('#tut-log').innerHTML = '<p class="tnote">I know this lesson and the questions you\'ve missed. Ask me anything, or pick one below.</p>'; }
    $('#tut-l').textContent = L._n + ' ' + plain(view(L).t);
    $('#tut-q').innerHTML = ['Explain this again, simpler', 'Give me a trading example', 'Quiz me with one question', 'How would I use this with a client?'].map(function (q) { return '<button type="button" data-q="' + esc(q) + '">' + esc(q) + '</button>'; }).join('');
    tutor.el.classList.add('open'); document.documentElement.classList.add('tutor-open');
    setTimeout(function () { var i = $('#tut-in'); if (i) i.focus({ preventScroll: true }); }, 50);
  }
  function stopTutor() { if (tutor.ac) tutor.ac.abort(); if (tutor.el) tutor.el.classList.remove('open'); document.documentElement.classList.remove('tutor-open'); }
  function ask(q) {
    var L = LBYID[tutor.lid]; if (!L || !CAP.sample) return;
    var log = $('#tut-log');
    var me = document.createElement('p'); me.className = 'tme'; me.textContent = q; log.appendChild(me);
    var a = document.createElement('div'); a.className = 'tai'; a.textContent = 'Thinking…'; log.appendChild(a); log.scrollTop = log.scrollHeight;
    var missed = (S.miss[L.id] || []).map(function (k) { var x = qByKey(L, k); return x ? plain(x.q) : ''; }).filter(Boolean);
    var pre = 'You are the personal tutor inside a class trainer app. ' + learnerStyle() + ' Keep answers under 170 words unless he asks for more, and end with one short check-in question when it helps.\n\n' +
      lessonBrief(L) + (missed.length ? '\n\nQuestions he has missed on this lesson: ' + missed.join(' | ') : '') + '\n\nHis question: ';
    var msgs = tutor.msgs.concat([{ role: 'user', content: (tutor.msgs.length ? '' : pre) + q }]);
    if (tutor.ac) tutor.ac.abort(); tutor.ac = new AbortController();
    CAP.sample(msgs, { cache: false, signal: tutor.ac.signal, modelTier: 'default', onText: function (e) { a.textContent = e.text; log.scrollTop = log.scrollHeight; } })
      .then(function (r) { a.textContent = r.text; tutor.msgs = msgs.concat([{ role: 'assistant', content: r.text }]).slice(-12); if (tutor.msgs[0].role !== 'user') tutor.msgs.shift(); })
      .catch(function (e) { if (e && e.name === 'AbortError') return; a.textContent = e && e.code === 'rate_limited' ? 'I\'m getting a lot of questions. Try again in a minute.' : e && e.code === 'not_granted' ? 'The tutor is off for this page.' : 'Couldn\'t reach the tutor. Try again.'; });
  }
  function paintAI() {
    var on = !!CAP.sample;
    var c = $('#xchk'); if (c) c.hidden = !on;
    var m = $('#xmic'); if (m) m.hidden = !CAP.dict;
    if (on && curL && !$('[data-act="tutor"]')) { var n = $('.lesson-head .lesson-nav'); if (n) n.insertAdjacentHTML('beforeend', '<button type="button" class="btn" data-act="tutor">Ask the tutor</button>'); }
  }

  /* ---------- question banks + rotation ---------- */
  function norm(q, key, L, from) { var o = q.o.map(function (txt, k) { return { t: txt, ok: k === q.a }; }); return { key: key, lid: L ? L.id : null, q: q.q, o: o, why: q.why, from: from || (L ? 'Lesson ' + L._n : q.from) }; }
  function bank(L) {
    var v = view(L), out = [];
    (v.quiz || []).forEach(function (q, k) { out.push(norm(q, 'b' + k, L)); });
    (S.gen[L.id] || []).forEach(function (q, k) { out.push(norm(q, 'g' + k, L, 'Lesson ' + L._n + ' · fresh')); });
    return out;
  }
  function qByKey(L, key) { var b = bank(L); for (var i = 0; i < b.length; i++) if (b[i].key === key) return b[i]; return null; }
  function draw(L) {
    var all = bank(L), seen = S.seen[L.id] || [], miss = S.miss[L.id] || [];
    var unseen = shuffle(all.filter(function (q) { return seen.indexOf(q.key) < 0; }));
    var review = shuffle(all.filter(function (q) { return miss.indexOf(q.key) >= 0 && seen.indexOf(q.key) >= 0; }));
    var pick = review.slice(0, 1).concat(unseen).slice(0, PER_QUIZ);
    if (pick.length < PER_QUIZ) { var rest = shuffle(all.filter(function (q) { return pick.indexOf(q) < 0; })); pick = pick.concat(rest).slice(0, PER_QUIZ); }
    var fresh = unseen.length;
    var keys = pick.map(function (q) { return q.key; });
    S.seen[L.id] = seen.filter(function (k) { return keys.indexOf(k) < 0; }).concat(keys);
    if (S.seen[L.id].length >= all.length) S.seen[L.id] = keys; /* bank used up: start a new lap */
    save();
    /* spaced review across lessons: one question missed in an EARLIER lesson comes back here */
    var out = shuffle(pick), ord = LESSONS.indexOf(L), olds = [];
    for (var oi = 0; oi < ord; oi++) { var OL = LESSONS[oi]; if (!ready(OL)) continue; (S.miss[OL.id] || []).forEach(function (k) { var oq = qByKey(OL, k); if (oq) { oq.from = 'Review · Lesson ' + OL._n; olds.push(oq); } }); }
    /* refreshed lessons (Stuck? Refresh it) come back too, ahead of ordinary misses */
    var rfq = [];
    Object.keys(S.rf || {}).forEach(function (rid) { if (rid === L.id) return; var RL = LESSONS.filter(function (x) { return x.id === rid; })[0]; if (!RL || !ready(RL)) return; var bq = shuffle(bank(RL))[0]; if (bq) { bq.from = 'Refresher review · Lesson ' + RL._n; bq.rf = 1; rfq.push(bq); } });
    if ((rfq.length || olds.length) && out.length >= PER_QUIZ) out[out.length - 1] = shuffle(rfq.length ? rfq : olds)[0];
    return { qs: out, fresh: fresh };
  }
  function moreQuestions(L, out) {
    if (!CAP.sample) return;
    out.innerHTML = '<p class="note">Writing 5 brand-new questions…</p>';
    var have = bank(L).map(function (q) { return plain(q.q); });
    CAP.sample.json(learnerStyle() + '\n\n' + lessonBrief(L) + '\n\nWrite 5 NEW multiple-choice questions on this lesson that test real understanding (apply it, spot the mistake, pick for a client situation), not word recall. Do not repeat these:\n- ' + have.join('\n- ') +
      '\n\nReturn JSON only: [{"q": question, "o": [4 options], "a": index of the correct option 0-3, "why": one-sentence explanation}]', { modelTier: 'default' })
      .then(function (arr) {
        if (!Array.isArray(arr)) throw 0;
        var ok = arr.filter(function (q) { return q && typeof q.q === 'string' && Array.isArray(q.o) && q.o.length === 4 && q.a >= 0 && q.a < 4; })
          .map(function (q) { return { q: esc(q.q), o: q.o.map(function (x) { return esc(String(x)); }), a: q.a | 0, why: esc(String(q.why || '')) }; });
        if (!ok.length) throw 0;
        S.gen[L.id] = (S.gen[L.id] || []).concat(ok).slice(-30); save();
        out.innerHTML = '<p class="note">' + ok.length + ' new questions added to this lesson\'s bank.</p><div class="actions"><button type="button" class="btn" data-act="lquiz">Take the quiz</button></div>';
      }).catch(function () { out.innerHTML = '<p class="note">Couldn\'t make new questions right now. Try again later.</p>'; });
  }

  /* ---------- quiz runner (lesson, unit, final, mixed) ---------- */
  var quiz = null;
  function runQuiz(pane, qs, ctx) {
    if (!qs || !qs.length) { pane.innerHTML = '<p>No questions yet.</p>'; return; }
    quiz = { qs: qs.map(function (q) { return { key: q.key, lid: q.lid, q: q.q, o: shuffle(q.o), why: q.why, from: q.from, rf: q.rf }; }), i: 0, right: 0, missed: [], got: [], ctx: ctx, pane: pane };
    askQ();
  }
  function askQ() {
    var Q = quiz.qs[quiz.i], pane = quiz.pane;
    pane.innerHTML = '<div class="qhead"><span class="meta">Question <b>' + (quiz.i + 1) + '</b> of ' + quiz.qs.length + '</span><span class="meta">Right so far <b>' + quiz.right + '</b></span></div>' +
      '<div class="qcard"><span class="kind">' + (Q.from ? esc(Q.from) : 'Check yourself') + '</span><div class="q">' + rich(Q.q) + '</div><div class="opts">' +
      Q.o.map(function (o, k) { return '<button type="button" class="opt' + (o.ok ? ' key' : '') + '" data-o="' + k + '"><span class="k">' + 'ABCD'.charAt(k) + '</span><span>' + rich(o.t) + '</span></button>'; }).join('') + '</div><div class="qfb"></div></div>';
    $$('.opt', pane).forEach(function (b) {
      b.addEventListener('click', function () {
        var pick = Q.o[+b.dataset.o];
        $$('.opt', pane).forEach(function (x, k) { x.disabled = true; if (Q.o[k].ok) x.classList.add('right'); });
        if (pick.ok) { quiz.right++; quiz.got.push(Q); } else { b.classList.add('wrong'); quiz.missed.push(Q); }
        var last = quiz.i === quiz.qs.length - 1;
        $('.qfb', pane).innerHTML = '<div class="fb ' + (pick.ok ? 'ok' : 'no') + '"><strong>' + (pick.ok ? 'Correct' : 'Not quite') + '</strong><p>' + rich(Q.why || '') + '</p></div>' +
          '<div class="actions"><button type="button" class="btn qn">' + (last ? 'See score' : 'Next question ›') + '</button>' +
          (!pick.ok && CAP.sample && Q.lid ? '<button type="button" class="btn ghost" data-act="whywrong">Why was I wrong?</button>' : '') + '</div>';
        var n = $('.qn', pane); n.focus({ preventScroll: true });
        n.addEventListener('click', function () { if (last) finishQ(); else { quiz.i++; askQ(); } });
        var w = $('[data-act="whywrong"]', pane);
        if (w) w.addEventListener('click', function () { var L = LBYID[Q.lid]; openTutor(L); ask('I picked "' + plain(pick.t) + '" for: "' + plain(Q.q) + '". The right answer was "' + plain(Q.o.filter(function (o) { return o.ok; })[0].t) + '". Why was my pick wrong?'); });
      });
    });
  }
  function track() {
    quiz.missed.forEach(function (q) { if (!q.lid) return; var m = S.miss[q.lid] || []; if (m.indexOf(q.key) < 0) m.push(q.key); S.miss[q.lid] = m; });
    quiz.got.forEach(function (q) { if (q.rf && q.lid && S.rf[q.lid]) delete S.rf[q.lid]; });
    quiz.got.forEach(function (q) { if (!q.lid || !S.miss[q.lid]) return; S.miss[q.lid] = S.miss[q.lid].filter(function (k) { return k !== q.key; }); if (!S.miss[q.lid].length) delete S.miss[q.lid]; });
  }
  function finishQ() {
    var pct = Math.round(quiz.right / quiz.qs.length * 100), c = quiz.ctx, pane = quiz.pane, note = '';
    track();
    if (c.kind === 'lesson') { if (!(S.lb[c.L.id] >= pct)) S.lb[c.L.id] = pct; note = pct >= MASTER ? ' · lesson mastered' : ' · get 5 of 5 to master it'; }
    else if (c.kind === 'unit') { if (!(S.best[c.u.id] >= pct)) S.best[c.u.id] = pct; note = c.u.lessons ? (pct >= MASTER ? ' · checkpoint passed' : ' · 100% passes the checkpoint') : (pct >= MASTER ? ' · unit mastered' : ' · get 100% to master it'); }
    else if (c.kind === 'final') { if (!(S.final >= pct)) S.final = pct; note = pct >= 80 ? ' · exam ready' : ' · aim for 80%+'; }
    else if (!(S.mixed >= pct)) S.mixed = pct;
    save(); levels(); weak(); radar();
    var more = c.kind === 'lesson' && c.fresh < PER_QUIZ && CAP.sample;
    pane.innerHTML = '<div class="done"><div class="big">' + pct + '%</div><p>' + quiz.right + ' of ' + quiz.qs.length + ' right' + note + '</p></div>' +
      (quiz.missed.length ? '<div class="missed"><b>Review these:</b><ul>' + quiz.missed.map(function (q) { return '<li>' + rich(q.q) + ' <i>' + rich(q.why || '') + '</i></li>'; }).join('') + '</ul></div>' : '') +
      '<div class="actions"><button type="button" class="btn" data-act="again">' + (c.kind === 'lesson' ? 'New questions' : 'Try again') + '</button>' +
      (more ? '<button type="button" class="btn ghost" data-act="more">Make 5 brand-new questions</button>' : '') + '</div>' +
      (c.kind === 'lesson' && c.fresh < PER_QUIZ ? '<p class="note">' + (c.fresh ? 'Only ' + c.fresh + ' questions in this set were new to you.' : 'You\'ve seen every question in this lesson\'s bank.') + (CAP.sample ? ' The tutor can write brand-new ones.' : '') + '</p>' : '') + '<div id="moreq"></div>';
    $('[data-act="again"]', pane).addEventListener('click', function () { again(c); });
    var m = $('[data-act="more"]', pane); if (m) m.addEventListener('click', function () { moreQuestions(c.L, $('#moreq', pane)); });
  }
  function again(c) {
    if (c.kind === 'lesson') startLessonQuiz(c.L);
    else if (c.kind === 'unit') { if (c.u.lessons) checkpoint(c.u); else runQuiz(quiz.pane, v1Bank(c.u), c); }
    else if (c.kind === 'final') finalExam($('#panel'));
    else mixed($('#panel'));
  }
  function startLessonQuiz(L) { var box = $('#lq'); if (!box) return; var d = draw(L); runQuiz(box, d.qs, { kind: 'lesson', L: L, fresh: d.fresh }); }
  function v1Bank(u) { return (view(u).quiz || u.quiz || []).map(function (q, k) { return norm(q, 'u' + k, null, q.from); }); }
  function everything() {
    var all = [];
    D.units.forEach(function (u, i) {
      (u.lessons || []).filter(ready).forEach(function (L) { (L.quiz || []).forEach(function (q, k) { all.push(norm(q, 'b' + k, L)); }); });
      (u.quiz || []).forEach(function (q, k) { all.push(norm(q, 'u' + k, null, 'Unit ' + (i + 1) + ' · ' + u.title)); });
    });
    return all;
  }
  function mixed(P) {
    P.hidden = false;
    P.innerHTML = '<div class="panel-head"><span class="tag">Every unit</span><h2>Mixed test</h2><p>Ten random questions. Run it before an exam.</p></div><div class="pane" id="pane"></div>';
    runQuiz($('#pane'), shuffle(everything()).slice(0, 10), { kind: 'mixed' });
  }
  function finalExam(P) {
    P.hidden = false;
    P.innerHTML = '<div class="panel-head"><span class="tag">Whole class</span><h2>Practice final</h2><p>30 questions from every unit, weighted toward lessons you\'ve missed. 80% or better means you\'re ready.</p></div><div class="pane" id="pane"></div>';
    var all = everything(), weakKeys = {};
    Object.keys(S.miss).forEach(function (lid) { (S.miss[lid] || []).forEach(function (k) { weakKeys[lid + '|' + k] = 1; }); });
    var weakQs = all.filter(function (q) { return q.lid && weakKeys[q.lid + '|' + q.key]; });
    var pick = shuffle(weakQs).slice(0, 8); pick = pick.concat(shuffle(all.filter(function (q) { return pick.indexOf(q) < 0; }))).slice(0, 30);
    runQuiz($('#pane'), shuffle(pick), { kind: 'final' });
  }

  /* ---------- v1 unit panel (units with no lessons yet) ---------- */
  function v1Panel(P, u) {
    var i = D.units.indexOf(u);
    var tabs = [['learn', 'Learn'], ['quiz', 'Practice'], ['teach', 'Teach it back'], ['res', 'Resources']];
    P.innerHTML = '<div class="panel-head"><span class="tag">Unit ' + (i + 1) + ' of ' + D.units.length + '</span><h2>' + esc(u.title) + '</h2><p>' + rich(u.sum) + '</p>' +
      '<div class="chip-row">' + (u.lanes || []).map(function (l) { return '<span>FDE · ' + esc(LANES[l]) + '</span>'; }).join('') + '</div></div>' +
      '<div class="tabs" role="tablist">' + tabs.map(function (x, k) { return '<button type="button" class="tab' + (tab === x[0] ? ' on' : '') + '" role="tab" aria-selected="' + (tab === x[0]) + '" data-tab="' + x[0] + '"><b>' + (k + 1) + '</b>' + x[1] + '</button>'; }).join('') + '</div>' +
      '<div class="pane" id="pane"></div>' +
      (u.lessons && u.lessons.length ? '<div class="chunk upcoming"><h3>Full lessons for this unit</h3><p class="note">Being written now. Until then, use the overview and practice above.</p><ol class="lessons">' + u.lessons.map(function (L) { return '<li><button type="button" class="ls soon" disabled><span class="ln">' + esc(L._n) + '</span><span class="lt"><b>' + esc(L.t) + '</b><small>' + (L.skill ? 'FDE skill · ' + esc(L.skill) : 'Coming soon') + '</small></span><span class="lst"></span></button></li>'; }).join('') + '</ol></div>' : '');
    var pane = $('#pane');
    if (tab === 'learn') v1Learn(pane, u);
    else if (tab === 'quiz') runQuiz(pane, v1Bank(u), { kind: 'unit', u: u });
    else if (tab === 'teach') v1Teach(pane, u);
    else v1Res(pane, u);
  }
  function v1Learn(pane, u, embedded) {
    if (!(u.learn && u.learn.length) && !(u.terms && u.terms.length)) { pane.innerHTML = '<p>The lessons for this unit are being written. The list is below.</p>'; return; }
    var h = (u.learn || []).map(function (c) {
      return '<div class="chunk"><h3>' + esc(c.h) + '</h3>' + para(c.p) + bullets(c.list) + (c.ex ? '<span class="ex good"><span class="lbl good">Example</span>' + rich(c.ex) + '</span>' : '') + '</div>';
    }).join('');
    if (u.terms && u.terms.length) h += '<div class="chunk"><h3>Key terms</h3><div class="tablewrap"><table class="terms"><thead><tr><th>Term</th><th>Plain English</th></tr></thead><tbody>' +
      u.terms.map(function (r) { return '<tr><td>' + esc(r[0]) + '</td><td>' + rich(r[1]) + '</td></tr>'; }).join('') + '</tbody></table></div></div>';
    if (u.fde) h += '<div class="callout fde"><span class="ic" aria-hidden="true">◆</span><div><h4>FDE lens</h4><p>' + rich(u.fde) + '</p></div></div>';
    if (!embedded && u.terms && u.terms.length > 2) h += '<div class="chunk"><h3>Flashcards</h3><p class="note">Tap a card to flip it.</p><div class="flash">' + u.terms.map(function (r, k) { return '<button type="button" data-tfc="' + k + '" aria-label="Flashcard: ' + esc(r[0]) + '"><b>' + esc(r[0]) + '</b></button>'; }).join('') + '</div></div>';
    if (!embedded) h += '<div class="actions"><button type="button" class="btn" data-tab="quiz">Practice this unit ›</button><button type="button" class="btn ghost" data-tab="res">See resources</button></div>';
    pane.innerHTML = h;
    $$('[data-tfc]', pane).forEach(function (b) {
      b.addEventListener('click', function () { var r = u.terms[+b.dataset.tfc], on = b.classList.toggle('on'); b.innerHTML = on ? rich(r[1]) : '<b>' + esc(r[0]) + '</b>'; });
    });
  }
  function v1Res(pane, u) {
    pane.innerHTML = (u.res && u.res.length ? '<div class="res">' + u.res.map(card).join('') + '</div>' : '<p>Resources for this unit are in the learning path below.</p>') +
      '<p class="note">Links open in a new tab. Free unless marked otherwise.</p>' +
      '<div class="actions"><button type="button" class="btn" data-tab="quiz">Practice ›</button></div>';
  }
  function card(r) {
    var paid = /paid|\$/i.test(r.tag || '');
    return '<a href="' + esc(r.u) + '" target="_blank" rel="noopener" data-mt-ext><em class="' + (paid ? '' : 'free') + '">' + esc(r.tag || 'Free') + '</em><b>' + esc(r.t) + '</b><span>' + rich(r.s || '') + '</span></a>';
  }
  function v1Teach(pane, u) {
    var checks = ['I explained it with no jargon (or defined every term I used).', 'I gave a real example, ideally from trading, my clients, or my apps.', 'I said how an FDE would use this on a client job.'];
    var c = S.tbc[u.id] || [];
    pane.innerHTML = '<div class="tb"><label for="tbx">' + rich(u.teach || 'Explain this unit like you are teaching a client who has never heard of it.') + '</label>' +
      '<textarea id="tbx" placeholder="Type it in your own words...">' + esc(S.tb[u.id] || '') + '</textarea>' +
      '<ul class="checks">' + checks.map(function (x, k) { return '<li><label><input type="checkbox" data-ck="' + k + '"' + (c[k] ? ' checked' : '') + '>' + esc(x) + '</label></li>'; }).join('') + '</ul>' +
      '<div class="saved" id="tbs">' + (S.tb[u.id] ? 'Saved' : 'Saves as you type') + '</div></div>';
    var ta = $('#tbx'), tm = 0;
    var keep = function () { clearTimeout(tm); tm = 0; S.tb[u.id] = ta.value; save(); var s = $('#tbs'); if (s) s.textContent = 'Saved ' + new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); };
    ta.addEventListener('input', function () { clearTimeout(tm); tm = setTimeout(keep, 400); });
    ta.addEventListener('blur', function () { if (tm) keep(); });
    flushTeach = function () { if (tm) keep(); };
    $$('[data-ck]', pane).forEach(function (b) { b.addEventListener('change', function () { var a = S.tbc[u.id] || []; a[+b.dataset.ck] = b.checked; S.tbc[u.id] = a; save(); }); });
  }

  /* ---------- class-wide boxes ---------- */
  function boxes() {
    var F = D.fde || {};
    $('#fde').innerHTML = '<h3>How this class makes you an FDE</h3><p>' + rich(F.big || '') + '</p>' +
      (F.lanes ? '<div class="fde-strip">' + Object.keys(F.lanes).map(function (k) { return '<div><b>' + esc(LANES[k] || k) + '</b><span>' + rich(F.lanes[k]) + '</span></div>'; }).join('') + '</div>' : '');
    $('#path').innerHTML = '<h3>Learning path</h3><p>The best free material for this class, in the order to use it. Your professor\'s readings go on top once the syllabus is in.</p><ol class="path">' +
      (D.path || []).map(function (p) {
        var ln = function (u, label, cls) { var ext = /^https?:/.test(u); return '<a class="btn ' + cls + '" href="' + esc(u) + '"' + (ext ? ' target="_blank" rel="noopener" data-mt-ext' : ' data-ret="1"') + '>' + esc(label) + '</a>'; };
        return '<li><div><b>' + esc(p.t) + '</b><span>' + rich(p.s) + (p.tag ? ' · <i>' + esc(p.tag) + '</i>' : '') + '</span>' +
          '<span class="path-acts">' + (p.start ? ln(p.start.u, p.start.t || 'Start the course ›', '') + ln(p.u, 'Course page', 'ghost') : ln(p.u, p.open || 'Open ›', '')) + '</span></div></li>'; }).join('') + '</ol>';
    var M = D.mission;
    if (M) {
      var done = S.ms || {};
      $('#mission').innerHTML = '<h3>FDE mission · ' + esc(M.title) + '</h3><p>' + rich(M.why) + '</p><ol>' +
        M.steps.map(function (s, k) { return '<li><label><input type="checkbox" data-ms="' + k + '"' + (done[k] ? ' checked' : '') + '> ' + rich(s) + '</label></li>'; }).join('') + '</ol>' +
        '<div class="deliver"><b>Show a client:</b> ' + rich(M.deliver) + '</div>' + (M.stretch ? '<p class="note">Stretch: ' + rich(M.stretch) + '</p>' : '');
      $$('[data-ms]', $('#mission')).forEach(function (b) { b.addEventListener('change', function () { S.ms[+b.dataset.ms] = b.checked; save(); }); });
    } else $('#mission').hidden = true;
    var C = D.capstone, cap = $('#capstone');
    if (C) {
      cap.hidden = false;
      cap.innerHTML = '<h3>Capstone · ' + esc(C.title) + '</h3>' + (C.client ? '<p class="meta"><b>Client:</b> ' + rich(C.client) + '</p>' : '') + '<p>' + rich(C.brief || '') + '</p>' +
        '<ol>' + (C.steps || []).map(function (s, k) { return '<li><label><input type="checkbox" data-cap="' + k + '"' + (S.cap[k] ? ' checked' : '') + '> ' + rich(s.t || s) + (s.after ? ' <span class="note">(after Unit ' + esc(s.after) + ')</span>' : '') + '</label></li>'; }).join('') + '</ol>' +
        (C.deliver ? '<div class="deliver"><b>Portfolio page:</b> ' + rich(C.deliver) + '</div>' : '') + (C.real ? '<p class="note">' + rich(C.real) + '</p>' : '');
      $$('[data-cap]', cap).forEach(function (b) { b.addEventListener('change', function () { S.cap[+b.dataset.cap] = b.checked; save(); }); });
    }
    var T = D.cert, ce = $('#cert');
    if (T) {
      ce.hidden = false;
      ce.innerHTML = '<h3>Certification track · ' + esc(T.name) + '</h3><p>' + rich(T.why || '') + '</p>' +
        (T.domains ? '<div class="tablewrap"><table class="terms"><thead><tr><th>Exam domain</th><th>Weight</th><th>Lessons that cover it</th></tr></thead><tbody>' + T.domains.map(function (d) { return '<tr><td>' + esc(d[0]) + '</td><td>' + esc(d[1]) + '</td><td>' + esc(d[2] || '') + '</td></tr>'; }).join('') + '</tbody></table></div>' : '') +
        (T.plan ? '<p class="note">' + rich(T.plan) + '</p>' : '') + (T.u ? '<p><a href="' + esc(T.u) + '" target="_blank" rel="noopener" data-mt-ext>Official exam guide</a>' + (T.date ? ' · checked ' + esc(T.date) : '') + '</p>' : '');
    }
    var I = D.interview, iv = $('#interview');
    if (I && I.length) {
      iv.hidden = false;
      iv.innerHTML = '<h3>FDE interview prep</h3><p>Questions an FDE hiring panel asks about this class. Try your own answer first, then open the model answer.</p>' +
        I.map(function (x) { return '<details class="iq"><summary>' + rich(x.q) + '</summary><p>' + rich(x.a) + '</p></details>'; }).join('');
    }
    var cards = [];
    LESSONS.filter(ready).forEach(function (L) { (view(L).cards || []).forEach(function (c) { cards.push([c[0], c[1], L._n]); }); });
    var ch = $('#cheat');
    if (cards.length) {
      ch.hidden = false;
      ch.innerHTML = '<h3>Cheat sheet</h3><p>Every key term from the lessons so far, in one place.</p><div class="tablewrap"><table class="terms"><thead><tr><th>Term</th><th>Plain English</th><th>Lesson</th></tr></thead><tbody>' +
        cards.map(function (r) { return '<tr><td>' + rich(r[0]) + '</td><td>' + rich(r[1]) + '</td><td><a href="#l-' + esc(LESSONS.filter(function (L) { return L._n === r[2]; })[0].id) + '">' + esc(r[2]) + '</a></td></tr>'; }).join('') + '</tbody></table></div>';
    }
    var Y = D.syllabus || {};
    $('#syllabus').innerHTML = '<h3>Syllabus</h3><p>' + (Y.loaded ? 'Loaded from your professor\'s syllabus.' : 'Not loaded yet. These units come from MDC\'s official course outline' + (Y.source ? ' (<a href="' + esc(Y.source) + '" target="_blank" rel="noopener" data-mt-ext>see it</a>)' : '') + '. When the class starts, upload the syllabus and Claude maps your weekly topics to these lessons and puts the due dates on your desk.') + '</p>' +
      '<div class="syl">' + (Y.info || [['Professor', 'TBA'], ['Textbook', 'TBA'], ['Exams', 'TBA']]).map(function (r) { return '<div><b>' + esc(r[0]) + '</b><span>' + rich(r[1]) + '</span></div>'; }).join('') + '</div>';
  }
  function weak() {
    var w = D.units.filter(function (u) { return !(u.lessons && u.lessons.length) && typeof S.best[u.id] === 'number' && S.best[u.id] < MASTER; });
    var wl = LESSONS.filter(function (L) { return (S.miss[L.id] || []).length || (typeof S.lb[L.id] === 'number' && S.lb[L.id] < MASTER); });
    var W = $('#weak');
    W.innerHTML = '<h3>Weak spots</h3>' + (w.length || wl.length ? '<p>Tried but not mastered yet. The tutor and the practice final lean on these:</p><ul>' +
      wl.map(function (L) { var m = (S.miss[L.id] || []).length; return '<li><a href="#l-' + esc(L.id) + '">' + esc(L._n + ' ' + L.t) + '</a>' + (typeof S.lb[L.id] === 'number' ? ' · best ' + S.lb[L.id] + '%' : '') + (m ? ' · ' + m + ' missed question' + (m > 1 ? 's' : '') : '') + '</li>'; }).join('') +
      w.map(function (u) { return '<li><a href="#u-' + esc(u.id) + '">' + esc(u.title) + '</a> · best ' + S.best[u.id] + '%</li>'; }).join('') + '</ul>' : '<p>None yet. Anything you miss in a quiz shows up here.</p>');
  }
  function radar() {
    var R = $('#radar'), ls = laneScores(), keys = ['S', 'A', 'I', 'L'], cx = 110, cy = 110, rad = 80;
    var pts = keys.map(function (k, i) { var a = -Math.PI / 2 + i * Math.PI / 2, v = ls[k] == null ? 0 : Math.max(.04, ls[k]); return [cx + Math.cos(a) * rad * v, cy + Math.sin(a) * rad * v]; });
    var axes = keys.map(function (k, i) { var a = -Math.PI / 2 + i * Math.PI / 2, x = cx + Math.cos(a) * rad, y = cy + Math.sin(a) * rad, lx = cx + Math.cos(a) * (rad + 18), ly = cy + Math.sin(a) * (rad + 18);
      return '<line x1="' + cx + '" y1="' + cy + '" x2="' + x + '" y2="' + y + '"/><text x="' + (i === 1 ? lx - 10 : i === 3 ? lx + 10 : lx) + '" y="' + (ly + 4) + '" text-anchor="' + (i === 1 ? 'start' : i === 3 ? 'end' : 'middle') + '">' + LANES[k] + (ls[k] == null ? '' : ' ' + Math.round(ls[k] * 100) + '%') + '</text>'; }).join('');
    var rings = [.25, .5, .75, 1].map(function (f) { return '<polygon class="ring" points="' + keys.map(function (k, i) { var a = -Math.PI / 2 + i * Math.PI / 2; return (cx + Math.cos(a) * rad * f) + ',' + (cy + Math.sin(a) * rad * f); }).join(' ') + '"/>'; }).join('');
    var sk = skillScores();
    R.innerHTML = '<h3>FDE skill radar</h3><p>How much of each part of the FDE job this class has trained so far. It feeds the brain on your desk and FDE Lab\'s client simulations.</p>' +
      '<div class="radar"><svg viewBox="-80 0 380 225" role="img" aria-label="Skill radar">' + rings + axes + '<polygon class="you" points="' + pts.map(function (p) { return p.join(','); }).join(' ') + '"/></svg>' +
      (sk.length ? '<ul class="skills">' + sk.map(function (s) { return '<li><span>' + esc(s.k) + '</span><span class="bar"><i style="width:' + Math.round(s.v * 100) + '%"></i></span><b>' + Math.round(s.v * 100) + '%</b></li>'; }).join('') + '</ul>' : '') + '</div>';
  }

  /* ---------- student copy (no progress, no notes, no name) ---------- */
  function studentCopy(btn) {
    if (!CAP.dl) return;
    btn.disabled = true; btn.textContent = 'Building…';
    var files = ['ct.css', 'ct-engine.js', 'ct-data/' + D.id + '.js'];
    Promise.all(files.map(function (f) { return fetch(f).then(function (r) { if (!r.ok) throw 0; return r.text(); }); }))
      .then(function (t) {
        var safe = function (s) { return s.replace(/<\/(script|style)/gi, '<\\/$1'); };
        var data = t[2].replace(/learner\s*:\s*(['"]).*?\1\s*,?/g, '');
        var html = '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>' + esc(D.code + ' ' + D.name) + ' · student copy</title>' +
          '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@700;800;900&family=Atkinson+Hyperlegible:wght@400;700&display=swap"><style>' + safe(t[0]) + '</style></head><body><div class="wrap" id="ct"></div>' +
          '<script>window.CT_STUDENT=true;<\/script><script>' + safe(data) + '<\/script><script>' + safe(t[1]) + '<\/script></body></html>';
        return CAP.dl.save({ filename: D.id + '-student-copy.html', data: html });
      })
      .then(function () { btn.textContent = 'Saved'; }, function (e) { btn.textContent = e && e.code === 'declined' ? 'Student copy' : 'Couldn\'t build it'; })
      .then(function () { setTimeout(function () { btn.disabled = false; btn.textContent = 'Student copy'; }, 2500); });
  }

  /* ---------- exam countdown: dates from the syllabus (D.exams) or added here (S.exams) ---------- */
  function today0() { var d = new Date(); d.setHours(0, 0, 0, 0); return d; }
  function parseDay(s) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; }
  function allExams() {
    var list = (D.exams || []).map(function (e, i) { return { k: 'd' + i, name: e.name, date: e.date, units: e.units || [], fixed: true }; });
    Object.keys(S.exams || {}).forEach(function (k) { var e = S.exams[k]; if (e && e.date) list.push({ k: k, name: e.name, date: e.date, units: e.units || [] }); });
    var t = today0();
    return list.filter(function (e) { var d = parseDay(e.date); return d && d >= t; }).sort(function (a, b) { return a.date < b.date ? -1 : 1; });
  }
  function examUnits(e) { var u = e.units.length ? e.units : D.units.map(function (x) { return x.id; }); return D.units.filter(function (x) { return u.indexOf(x.id) >= 0; }); }
  function exams() {
    var E = $('#examcd'); if (!E || STUDENT) { if (E) E.hidden = true; return; }
    var list = allExams(), nx = list[0], h = '';
    if (nx) {
      var days = Math.round((parseDay(nx.date) - today0()) / 864e5), us = examUnits(nx);
      var todo = []; us.forEach(function (u) { (u.lessons || []).filter(ready).forEach(function (L) { if (lfrac(L) < 1) todo.push(L); }); if (!(u.lessons || []).some(ready) && !(S.best[u.id] >= MASTER)) todo.push({ unit: u }); });
      h += '<div class="ex-main"><div class="ex-days"><b>' + (days === 0 ? 'Today' : days) + '</b><span>' + (days === 0 ? '' : days === 1 ? 'day' : 'days') + '</span></div>' +
        '<div class="ex-what"><span class="tag">Next exam</span><h3>' + esc(nx.name) + '</h3><p>' + esc(parseDay(nx.date).toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' })) + ' · covers ' + esc(us.map(function (u) { return 'Unit ' + (D.units.indexOf(u) + 1); }).join(', ')) + '</p>' +
        (todo.length ? '<p class="ex-todo"><b>Review first:</b> ' + todo.slice(0, 6).map(function (L) { return L.unit ? '<a href="#u-' + esc(L.unit.id) + '">' + esc(L.unit.title) + '</a>' : '<a href="#l-' + esc(L.id) + '">' + esc(L._n + ' ' + L.t) + '</a>'; }).join(' · ') + (todo.length > 6 ? ' · +' + (todo.length - 6) + ' more' : '') + '</p>' : '<p class="ex-todo">Everything this exam covers is mastered. Run a practice set to stay sharp.</p>') +
        '<div class="actions"><button type="button" class="btn" data-act="exprac" data-k="' + esc(nx.k) + '">Practice for this exam</button>' + (nx.fixed ? '' : '<button type="button" class="btn ghost" data-act="exdel" data-k="' + esc(nx.k) + '">Remove</button>') + '</div></div></div>';
      if (list.length > 1) h += '<p class="note">After that: ' + list.slice(1, 4).map(function (e) { return esc(e.name) + ' (' + esc(parseDay(e.date).toLocaleDateString([], { month: 'short', day: 'numeric' })) + ')'; }).join(' · ') + '</p>';
    } else h += '<p class="ex-empty"><b>No exam dates yet.</b> They load from your syllabus once you upload it, or add one now.</p>';
    h += '<details class="ex-add"><summary>Add an exam date</summary><form id="exform"><label>Name<input name="n" required maxlength="60" placeholder="Midterm"></label><label>Date<input name="d" type="date" required></label>' +
      '<fieldset><legend>Covers (leave blank for all units)</legend>' + D.units.map(function (u, i) { return '<label class="exu"><input type="checkbox" name="u" value="' + esc(u.id) + '"> ' + (i + 1) + '. ' + esc(u.title) + '</label>'; }).join('') + '</fieldset>' +
      '<button type="submit" class="btn">Save exam</button></form></details>';
    E.innerHTML = h;
    var f = $('#exform'); if (f) f.addEventListener('submit', function (ev) {
      ev.preventDefault(); var n = f.elements.n.value.trim(), d = f.elements.d.value; if (!n || !parseDay(d)) return;
      S.exams['e' + Date.now()] = { name: n, date: d, units: $$('input[name="u"]:checked', f).map(function (x) { return x.value; }) }; save(); exams();
    });
  }
  function examPractice(k) {
    var e = allExams().filter(function (x) { return x.k === k; })[0]; if (!e) return;
    var ids = examUnits(e).map(function (u) { return u.id; }), all = everything().filter(function (q) { var L = q.lid && LBYID[q.lid]; return L ? ids.indexOf(L._u.id) >= 0 : true; });
    var uq = []; D.units.forEach(function (u, i) { if (ids.indexOf(u.id) >= 0) (u.quiz || []).forEach(function (q, j) { uq.push(norm(q, 'u' + j, null, 'Unit ' + (i + 1) + ' · ' + u.title)); }); });
    var pool = all.filter(function (q) { return q.lid; }).concat(uq);
    var P = $('#panel'); cur = 'final'; curL = null; levels(); P.hidden = false;
    P.innerHTML = '<div class="panel-head"><span class="tag">Exam practice</span><h2>' + esc(e.name) + '</h2><p>20 questions from the units this exam covers, leaning on what you\'ve missed.</p></div><div class="pane" id="pane"></div>';
    runQuiz($('#pane'), shuffle(pool).slice(0, 20), { kind: 'mixed' }); scrollPanel();
  }

  /* ---------- certification plan: the whole degree, this class highlighted ---------- */
  var CERT_PLAN = [
    { when: 'May 2027', name: 'AWS Certified Cloud Practitioner (CLF-C02)', from: ['cts1145'], why: 'Fresh off Cloud Essentials; the base for every AWS cert after it.' },
    { when: 'June 2027', name: 'AWS Certified AI Practitioner (AIF-C01)', from: ['cai1001c'], why: 'Locks in AI Thinking while it\'s fresh. Pairs with Cloud Practitioner.' },
    { when: 'July 2027', name: 'Microsoft Azure Data Fundamentals (DP-900)', from: ['cgs1540c'], why: 'Database Concepts covers almost all of it. Never expires.' },
    { when: 'Aug 2027 (optional)', name: 'CompTIA Tech+', from: ['cgs1060c'], why: 'Only if a job asks for it; Intro to Computer Tech lines up with it.' },
    { when: 'Jan 2028', name: 'AWS Certified Machine Learning Engineer – Associate (MLA-C01)', from: ['cai2100c', 'cai2300c', 'cai2840c'], why: 'The step up after ML, NLP and Vision: proves you can build and deploy models.' },
    { when: 'May 2028', name: 'Capstone portfolio + FDE interviews', from: ['cai2820c'], why: 'Your graduation project is your strongest credential. Pair it with your certs on your resume.' }
  ];
  function certPlan() {
    var B = $('#certplan'); if (!B) return;
    B.innerHTML = '<h3>Certification plan</h3><p>Which certification to take after which semester, so each one rides on a class you just finished. Exam versions and prices change, so check the official page before booking.</p><ol class="cplan">' +
      CERT_PLAN.map(function (c) { var mine = c.from.indexOf(D.id) >= 0; return '<li class="' + (mine ? 'mine' : '') + '"><span class="cw">' + esc(c.when) + '</span><span><b>' + esc(c.name) + '</b>' + (mine ? ' <em>this class</em>' : '') + '<small>' + esc(c.why) + '</small></span></li>'; }).join('') + '</ol>';
  }

  /* ---------- events ---------- */
  root.addEventListener('click', function (e) {
    var t = e.target;
    var act = t.closest('[data-act]');
    if (act) {
      var a = act.dataset.act;
      if (a === 'teacher') { S.teacher = !S.teacher; save(); paintBar(); return; }
      if (a === 'lang') { S.lang = S.lang === 'es' ? 'en' : 'es'; save(); paintBar(); panel(); boxes(); return; }
      if (a === 'final') { openUnit('final'); return; }
      if (a === 'map') { goMap(); return; }
      if (a === 'exprac') { examPractice(act.dataset.k); return; }
      if (a === 'exdel') { delete S.exams[act.dataset.k]; save(); exams(); return; }
      if (a === 'student') { studentCopy(act); return; }
      if (a === 'tutor' && curL) { openTutor(LBYID[curL]); return; }
      if (a === 'lquiz' && curL) { startLessonQuiz(LBYID[curL]); return; }
      if (a === 'checkpoint') { var u = unitOf(cur); if (u && u.lessons) { curL = null; checkpoint(u); scrollPanel(); } return; }
      if (a === 'overview') { var u2 = unitOf(cur), box = $('#uov'); if (u2 && box) { if (box.innerHTML) box.innerHTML = ''; else v1Learn(box, u2, true); } return; }
    }
    var vp = t.closest('[data-vid]');
    if (vp) {
      var vb = vp.closest('.vid-stage');
      if (navigator.onLine === false) { vb.innerHTML = '<p class="vid-off">You are offline. The video needs internet, so use the link below when you are back online.</p>'; return; }
      var ifr = document.createElement('iframe'); ifr.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(vp.dataset.vid) + '?rel=0' + (+vp.dataset.vs ? '&start=' + (+vp.dataset.vs) : '') + (+vp.dataset.ve ? '&end=' + (+vp.dataset.ve) : '') + '&autoplay=1';
      ifr.title = vp.dataset.vt || 'Official course video'; ifr.setAttribute('allow', 'accelerometer; encrypted-media; picture-in-picture; fullscreen'); ifr.setAttribute('allowfullscreen', ''); ifr.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin'); ifr.loading = 'lazy';
      vb.innerHTML = ''; vb.appendChild(ifr); return;
    }
    var cb = t.closest('[data-crumb]');
    if (cb) { var ck = cb.dataset.crumb; if (ck === 'top') { scrollTo({ top: 0, behavior: 'smooth' }); } else if (ck === 'map') { goMap(); } else if (ck === location.hash) { scrollPanel(); } else if (ck.indexOf('#l-') === 0) openLesson(ck.slice(3)); else if (ck === '#mixed' || ck === '#final') openUnit(ck.slice(1)); else openUnit(ck.slice(3)); return; }
    var rt = t.closest('[data-ret]'); if (rt) saveReturn(rt);
    var ls = t.closest('[data-lesson]'); if (ls) { openLesson(ls.dataset.lesson); return; }
    var uh = t.closest('[data-unit-home]'); if (uh) { stopTutor(); openUnit(uh.dataset.unitHome); return; }
    var lv = t.closest('.lv[data-id]'); if (lv) { openUnit(lv.dataset.id); return; }
    var tb = t.closest('[data-tab]'); if (tb && cur && cur !== 'mixed' && cur !== 'final' && !curL) { flushTeach(); tab = tb.dataset.tab; panel(); var p = $('#panel'); if (p && p.getBoundingClientRect().top < 0) p.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    var ah = t.closest('a[href^="#u-"], a[href^="#l-"]');
    if (ah) { e.preventDefault(); var h = ah.getAttribute('href'); if (h.indexOf('#l-') === 0) openLesson(h.slice(3)); else openUnit(h.slice(3)); }
  });
  function later() {
    setTimeout(function () { var y = wantY(); if (y != null) { scrollTo(0, y); setTimeout(function () { scrollTo(0, y); }, 500); } else { var p = $('#panel'); if (p) p.scrollIntoView({ block: 'start' }); } }, 250);
  }
  function fromHash(scroll) {
    var m = /^#l-([\w-]+)$/.exec(location.hash);
    if (m && ready(LBYID[m[1]])) { openLesson(m[1], true); if (scroll) later(); return true; }
    m = /^#u-([\w-]+)$/.exec(location.hash);
    if (m && unitOf(m[1])) { openUnit(m[1], 'learn', true); if (scroll) later(); return true; }
    if (location.hash === '#map') { if (!cur || (!unitOf(cur) && cur !== 'final')) cur = defaultCur(); levels(); panel(); crumbs(); if (scroll) setTimeout(function () { var y = wantY(); if (y != null) scrollTo(0, y); else goMap(); }, 250); return true; }
    m = /^#(mixed|final)$/.exec(location.hash);
    if (m && (m[1] === 'mixed' || LESSONS.length)) { openUnit(m[1], 'learn', true); if (scroll) later(); return true; }
    return false;
  }
  addEventListener('hashchange', function () { fromHash(true); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && tutor.el && tutor.el.classList.contains('open')) stopTutor(); });

  paintBar();
  cur = null;
  function defaultCur() { var c = S.last && (unitOf(S.last) || S.last === 'final') ? S.last : D.units[0].id; return c === 'final' ? D.units[0].id : c; }
  if (!fromHash(true)) cur = defaultCur();
  if (!location.hash && cur && unitOf(cur)) { try { history.replaceState(history.state, '', '#u-' + cur); } catch (e) {} }
  levels(); panel(); crumbs(); boxes(); weak(); radar(); feeds(); exams(); certPlan();
  sync.start();
})();
