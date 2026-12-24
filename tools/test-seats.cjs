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
      await page.goto(pathToFileURL(path.resolve(__dirname, '../seat-planner/index.html')).href);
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
      assert.equal(await page.locator('.seat').count(), 24);
      assert.equal(await page.locator('.seat:disabled').count(), 4);
      const b = page.getByRole('button', { name: 'Seat 1B', exact: true });
      await b.focus();
      await page.keyboard.press('Space');
      await page.getByRole('button', { name: 'Seat 1C', exact: true }).click();
      assert.equal(await page.locator('#chosen').textContent(), '1B, 1C');
      await page.getByRole('button', { name: 'Seat 1D', exact: true }).click();
      assert.equal(await page.locator('#chosen').textContent(), '1B, 1C');
      assert.match(await page.locator('#status').textContent(), /Party size reached/);
      await page.locator('#party').selectOption('4');
      await page.getByRole('button', { name: 'Seat 1D', exact: true }).click();
      await page.locator('#party').selectOption('1');
      assert.equal(await page.locator('#party').inputValue(), '4');
      assert.equal(await page.locator('#selection-count').textContent(), '3 / 4 SELECTED');
      await b.click();
      assert.equal(await page.locator('#chosen').textContent(), '1C, 1D');
      await page.getByRole('button', { name: 'Clear seat choices' }).click();
      assert.equal(await page.locator('#chosen').textContent(), 'None selected');
      assert.equal(await page.locator('.seat[aria-pressed=true]').count(), 0);
      assert.deepEqual(errors, []);
      await page.screenshot({ path: '/tmp/aozora-seats-' + width + '.png', fullPage: true });
      await page.close();
      console.log('Window Seat pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
