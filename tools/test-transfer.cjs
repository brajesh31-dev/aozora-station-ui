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
      await page.goto(
        pathToFileURL(path.resolve(__dirname, '../transfer-planner/index.html')).href
      );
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
      assert.equal(await page.locator('.option').count(), 6);
      assert.equal(await page.getByRole('button', { name: 'Choose 07:44 connection' }).count(), 0);
      await page.getByRole('button', { name: 'Choose 08:00 connection' }).focus();
      await page.keyboard.press('Enter');
      assert.equal(await page.locator('#wait').textContent(), '22 min');
      assert.equal(await page.locator('#total').textContent(), '82 min');
      await page.locator('#minimum').fill('30');
      assert.equal(await page.locator('#total').textContent(), '—');
      assert.equal(await page.getByRole('button', { name: 'Choose 08:00 connection' }).count(), 0);
      await page.locator('#first').selectOption('3');
      assert.equal(await page.locator('.option').count(), 0);
      await page.locator('#minimum').fill('20');
      await page.getByRole('button', { name: 'Choose 11:45 connection' }).click();
      assert.equal(await page.locator('#wait').textContent(), '27 min');
      assert.equal(await page.locator('#total').textContent(), '90 min');
      await page.locator('#minimum').fill('-1');
      assert.equal(await page.locator('#total').textContent(), '—');
      await page.getByRole('button', { name: 'Restore sample trip' }).click();
      assert.equal(await page.locator('.option').count(), 6);
      assert.deepEqual(errors, []);
      await page.screenshot({ path: '/tmp/aozora-transfer-' + width + '.png', fullPage: true });
      await page.close();
      console.log('Junction Ticket pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
