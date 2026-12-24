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
      await page.goto(pathToFileURL(path.resolve(__dirname, '../fare-ticket/index.html')).href);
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
      assert.equal(await page.locator('#total').textContent(), '24');
      assert.equal(await page.locator('.punch.done').count(), 2);
      await page.locator('#start').selectOption('5');
      await page.locator('#end').selectOption('1');
      assert.equal(await page.locator('#total').textContent(), '36');
      assert.equal(await page.locator('.punch.done').count(), 4);
      await page.locator('#service').selectOption('express');
      await page.locator('#passengers').selectOption('3');
      await page.locator('#return').focus();
      await page.keyboard.press('Space');
      assert.equal(await page.locator('#total').textContent(), '264');
      assert.equal(await page.locator('#multiple').textContent(), '3 × 2');
      await page.locator('#end').selectOption('5');
      assert.equal(await page.locator('.punch.done').count(), 0);
      assert.equal(await page.locator('#total').textContent(), '120');
      await page.getByRole('button', { name: 'Restore sample ticket' }).click();
      assert.equal(await page.locator('#total').textContent(), '24');
      assert.deepEqual(errors, []);
      await page.screenshot({ path: '/tmp/aozora-fare-' + width + '.png', fullPage: true });
      await page.close();
      console.log('Ticket Punch pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
