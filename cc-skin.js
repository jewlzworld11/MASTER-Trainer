/* which study backdrop a page uses: class trainers built on ct-engine name theirs in CT.bg (several share one),
   older trainers have their own media/study-<id>.jpg */
function ccBg(id) { var C = window.CT; return C && C.id === id && C.bg ? C.bg : id; }
/* Jewlz World command-center frame for a class trainer: top bar, hero layout, bottom status bar.
   The frame takes the class's own neon as its main colour and mixes in two other neons.
   Load it at the end of <body> with data attributes:
     data-id     class id used by mt-progress.js (python, math, business, ethics, english, fde)
     data-title  trainer name, e.g. "Python Output Trainer"
     data-short  word shown in the hero orb, e.g. "PYTHON"
     data-hero   CSS selector of the trainer's own header block
     data-tabs   JSON list of tabs: [{"t":"Levels","sel":"#levels","do":"scroll"}, {"t":"Daily review","sel":".x","do":"click"}]
   It only adds a frame around the trainer. The trainer's content and saved progress are untouched. */
(function () {
  'use strict';
  var me = document.currentScript, D = (me && me.dataset) || {};
  var M = window.MASTER || null;
  var cls = M ? [M.GOAL].concat(M.CLASSES).filter(function (c) { return c.id === D.id; })[0] : null;
  var accent = (cls && cls.color) || '#FF4FB0';
  var same = function (a, b) { return String(a).toLowerCase() === String(b).toLowerCase(); };
  var alt1 = ['#FFD25A', '#FF4FB0', '#2FE6C8'].filter(function (c) { return !same(c, accent); })[0];
  var alt2 = ['#2FE6C8', '#6FC3FF', '#B48CFF'].filter(function (c) { return !same(c, accent) && !same(c, alt1); })[0];
  /* leather + gold study: class neons become jewel tones */
  var JEWEL = { '#ff4fb0': '#E39A7F', '#ff9e45': '#E8A33D', '#2fe6c8': '#4CC9A0', '#6fc3ff': '#74A9F0', '#b48cff': '#B08AE8', '#ffd25a': '#F0C75E', '#e84bff': '#C98AE0', '#4f7bff': '#7F9CE8', '#9df7ff': '#8FD3CF', '#ff6b6b': '#E0605A' };
  var jw = function (c) { return JEWEL[String(c).toLowerCase()] || c; };
  accent = jw(accent); alt1 = jw(alt1); alt2 = jw(alt2);
  var num = M && cls && cls.id !== 'fde' ? M.CLASSES.indexOf(cls) + 1 : 0;
  document.documentElement.classList.add('cc');
  document.documentElement.style.setProperty('--cc-main', accent);
  document.documentElement.style.setProperty('--cc-alt1', alt1);
  document.documentElement.style.setProperty('--cc-alt2', alt2);
  /* Study skin (11/29/2026): night-library backdrop per class, leather + gold frame, Cinzel titles, class hologram in the banner */
  (function () {
    var h = document.head;
    if (!document.querySelector('link[href*="family=Cinzel"]')) { var f = document.createElement('link'); f.rel = 'stylesheet'; f.href = 'https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&display=swap'; h.appendChild(f); }
    if (!document.querySelector('link[href$="study-skin.css"]')) { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'study-skin.css'; h.appendChild(l); }
    if (D.id) {
      var bg = ccBg(D.id), R = document.documentElement.style;
      R.setProperty('--cc-bgimg', 'url("media/study-' + bg + '.jpg")');
      /* if the scene picture is missing, don't leave the big empty gap meant for it (see .cc-nobg in study-skin.css) */
      (function () { var t = new Image(); t.onerror = function () { document.documentElement.classList.add('cc-nobg'); }; t.src = 'media/study-' + bg + '.jpg'; })();
      /* where each scene's subject sits across the picture, and how wide it is (study-skin.css centres it on the screen) */
      var FOCUS = { ethics: [.737, .45], python: [.73, .45], math: [.745, .45], fde: [.755, .5], business: [.725, .45], english: [.70, .52] }[bg];
      if (FOCUS) { R.setProperty('--cc-focus', FOCUS[0]); R.setProperty('--cc-span', FOCUS[1]); }
    }
  })();
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function prog() { try { var p = JSON.parse(localStorage.getItem('mt.progress') || '{}'); return p && p[D.id]; } catch (e) { return null; } }
  function pct() { var r = prog(); return r && r.total ? Math.round(r.done / r.total * 100) : null; }

  var MARK = '<svg viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="ccmg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE08A"/><stop offset=".45" stop-color="#FF9E45"/><stop offset="1" stop-color="#FF4FB0"/></linearGradient></defs>' +
    '<circle cx="24" cy="24" r="22" fill="none" stroke="#2FE6C8" stroke-width="1.5" opacity=".8"/><circle cx="24" cy="24" r="17" fill="none" stroke="#B48CFF" stroke-width="2.5" stroke-dasharray="10 5"/>' +
    '<path d="M24 9 L37 30 L24 39 L11 30 Z" fill="url(#ccmg)" stroke="#FFF3C4" stroke-width="1"/><path d="M24 9 L24 39 M11 30 L37 30" stroke="#0B0822" stroke-width="1.2" opacity=".7"/></svg>';
  var tabs = []; try { tabs = JSON.parse(D.tabs || '[]'); } catch (e) { tabs = []; }

  /* ---------- top bar ---------- */
  var top = document.createElement('header');
  top.className = 'cc-top';
  top.innerHTML =
    '<a class="cc-brand" href="index.html" aria-label="Back to the Study"><span>' + MARK + '</span><span><b>JEWLZ WORLD</b><small>' + esc(D.title || '') + '</small></span></a>' +
    '<div class="cc-clock"><small id="cc-date"></small><b id="cc-time">--:--</b></div>' +
    '<nav class="cc-tabs" aria-label="Trainer sections"><a class="cc-tab" href="index.html">Study</a><a class="cc-tab" href="hub.html">Command center</a>' +
      tabs.map(function (t, i) { return '<button class="cc-tab" type="button" data-t="' + i + '"' + (i === 0 ? ' aria-current="page"' : '') + '>' + esc(t.t) + '</button>'; }).join('') + '</nav>' +
    '<div class="cc-stat"><i></i><span><small>Module status</small><b id="cc-pct">Online</b></span></div>' +
    '<div class="cc-who"><span class="cc-av" aria-hidden="true">JP</span></div>';
  document.body.insertBefore(top, document.body.firstChild);
  top.querySelector('.cc-tabs').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-t]'); if (!b) return;
    var t = tabs[+b.dataset.t], el = t && document.querySelector(t.sel);
    top.querySelectorAll('.cc-tab[aria-current]').forEach(function (x) { x.removeAttribute('aria-current'); });
    b.setAttribute('aria-current', 'page');
    if (!el) return;
    if (t.do === 'click') el.click();
    else el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  /* ---------- hero ---------- */
  var hero = D.hero ? document.querySelector(D.hero) : null;
  if (hero) {
    hero.classList.add('cc-hero');
    var side = hero.querySelector(':scope > .stats') || hero.querySelector(':scope > .top-bar') || hero.querySelector(':scope > .why');
    if (side) side.classList.add('cc-side'); else hero.classList.add('cc-noside');
    var kick = document.createElement('div');
    kick.className = 'cc-kick';
    kick.innerHTML = '<span class="cc-pill"><i></i>Online</span>' +
      (cls ? '<span class="cc-pill acc">' + (num ? 'Class ' + String(num).padStart(2, '0') + ' · ' : 'End goal · ') + esc(cls.code) + '</span>' : '') +
      '<span class="cc-pill alt" id="cc-hero-pct" hidden></span>';
    var sub = document.createElement('div');
    sub.className = 'cc-sub'; sub.textContent = 'Jewlz World · training module';
    hero.insertBefore(sub, hero.firstChild);
    hero.insertBefore(kick, hero.firstChild);
    var orb = document.createElement('div');
    orb.className = 'cc-orb'; orb.setAttribute('aria-hidden', 'true');
    orb.innerHTML = '<span class="r"></span><span class="r r2"></span><span class="r3"></span><span class="r4"></span><b>' + esc(D.short || '') + '<small>' + (num ? 'MODULE ' + String(num).padStart(2, '0') : 'CORE') + '</small></b>';
    if (D.id) { orb.classList.add('cc-holo'); orb.insertAdjacentHTML('afterbegin', '<img src="' + esc((window.CT && window.CT.holo) || 'media/holo-' + D.id + '.webp') + '" alt="">'); }
    hero.appendChild(orb);
  }

  /* ---------- bottom status bar ---------- */
  var bot = document.createElement('footer');
  bot.className = 'cc-bottom';
  bot.innerHTML =
    '<div class="cc-sb" style="--c:#FFD25A"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 3 L20 16 L12 21 L4 16 Z"/></svg><span><small>Jewlz World</small><b>v3</b></span></div>' +
    '<div class="cc-sb cc-sm cc-md" style="--c:#2FE6C8"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6"/></svg><span><small>Progress</small><b>Saved on this device</b></span></div>' +
    '<a class="cc-home" href="index.html"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11 L12 4 L21 11"/><path d="M5 10v10h14V10"/></svg>Study</a>' +
    '<div class="cc-sb cc-sm" style="--c:#6FC3FF"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0"/><circle cx="12" cy="19.5" r="1"/></svg><span><small>Network</small><b id="cc-net">Online</b></span></div>' +
    '<div class="cc-sb cc-sm"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/></svg><span><small>Module</small><b id="cc-mod">' + esc(D.short || '') + '</b></span></div>';
  document.body.appendChild(bot);

  /* ---------- phone bar: Menu, Study and Parts sit together, centred as one group ---------- */
  var dockQ = matchMedia('(max-width: 680px), (hover: none) and (pointer: coarse)');
  function dock() {
    var on = dockQ.matches, home = bot.querySelector('.cc-home');
    bot.classList.toggle('cc-docked', on);
    ['.mt-fab', '.mb-fab'].forEach(function (sel) {
      var f = document.querySelector(sel); if (!f) return;
      if (on && f.parentNode !== bot) { if (sel === '.mt-fab') bot.insertBefore(f, home); else bot.appendChild(f); }
      else if (!on && f.parentNode === bot) document.body.appendChild(f);
    });
  }
  dock();
  if (dockQ.addEventListener) dockQ.addEventListener('change', dock); else dockQ.addListener(dock);
  try { new MutationObserver(function () { if (dockQ.matches && (document.querySelector('body > .mt-fab, body > .mb-fab'))) dock(); }).observe(document.body, { childList: true }); } catch (e) {}
  addEventListener('load', dock); setTimeout(dock, 800); setTimeout(dock, 2500);

  /* ---------- pictures that fail to load: a leather-and-gold crest, never a broken icon ---------- */
  (function () {
    var NAME = D.title || document.title || 'Jewlz World';
    var SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5 L20 6 V12.5 C20 17 16.5 20.5 12 21.8 C7.5 20.5 4 17 4 12.5 V6 Z"/><path d="M12 7 L15 12 L12 17 L9 12 Z"/></svg>';
    function crest(img) {
      if (img.dataset.ccFixed) return; img.dataset.ccFixed = '1';
      var fig = img.closest('figure.lvisual');
      if (fig) { fig.hidden = true; return; }            /* lesson photos not made yet: simply absent */
      if (img.closest('.cc-top, .cc-bottom')) { img.style.visibility = 'hidden'; return; }
      var box = document.createElement('div'); box.className = 'cc-crest'; box.setAttribute('role', 'img');
      var label = img.getAttribute('alt') && img.getAttribute('alt').length < 60 ? img.getAttribute('alt') : NAME;
      box.setAttribute('aria-label', NAME);
      box.innerHTML = SVG + '<b>' + esc(D.short || NAME) + '</b><small>' + esc(D.short ? NAME : 'Jewlz World') + '</small>';
      var r = img.getBoundingClientRect(), mir = img.classList.contains('mir') || img.id === 'wide';
      if (img.parentNode.classList && img.parentNode.classList.contains('cc-holo')) { img.replaceWith(box); return; }
      if (mir) { img.style.visibility = 'hidden'; return; }
      if (r.width > 40) { box.style.width = r.width + 'px'; box.style.height = Math.max(r.height, 120) + 'px'; }
      img.replaceWith(box);
    }
    function check(img) { if (img.complete && img.naturalWidth === 0 && (img.currentSrc || img.src)) crest(img); }
    addEventListener('error', function (e) { var t = e.target; if (t && t.tagName === 'IMG') crest(t); }, true);
    function sweep() { Array.prototype.forEach.call(document.images, check); }
    addEventListener('load', sweep); setTimeout(sweep, 1500); setTimeout(sweep, 5000);
    try { new MutationObserver(function (ms) { ms.forEach(function (m) { Array.prototype.forEach.call(m.addedNodes, function (n) { if (n.tagName === 'IMG') n.addEventListener('error', function () { crest(n); }, { once: true }); }); }); }).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  })();

  /* ---------- live bits ---------- */
  function tick() {
    var d = new Date();
    var t = document.getElementById('cc-time'), dd = document.getElementById('cc-date');
    if (t) t.textContent = d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    if (dd) dd.textContent = d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  }
  function paint() {
    var p = pct(), r = prog();
    var el = document.getElementById('cc-pct'); if (el) el.textContent = p == null ? 'Online' : p + '% complete';
    var hp = document.getElementById('cc-hero-pct');
    if (hp && r) { hp.hidden = false; hp.textContent = r.done + ' of ' + r.total + ' ' + r.unit; }
    var n = document.getElementById('cc-net'); if (n) n.textContent = navigator.onLine ? 'Online' : 'Offline';
  }
  tick(); paint();
  setInterval(tick, 15000); setInterval(paint, 5000);
  addEventListener('online', paint); addEventListener('offline', paint);
})();

/* Read-aloud add-on (11/23/2026): speaker button on every section, tap-to-hear on selected text,
   speed + voice controls, pronunciation fixes. All of it lives in mt-voice.js. */
(function () {
  if (document.querySelector('script[src$="mt-voice.js"]')) return;
  var s = document.createElement('script'); s.src = 'mt-voice.js'; document.body.appendChild(s);
})();

/* Motion board add-on (11/25/2026): numbered section board, heading badges, scroll beam, particles, tilt.
   All of it lives in mt-board.js. */
(function () {
  if (document.querySelector('script[src$="mt-board.js"]')) return;
  var s = document.createElement('script'); s.src = 'mt-board.js'; document.body.appendChild(s);
})();

/* Progress panel add-on (11/29/2026): class name, progress, Continue / Back to Study, clickable units,
   and the progress sync the Study desk reads. All of it lives in mt-world.js. */
(function () {
  if (document.querySelector('script[src$="mt-world.js"]')) return;
  var s = document.createElement('script'); s.src = 'mt-world.js'; document.body.appendChild(s);
})();

/* Smooth page changes (11/29/2026): the trainer fades in once its study styling, fonts and backdrop are ready
   (the dark curtain is set up in each trainer's <head>), and fades out before going to another page. */
(function () {
  var d = document.documentElement, me = document.querySelector('script[src$="cc-skin.js"][data-id]');
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function show() { requestAnimationFrame(function () { requestAnimationFrame(function () { d.classList.remove('cc-boot'); }); }); }
  if (d.classList.contains('cc-boot')) {
    var waits = [];
    if (document.fonts && document.fonts.ready) waits.push(document.fonts.ready);
    if (me && me.dataset.id) waits.push(new Promise(function (r) { var im = new Image(); im.onload = im.onerror = r; im.src = 'media/study-' + ccBg(me.dataset.id) + '.jpg'; }));
    waits.push(new Promise(function (r) { setTimeout(r, 180); }));       /* let the progress panel and Up next marker settle */
    Promise.race([Promise.all(waits), new Promise(function (r) { setTimeout(r, 1200); })]).then(show, show);
  }
  /* leaving: fade to the study's dark, then go */
  window.ccLeave = function (url) {
    if (RM || !document.getElementById('cc-curtain')) { if (url == null) location.reload(); else location.href = url; return; }
    d.classList.add('cc-leave');
    setTimeout(function () { if (url == null) location.reload(); else location.href = url; }, 290);
  };
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
    var raw = a.getAttribute('href'); if (!raw || raw.charAt(0) === '#' || /^(mailto|tel|javascript):/i.test(raw)) return;
    var u; try { u = new URL(a.href, location.href); } catch (er) { return; }
    if (u.origin !== location.origin) return;
    if (u.pathname === location.pathname && u.search === location.search) return;   /* same page, just a jump */
    e.preventDefault(); window.ccLeave(u.href);
  });
  addEventListener('pageshow', function (e) { if (e.persisted) d.classList.remove('cc-leave', 'cc-boot'); });
})();
