#!/usr/bin/env node
/* Writes build.json + build-info.js into a publish folder: build number, date, per-trainer lesson/video counts, and the list of every file.
   Used by the version stamp on the home screen and by Health check (health.html).
   Usage: node tools/make-build-info.js <publish dir> <build number> */
const fs = require('fs'), path = require('path');
const dir = path.resolve(process.argv[2] || '.'), build = process.argv[3] || '1';
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const trainers = []; let lessons = 0, videos = 0;
for (const f of fs.readdirSync(path.join(dir, 'ct-data')).filter(f => f.endsWith('.js')).sort()) {
  global.window = {}; eval(fs.readFileSync(path.join(dir, 'ct-data', f), 'utf8')); const C = window.CT; if (!C) continue;
  const ls = (C.units || []).flatMap(u => u.lessons || []);
  if (!ls.length) continue;                                /* trainers with no lessons yet are not counted as lesson trainers */
  const v = ls.filter(L => L.best && L.best.yt && L.best.yt.id).length;
  trainers.push({ id: C.id || f.replace(/\.js$/, ''), code: C.code || '', name: C.name || C.crumb || f, page: (C.page || f.replace(/\.js$/, '') + '.html'), data: 'ct-data/' + f, units: (C.units || []).length, lessons: ls.length, videos: v });
  lessons += ls.length; videos += v;
}
const files = walk(dir).map(f => path.relative(dir, f)).filter(f => !/^(david\/|build\.json$|build-info\.js$)/.test(f) && !/\.md$/.test(f)).sort();
const date = new Date().toISOString().slice(0, 10);
const info = { build, date, trainers: trainers.length, lessons, videos, list: trainers, files };
fs.writeFileSync(path.join(dir, 'build.json'), JSON.stringify(info));
fs.writeFileSync(path.join(dir, 'build-info.js'), 'window.MT_BUILD=' + JSON.stringify({ build, date, trainers: trainers.length, lessons, videos }) + ';\n');
console.log('build', build, date, trainers.length + ' trainers', lessons + ' lessons', videos + ' videos', files.length + ' files');
