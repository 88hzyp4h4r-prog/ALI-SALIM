const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const [,, startArg, endArg, stepArg, outDirArg, fpsArg] = process.argv;
const fps = +(fpsArg || 30), start = +startArg, end = +endArg, step = +(stepArg || 1);
const out = outDirArg || path.join(__dirname, 'frames');
fs.mkdirSync(out, { recursive: true });
(async () => {
  const browser = await chromium.launch({ args: ['--no-sandbox'] });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  page.on('pageerror', e => console.error('PAGEERR', e.message));
  page.on('console', m => { if (m.type() === 'error') console.error('CONSOLE', m.text()); });
  await page.goto('file://' + path.join(__dirname, 'index.html'));
  await page.evaluate(() => window.ready);
  for (let f = start; f < end; f += step) {
    await page.evaluate(t => window.render(t), f / fps);
    await page.screenshot({ path: path.join(out, 'f' + String(f).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 94 });
  }
  await browser.close();
})();
