/* Breadcrumb + "Back to <lesson>" for the Drill Lab pages (python-output.html, math-placement.html).
   Reads what the trainer saved in sessionStorage ('mt.ret') when you tapped Drill Lab, so each step is tappable and
   Back returns to the exact lesson and scroll spot. Shared by every trainer that has a Drill Lab. */
(function () {
  var me = document.currentScript, home = me.dataset.home, name = me.dataset.name || 'Trainer', here = me.dataset.here || 'Drill Lab';
  var ret = null; try { ret = JSON.parse(sessionStorage.getItem('mt.ret')); } catch (e) {}
  if (!ret || ret.page !== home || Date.now() - (ret.at || 0) > 432e5) ret = { page: home, h: '#map', y: 0, trail: [{ t: 'Course Map', h: '#map' }], name: name };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var st = document.createElement('style');
  st.textContent = '.mtc{position:sticky;top:0;z-index:60;display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:0;padding:4px 8px;background:rgba(18,10,5,.96);border-bottom:1px solid rgba(214,170,80,.55);box-shadow:0 6px 16px rgba(0,0,0,.45);font:700 1rem/1.2 system-ui,sans-serif}@media(max-width:820px){.mtc{padding:6px 8px}.mtc button{flex:1 1 100%;justify-content:center;font-size:1.05rem}}' +
    '.mtc ol{list-style:none;margin:0;padding:0;display:flex;align-items:center;overflow-x:auto;flex:1 1 auto;min-width:0;scrollbar-width:none}.mtc li{display:flex;align-items:center;flex:0 1 auto;min-width:0}.mtc li:last-child{flex:none}' +
    '.mtc li+li:before{content:"\\203A";color:#D6AA50;font-weight:800;padding:0 2px}' +
    '.mtc a,.mtc span.cur{box-sizing:border-box;min-height:44px;padding:0 11px;display:inline-flex;align-items:center;border-radius:10px;color:#F0D48A;text-decoration:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:34vw}.mtc li:last-child span.cur{max-width:none}' +
    '.mtc a:hover{background:rgba(214,170,80,.16);color:#FFE9A8}.mtc a:focus-visible,.mtc button:focus-visible{outline:2px solid #FFE9A8;outline-offset:-2px}' +
    '.mtc span.cur{color:#1B1008;background:linear-gradient(180deg,#E4C26F,#B8873A)}' +
    '.mtc button{all:unset;box-sizing:border-box;cursor:pointer;min-height:44px;padding:0 14px;display:inline-flex;align-items:center;border-radius:10px;font-weight:800;color:#1B1008;background:linear-gradient(180deg,#E4C26F,#B8873A);border:1px solid #F3DC9C;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}';
  document.head.appendChild(st);
  var bar = document.createElement('nav'); bar.className = 'mtc'; bar.setAttribute('aria-label', 'Breadcrumb');
  var items = [{ t: ret.name || name, h: '' }].concat(ret.trail || []);
  bar.innerHTML = '<ol>' + items.map(function (c) { return '<li><a href="' + esc(home + (c.h || '')) + '">' + esc(c.t) + '</a></li>'; }).join('') + '<li><span class="cur" aria-current="location">' + esc(here) + '</span></li></ol>';
  var last = (ret.trail || []).slice(-1)[0];
  var base = history.length, viaTrainer = false; try { viaTrainer = new URL(document.referrer).pathname.split('/').pop() === home; } catch (e) {}
  var b = document.createElement('button'); b.type = 'button'; b.textContent = '‹ Back to ' + (last ? last.t : (ret.name || name));
  b.addEventListener('click', function () {
    /* came straight from the lesson and did not move around inside the Drill Lab: step back, so history stays one step at a time */
    if (viaTrainer && history.length === base && ret.h) { history.back(); return; }
    try { sessionStorage.setItem('mt.restore', JSON.stringify({ h: ret.h || '', y: ret.y || 0, at: Date.now() })); } catch (e) {}
    location.href = home + (ret.h || '');
  });
  bar.appendChild(b);
  document.body.insertBefore(bar, document.body.firstChild);
})();
