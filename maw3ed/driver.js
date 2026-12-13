const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const [,, mode, outDir, a, b] = process.argv;
(async () => {
  const br = await chromium.launch({ args: ['--no-sandbox'] });
  const ctx = await br.newContext({ viewport: { width: 540, height: 960 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  page.on('pageerror', e => console.error('PAGEERR', e.message));
  await page.goto('file://' + path.resolve('page2.html'));
  fs.mkdirSync(outDir, { recursive: true });
  const TL = JSON.parse(fs.readFileSync('timeline2.json'));
  const shot = async (t, file, q = 90) => {
    await page.evaluate(t => { document.getElementById('c').innerHTML = frameSvg(t); }, t);
    await page.screenshot({ path: file, type: 'jpeg', quality: q });
  };
  if (mode === 'preview') {
    for (const s of TL.scenes) for (const f of [.12,.4,.7,.95]) await shot(s.start + s.dur * f, `${outDir}/${s.id}_${f}.jpg`, 80);
  } else {
    const from = +a, to = +b;
    for (let f = from; f < to; f++) await shot(f / TL.fps, `${outDir}/f${String(f).padStart(5, '0')}.jpg`, 90);
  }
  await br.close();
})();
