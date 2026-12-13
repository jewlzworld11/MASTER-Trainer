/* usage: node tools/voice-check.js <port serving the repo>. Mocks speechSynthesis and checks pacing. */
const { chromium } = require('playwright'); const fs = require('fs'), PORT = process.argv[2] || 8000;
(async () => { const b = await chromium.launch(), p = await b.newPage(); let bad = 0;
  fs.copyFileSync(__dirname + '/voice-test.html', __dirname + '/../__v.html');
  await p.goto('http://localhost:' + PORT + '/__v.html'); await p.waitForTimeout(500);
  await p.click('.mtv-btn'); await p.waitForTimeout(8500);
  const u = await p.evaluate(() => __u); fs.unlinkSync(__dirname + '/../__v.html');
  const chk = (c, m) => { if (!c) { bad++; console.log('FAIL', m); } };
  chk(u[0].t === 'Loops.', 'heading text clean'); chk(u[0].rate < u[1].rate, 'heading slower');
  chk(u[1].at - u[0].at > 900, 'pause after heading'); chk(u[2].at - u[1].at > 400, 'pause after sentence');
  chk(!u.some(x => /Open lesson|🔁|✅|→/.test(x.t)), 'no button label or symbols'); chk(u.some(x => /table/.test(x.t)) && u.some(x => /code example/.test(x.t)), 'table and code described');
  console.log(u.map(x => x.at + ' ' + x.rate + ' ' + x.t).join('\n')); console.log(bad ? 'VOICE CHECK FAILED' : 'VOICE CHECK OK'); await b.close(); process.exit(bad ? 1 : 0); })();
