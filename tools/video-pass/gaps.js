const fs=require('fs');const dir=process.argv[2];const cl=process.argv.slice(3);let a=[],b=[];
for(const c of cl){global.window={};eval(fs.readFileSync(dir+'/ct-data/'+c+'.js','utf8'));const C=window.CT;
 for(const u of C.units)for(const L of u.lessons){const y=(L.best||{}).yt;const nm=C.code+' '+L.id+' '+L.t;if(!y)a.push('- '+nm);else if(!y.start)b.push('- '+nm+' ('+y.t+', '+y.by+')')}}
console.log('# VIDEO_GAPS\n\nGenerated 2026-12-13 for the nightly build to keep working through.\n\n## Video search: none found yet ('+a.length+')\n'+a.join('\n')+'\n\n## Video found, no verified start time yet ('+b.length+')\nShort single-topic videos start at 0:00 on purpose. Long lectures here need a chapter or transcript check before a start time is set.\n'+b.join('\n')+'\n');
