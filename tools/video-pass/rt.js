const fs=require('fs');const f=process.argv[2];const s=fs.readFileSync(f,'utf8');
const i=s.indexOf('window.CT = ');const head=s.slice(0,i);const m=s.slice(i+12).replace(/;\s*$/,'');
const o=JSON.parse(m);const out=head+'window.CT = '+JSON.stringify(o,null,1)+';\n';
console.log(out===s?'IDENTICAL':'DIFF', s.length,out.length);
