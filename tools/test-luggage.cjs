const assert = require('node:assert/strict'),
  path = require('node:path'),
  { pathToFileURL } = require('node:url');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    for (const width of [930, 390, 320]) {
      const page = await browser.newPage({
        viewport: { width, height: 900 },
        reducedMotion: width === 320 ? 'reduce' : 'no-preference'
      });
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await page.goto(pathToFileURL(path.resolve(__dirname, '../luggage-rack/index.html')).href);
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
      assert.equal(await page.locator('#total').textContent(), '5 / 11 OCCUPIED');
      await page.getByLabel('Assign Small case').selectOption('A');
      await page.getByLabel('Assign Paper parcel').selectOption('A');
      await page.getByLabel('Assign Small case').selectOption('');
      assert.equal(await page.locator('#a-free').textContent(), '2 / 6 free');
      await page.getByLabel('Assign Blue satchel').selectOption('A');
      assert.match(await page.locator('#status').textContent(), /No 2 contiguous slots/);
      assert.equal(await page.getByLabel('Assign Blue satchel').inputValue(), '');
      await page.getByLabel('Assign Paper parcel').selectOption('');
      await page.getByLabel('Assign Blue satchel').selectOption('A');
      assert.equal(await page.locator('#a-free').textContent(), '1 / 6 free');
      await page.getByLabel('Assign Travel trunk').selectOption('B');
      assert.equal(await page.locator('#b-free').textContent(), '0 / 5 free');
      await page.getByLabel('Assign Large case').selectOption('B');
      assert.equal(await page.getByLabel('Assign Large case').inputValue(), 'A');
      assert.equal(await page.locator('#total').textContent(), '10 / 11 OCCUPIED');
      await page.getByRole('button', { name: 'Restore sample racks' }).focus();
      await page.keyboard.press('Enter');
      assert.equal(await page.locator('#total').textContent(), '5 / 11 OCCUPIED');
      assert.deepEqual(errors, []);
      await page.screenshot({ path: '/tmp/aozora-luggage-' + width + '.png', fullPage: true });
      await page.close();
      console.log('Luggage Ledger pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
