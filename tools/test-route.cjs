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
      await page.goto(pathToFileURL(path.resolve(__dirname, '../route-scrubber/index.html')).href);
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
      assert.equal(await page.locator('#position').textContent(), 'At Aozora');
      await page.getByRole('button', { name: 'Next stop' }).click();
      assert.equal(await page.locator('#time').inputValue(), '8');
      assert.equal(await page.locator('#distance').textContent(), '4 km');
      await page.getByRole('slider').focus();
      await page.keyboard.press('ArrowRight');
      assert.equal(await page.locator('#position').textContent(), 'Pine Bay → Harbor');
      assert.equal(await page.locator('#eta').textContent(), '10 min');
      assert.equal(await page.locator('#distance').textContent(), '4.6 km');
      await page.getByRole('button', { name: 'Seek to Cove Bridge' }).click();
      assert.equal(await page.locator('#time').inputValue(), '31');
      assert.equal(await page.locator('#distance').textContent(), '17 km');
      await page.getByRole('button', { name: 'Previous stop' }).click();
      assert.equal(await page.locator('#time').inputValue(), '19');
      await page.getByRole('button', { name: 'Seek to Seabreeze' }).click();
      assert.equal(await page.locator('#distance').textContent(), '40 km');
      assert.equal(await page.locator('#eta').textContent(), 'Arrived');
      assert.equal(await page.getByRole('button', { name: 'Next stop' }).isDisabled(), true);
      await page.getByRole('button', { name: 'Return to departure' }).click();
      assert.equal(await page.locator('#time').inputValue(), '0');
      assert.equal(await page.locator('#train').evaluate((e) => e.style.left), '0%');
      assert.deepEqual(errors, []);
      await page.screenshot({ path: '/tmp/aozora-route-' + width + '.png', fullPage: true });
      await page.close();
      console.log('Coastline Reel pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
