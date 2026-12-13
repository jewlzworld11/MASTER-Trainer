// usage: node apply.js <repoDir> <ctfile> <mapfile>  ; reads registry.json beside the map for lines without '|'
const fs=require('fs'),path=require('path');
const [repo,cls,mapf]=process.argv.slice(2);const reg=JSON.parse(fs.readFileSync(path.join(path.dirname(mapf),'registry.json'),'utf8'));
const sec=x=>{if(x==='-'||x==='')return null;const p=x.split(':').map(Number);return p.reduce((a,b)=>a*60+b,0)};
const fp=path.join(repo,'ct-data',cls+'.js');const s=fs.readFileSync(fp,'utf8');const i=s.indexOf('window.CT = ');
const CT=JSON.parse(s.slice(i+12).replace(/;\s*$/,''));const L={};for(const u of CT.units)for(const l of u.lessons)L[l.id]=l;
let n=0,miss=[];
for(const line of fs.readFileSync(mapf,'utf8').split('\n')){if(!line.trim()||line[0]==='#')continue;
 const [lhs,rest]=line.split('|').length>1?[line.split('|')[0],line.split('|').slice(1)]:[line,null];
 if(line.startsWith('REMOVE ')){const rid=line.split(/\s+/)[1];const rl=L[rid];if(rl&&rl.best&&rl.best.yt){const y=rl.best.yt.id;delete rl.best.yt;if(rl.best.u&&rl.best.u.includes(y))delete rl.best;n++}else miss.push(rid);continue}
 const [id,vid,a,b]=lhs.trim().split(/\s+/);const l=L[id];if(!l){miss.push(id);continue}
 const meta=rest?{t:rest[0].trim(),by:rest[1].trim()}:reg[vid];if(!meta){miss.push(id+':'+vid);continue}
 const yt={id:vid};const st=sec(a),en=sec(b);if(st)yt.start=st;if(st!==null&&en&&en>(st||0))yt.end=en;if(st===0&&en)yt.end=en;
 yt.t=meta.t;yt.by=meta.by;
 l.best=l.best||{};const was=l.best.yt;
 if(!l.best.u){l.best.t=meta.t;l.best.u='https://www.youtube.com/watch?v='+vid+(yt.start?'&t='+yt.start+'s':'');l.best.by=meta.by;l.best.tag='Free';l.best.s=''}
 l.best.yt=yt;n++;}
fs.writeFileSync(fp,s.slice(0,i)+'window.CT = '+JSON.stringify(CT,null,1)+';\n');
console.log(cls,'applied',n,'missing',miss.join(','));
