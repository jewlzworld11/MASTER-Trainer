const fs=require('fs');const [dir,f]=process.argv.slice(2);global.window={};eval(fs.readFileSync(dir+'/ct-data/'+f+'.js','utf8'));
for(const u of window.CT.units)for(const L of u.lessons){const b=L.best||{};console.log(L.id+' | '+L.t+' | '+(b.yt?b.yt.id+'@'+(b.yt.start||0):'-')+' | '+(b.t||'').slice(0,50)+' | '+(b.by||''));}
