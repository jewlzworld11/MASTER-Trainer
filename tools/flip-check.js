/* usage: node tools/flip-check.js <port serving the repo>  (needs playwright) */
const { chromium } = require('playwright'); const PORT = process.argv[2] || 8000; let bad = 0;
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
for(const mode of ['normal','rate-ignored','never-plays']){
const ctx=await b.newContext({viewport:{width:412,height:915},hasTouch:true,isMobile:true});const p=await ctx.newPage();
if(mode==='rate-ignored') await p.addInitScript(()=>{Object.defineProperty(HTMLMediaElement.prototype,'playbackRate',{get(){return 1},set(){}})});
if(mode==='never-plays') await p.addInitScript(()=>{HTMLMediaElement.prototype.play=function(){return new Promise(()=>{})}});
await p.goto('http://localhost:'+PORT+'/index.html');await p.waitForTimeout(2000);
const pt=await p.evaluate(()=>{const e=[...document.querySelectorAll('.hs[data-k="fa26"]')].find(e=>e.getBoundingClientRect().width>0);const r=e.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}});
await p.touchscreen.tap(pt.x,pt.y);await p.waitForTimeout(3500);
await p.evaluate(()=>{window.__t=[];const v=document.getElementById('tF');const n=()=>Math.round(performance.now()-__s);window.__s=performance.now();['playing','ended'].forEach(e=>v.addEventListener(e,()=>__t.push(e+'@'+n()+' ct='+v.currentTime.toFixed(2))));new MutationObserver(()=>__t.push('class='+v.className+'@'+n())).observe(v,{attributes:true,attributeFilter:['class']});
const R=document.getElementById('pgR');new MutationObserver(()=>__t.push('pgR='+R.className+'@'+n())).observe(R,{attributes:true,attributeFilter:['class']});});
const nx=await p.evaluate(()=>{const r=document.getElementById('rNext').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}});
await p.touchscreen.tap(nx.x,nx.y);await p.waitForTimeout(5000);
const ev=await p.evaluate(()=>__t);console.log(mode,ev.join(' | '));const off=ev.find(x=>/class=turnv@/.test(x)),on=ev.some(x=>/turnv on/.test(x)||/never/.test(mode));const ms=+(off||'@0').split('@')[1];if(mode!=='never-plays'&&(!on||ms<1000)){bad++;console.log('FAIL: flip cut short');}if(mode==='never-plays'&&ms<500){bad++;console.log('FAIL: no fallback');}await ctx.close()}
await b.close();console.log(bad?'FLIP CHECK FAILED':'FLIP CHECK OK');process.exit(bad?1:0)})();
