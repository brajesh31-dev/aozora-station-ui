const assert = require('node:assert/strict'),
  path = require('node:path'),
  fs = require('node:fs'),
  fsp = require('node:fs/promises'),
  http = require('node:http');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const root = path.resolve(__dirname, '..'),
  server = http.createServer((req, res) => {
    try {
      const p = path.resolve(root, '.' + new URL(req.url, 'http://localhost').pathname);
      if (!p.startsWith(root + path.sep)) return res.writeHead(404).end();
      res.setHeader(
        'Content-Type',
        {
          '.html': 'text/html',
          '.css': 'text/css',
          '.js': 'text/javascript',
          '.webp': 'image/webp'
        }[path.extname(p)] || 'application/octet-stream'
      );
      res.end(fs.readFileSync(p));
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
        reducedMotion: width === 320 ? 'reduce' : 'no-preference',
        acceptDownloads: true
      });
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await page.goto('http://127.0.0.1:' + server.address().port + '/journey-postcard/index.html');
      await page.waitForFunction(() => !document.querySelector('#download').disabled);
      assert.equal(
        await page.locator('img').evaluate(async (i) => {
          await i.decode();
          return i.naturalWidth > 0;
        }),
        true
      );
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        true
      );
      const before = await page.locator('#preview').evaluate((c) => c.toDataURL('image/png'));
      await page.locator('#title').fill('My seaside ride');
      await page.locator('#note').fill('Watch the blue waves.');
      await page.locator('#theme').selectOption('peach');
      const current = await page.locator('#preview').evaluate((c) => c.toDataURL('image/png'));
      assert.notEqual(before, current);
      assert.match(await page.locator('#preview').getAttribute('aria-label'), /My seaside ride/);
      const [download] = await Promise.all([
        page.waitForEvent('download'),
        page.getByRole('button', { name: 'Download PNG' }).click()
      ]);
      assert.equal(download.suggestedFilename(), 'aozora-postcard.png');
      const bytes = await fsp.readFile(await download.path());
      assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
      assert.equal(bytes.readUInt32BE(16), 1200);
      assert.equal(bytes.readUInt32BE(20), 800);
      assert.equal(bytes.toString('base64'), current.split(',')[1]);
      await page.locator('#note').fill('a\n'.repeat(20));
      assert.equal(await page.getByRole('button', { name: 'Download PNG' }).isDisabled(), true);
      await page.getByRole('button', { name: 'Restore postcard' }).click();
      assert.equal(
        await page.locator('#preview').evaluate((c) => c.toDataURL('image/png')),
        before
      );
      assert.deepEqual(errors, []);
      await page.screenshot({ path: '/tmp/aozora-postcard-' + width + '.png', fullPage: true });
      await page.close();
      console.log('Last Postcard pass', width);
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
