const assert = require('node:assert/strict'),
  path = require('node:path'),
  fs = require('node:fs'),
  http = require('node:http');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const root = path.resolve(__dirname, '..'),
  server = http.createServer((req, res) => {
    try {
      const u = new URL(req.url, 'http://localhost'),
        f = path.resolve(root, '.' + u.pathname);
      if (f !== root && !f.startsWith(root + path.sep)) return res.writeHead(404).end();
      const target = fs.statSync(f).isDirectory() ? path.join(f, 'index.html') : f;
      res.setHeader(
        'Content-Type',
        {
          '.html': 'text/html',
          '.css': 'text/css',
          '.js': 'text/javascript',
          '.webp': 'image/webp'
        }[path.extname(target)] || 'application/octet-stream'
      );
      res.end(fs.readFileSync(target));
    } catch {
      res.writeHead(404).end();
    }
  });
(async () => {
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const browser = await chromium.launch({ headless: true });
  try {
    for (const width of [930, 390, 320]) {
      const page = await browser.newPage({
        viewport: { width, height: 900 },
        reducedMotion: width === 320 ? 'reduce' : 'no-preference'
      });
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      page.on('response', (r) => {
        if (r.status() >= 400) errors.push(r.status() + ' ' + r.url());
      });
      await page.goto('http://127.0.0.1:' + server.address().port + '/');
      assert.equal(await page.locator('.card').count(), 8);
      assert.equal(
        await page.locator('img').evaluateAll(async (imgs) => {
          imgs.forEach((i) => (i.loading = 'eager'));
          await Promise.all(imgs.map((i) => i.decode()));
          return imgs.every((i) => i.naturalWidth > 0);
        }),
        true
      );
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        true
      );
      await page.getByLabel('Find a chapter').fill('clock');
      assert.equal(await page.locator('.card:visible').count(), 1);
      assert.equal(await page.locator('#count').textContent(), '1 chapter found');
      await page.getByRole('button', { name: 'Try Signal Bell' }).click();
      assert.equal(await page.locator('#preview-title').textContent(), 'Signal Bell');
      assert.equal(await page.locator('#standalone').getAttribute('href'), 'departure-clock/');
      await page.frameLocator('#demo').locator('#clock').waitFor();
      await page.frameLocator('#demo').getByRole('button', { name: '+ 5 min' }).click();
      assert.equal(await page.frameLocator('#demo').locator('#clock').textContent(), '07:05');
      await page.getByLabel('Find a chapter').fill('nonexistent');
      assert.equal(await page.locator('.card:visible').count(), 0);
      await page.getByLabel('Find a chapter').fill('');
      assert.equal(await page.locator('.card:visible').count(), 8);
      await page.getByRole('button', { name: 'Try Last Postcard' }).click();
      await page.frameLocator('#demo').locator('#preview').waitFor();
      await page.waitForFunction(() => {
        const i = document.querySelector('#demo');
        const m = i.contentDocument?.querySelector('main');
        return m && Math.abs(i.clientHeight - Math.ceil(m.getBoundingClientRect().height)) <= 4;
      });
      assert.equal(
        await page.frameLocator('#demo').locator('#preview').getAttribute('width'),
        '1200'
      );
      assert.deepEqual(errors, []);
      await page.screenshot({ path: '/tmp/aozora-gallery-' + width + '.png', fullPage: true });
      await page.close();
      console.log('Aozora gallery search and preview pass', width);
    }
  } finally {
    await browser.close();
    server.close();
  }
})().catch((e) => {
  console.error(e);
  server.close();
  process.exitCode = 1;
});
