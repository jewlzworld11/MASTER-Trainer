/* Master Trainer offline worker.
   - On install it saves every page, image and the 3D + Python engines, so the app opens with no internet.
   - Online: this app's own pages and scripts always come fresh from the server (network first),
     so updates show up the first time you open the app. Offline: the saved copy is used.
   - Bump VERSION whenever the files change. */
const VERSION = 'mt-2026-12-14a';
const LOCAL = [
  './', 'index.html', 'hub.html', 'classic.html', 'nav.js', 'mt-world.js', 'jw-config.js', 'jw-deadlines.js', 'study-skin.css', 'theme.css', 'manifest.webmanifest', 'mt-progress.js', 'cc-skin.css', 'cc-skin.js', 'mt-voice.js', 'mt-board.js',
  'fde-lab.html', 'python-output.html', 'math-placement.html', 'ai-business.html', 'ethics-octagon.html', 'english-writing.html',
  'miami-backdrop.svg', 'bg-home.jpg', 'bg-fde.jpg', 'bg-python.jpg', 'bg-math.jpg', 'bg-business.jpg', 'bg-ethics.jpg',
  'card-fde.jpg', 'card-python.jpg', 'card-math.jpg', 'card-business.jpg', 'card-ethics.jpg',
  // the study desk: desk photos + every class hologram (other photos and the videos save the first time you see them)
  'media/desk.jpg', 'media/desk-phone.jpg', 'media/turn-mask.png',
  'media/holo-ai-svc.webp', 'media/holo-business.webp', 'media/holo-cai1001c.webp', 'media/holo-cgs1540c.webp', 'media/holo-cts1145.webp', 'media/holo-david.webp', 'media/holo-english.webp', 'media/holo-ethics.webp', 'media/holo-fde.webp', 'media/holo-locked.webp', 'media/holo-math.webp', 'media/holo-pcm.webp', 'media/holo-pos2041.webp', 'media/holo-pulse.webp', 'media/holo-python.webp',
  // Spring 2027 to Spring 2028 class trainers
  'ct.css', 'ct-engine.js', 'media/desk-wide.jpg', 'media/loop-mask-desk.png', 'media/loop-mask-phone.png', 'cai1001c.html', 'cai2100c.html', 'cai2300c.html', 'cai2820c.html', 'cai2840c.html', 'cgs1060c.html', 'cgs1540c.html', 'cts1120.html', 'cts1145.html', 'cts1800.html', 'vscode-github.html', 'mac1105.html', 'accuplacer.html', 'cop1047c.html', 'cop2664.html', 'geb1432.html', 'phi2680.html', 'enc1101.html', 'mad2104.html', 'phi2010.html', 'phy1020.html', 'pos2041.html', 'spc2608.html', 'sta2023.html', 'ct-data/cai1001c.js', 'ct-data/cai2100c.js', 'ct-data/cai2300c.js', 'ct-data/cai2820c.js', 'ct-data/cai2840c.js', 'ct-data/cgs1060c.js', 'ct-data/cgs1540c.js', 'ct-data/cts1120.js', 'ct-data/cts1145.js', 'ct-data/cts1800.js', 'ct-data/vscode-github.js', 'ct-data/mac1105.js', 'ct-data/accuplacer.js', 'ct-data/cop1047c.js', 'ct-data/cop2664.js', 'ct-data/geb1432.js', 'ct-data/phi2680.js', 'ct-data/enc1101.js',
  'TOPIC_LINKS.json', 'refresher.html', 'refresher.js', 'refresher.css', 'mt-crumbs.js', 'ct-data/mad2104.js', 'ct-data/phi2010.js', 'ct-data/phy1020.js', 'ct-data/pos2041.js', 'ct-data/spc2608.js', 'ct-data/sta2023.js', 'media/holo-cai2100c.webp', 'media/holo-cai2300c.webp', 'media/holo-cai2820c.webp', 'media/holo-cai2840c.webp', 'media/holo-cgs1060c.webp', 'media/holo-cts1120.webp', 'media/holo-cts1800.webp', 'media/holo-vscode-github.webp', 'media/study-vscode-github.jpg', 'media/holo-mac1105.webp', 'media/holo-mad2104.webp', 'media/holo-phi2010.webp', 'media/holo-phy1020.webp', 'media/holo-spc2608.webp', 'media/holo-sta2023.webp', 'media/holo-twin.webp', 'media/holo-ios.webp',
  'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png', 'favicon-48.png',
  // David Banegas's gallery page (the videos save the first time you watch them)
  'david/index.html', 'jw-index.js', 'vendor/three/examples/jsm/objects/Reflector.js',
  'david/img/ballerinas.jpg', 'david/img/bitcoingirl.jpg', 'david/img/bookshelf.jpg', 'david/img/chaplin.jpg', 'david/img/coqui.jpg', 'david/img/dinner.jpg', 'david/img/exhibition.jpg', 'david/img/guadalupe.jpg', 'david/img/hermes.jpg', 'david/img/joker.jpg', 'david/img/lakshmi.jpg', 'david/img/lincoln.jpg', 'david/img/logo.jpg', 'david/img/marilyn.jpg', 'david/img/monalisa.jpg', 'david/img/motherlove.jpg', 'david/img/mustang.jpg', 'david/img/nightrun.jpg', 'david/img/pillow.jpg', 'david/img/shining.jpg', 'david/img/stockholm.jpg', 'david/img/studio.jpg', 'david/img/tshirt.jpg',
  // the 3D engine now ships with the app (no outside site needed to open the galaxy)
  'vendor/three/build/three.module.min.js',
  'vendor/three/examples/jsm/controls/OrbitControls.js',
  'vendor/three/examples/jsm/postprocessing/EffectComposer.js',
  'vendor/three/examples/jsm/postprocessing/RenderPass.js',
  'vendor/three/examples/jsm/postprocessing/UnrealBloomPass.js',
  'vendor/three/examples/jsm/postprocessing/OutputPass.js',
  'vendor/three/examples/jsm/postprocessing/Pass.js',
  'vendor/three/examples/jsm/postprocessing/ShaderPass.js',
  'vendor/three/examples/jsm/postprocessing/MaskPass.js',
  'vendor/three/examples/jsm/shaders/CopyShader.js',
  'vendor/three/examples/jsm/shaders/LuminosityHighPassShader.js',
  'vendor/three/examples/jsm/shaders/OutputShader.js'
];
const THREE = 'https://cdn.jsdelivr.net/npm/three@0.170.0/';
const REMOTE = [
  THREE + 'build/three.module.min.js',
  ...['postprocessing/EffectComposer.js', 'postprocessing/MaskPass.js', 'postprocessing/OutputPass.js', 'postprocessing/Pass.js',
    'postprocessing/RenderPass.js', 'postprocessing/ShaderPass.js', 'postprocessing/UnrealBloomPass.js', 'objects/Reflector.js',
    'environments/RoomEnvironment.js', 'controls/OrbitControls.js', 'shaders/CopyShader.js', 'shaders/LuminosityHighPassShader.js', 'shaders/OutputShader.js']
    .map(f => THREE + 'examples/jsm/' + f),
  'https://cdn.jsdelivr.net/npm/brython@3.14.3/brython.min.js',
  'https://cdn.jsdelivr.net/npm/brython@3.14.3/brython_stdlib.js'
];
const SAVE_FROM = ['cdn.jsdelivr.net', 'fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    await c.addAll(LOCAL.map(u => new Request(u, { cache: 'reload' })));  // skip the browser's HTTP cache
    // outside files: save each one on its own so one hiccup doesn't block the install
    await Promise.all(REMOTE.map(u => fetch(u, { mode: 'cors' }).then(r => r.ok && c.put(u, r)).catch(() => {})));
    self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== VERSION) await caches.delete(k);
    await self.clients.claim();
  })());
});

// the page can hand over the outside files it loaded (fonts) so they work offline too
self.addEventListener('message', e => {
  const list = e.data && e.data.save;
  if (!Array.isArray(list)) return;
  e.waitUntil(caches.open(VERSION).then(c => Promise.all(list
    .filter(u => SAVE_FROM.some(h => u.includes(h)))
    .map(u => c.match(u).then(hit => hit || fetch(u, { mode: 'cors' }).then(r => r.ok && c.put(u, r))).catch(() => {})))));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const local = url.origin === self.location.origin;
  if (!local && !SAVE_FROM.includes(url.hostname)) return;
  if (req.headers.has('range')) return;   // videos stream in pieces; the Cache API can't save partial answers, so let the browser handle them
  e.respondWith((async () => {
    const c = await caches.open(VERSION);
    const key = local ? url.pathname.endsWith('/') ? url.pathname + 'index.html' : req.url.split('#')[0].split('?')[0] : req.url;
    const hit = await c.match(key) || await c.match(req, { ignoreSearch: local });
    const fresh = fetch(local ? new Request(req.url, { cache: 'no-cache', credentials: 'same-origin' }) : req)
      .then(r => { if (r && (r.status === 200 || r.type === 'opaque')) c.put(key, r.clone()).catch(() => {}); return r; }).catch(() => null);
    if (hit && !local) { e.waitUntil(fresh); return hit; }            // fonts and engines: saved copy first
    if (hit) {                                                        // app files: fresh copy first, saved copy if slow or offline
      const r = await Promise.race([fresh, new Promise(ok => setTimeout(() => ok(null), 4000))]);
      if (r && r.ok) return r;
      e.waitUntil(fresh); return hit;
    }
    const r = await fresh;
    if (r) return r;
    if (req.mode === 'navigate') return (await c.match(new URL('index.html', self.registration.scope).href)) || Response.error();
    return Response.error();
  })());
});
