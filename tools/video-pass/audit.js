const fs=require('fs'),path=require('path');
const dir=process.argv[2]; const out=[];
for(const f of fs.readdirSync(path.join(dir,'ct-data')).filter(x=>x.endsWith('.js'))){
  global.window={};try{eval(fs.readFileSync(path.join(dir,'ct-data',f),'utf8'));}catch(e){out.push(f+' ERR '+e.message);continue}
  const C=window.CT;let n=0,v=0,vs=0,noBest=0;
  for(const u of C.units||[])for(const L of u.lessons||[]){n++;const b=L.best||{};if(!b.u)noBest++;if(b.yt){v++;if(b.yt.start)vs++;}}
  out.push([f,C.code,n,'video:'+v,'withStart:'+vs,'noBest:'+noBest].join(' | '));
}
console.log(out.join('\n'));
