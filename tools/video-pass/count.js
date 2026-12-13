const fs=require('fs');const [dir,...cl]=process.argv.slice(2);let T=[0,0,0];const gaps=[];
for(const c of cl){global.window={};eval(fs.readFileSync(dir+'/ct-data/'+c+'.js','utf8'));const C=window.CT;let n=0,v=0,ts=0;
 for(const u of C.units)for(const L of u.lessons){n++;const y=(L.best||{}).yt;if(y){v++;if(y.start||y.end||(y.id&&0))ts++}else gaps.push(C.code+' '+L.id+' '+L.t)}
 console.log(C.code,n,'video',v,'timestamped',ts);T[0]+=n;T[1]+=v}
console.log('TOTAL',T[0],T[1]);fs.writeFileSync('/tmp/gaps.txt',gaps.join('\n'));
