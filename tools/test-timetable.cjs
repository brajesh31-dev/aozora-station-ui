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
      await page.goto(pathToFileURL(path.resolve(__dirname, '../timetable-board/index.html')).href);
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
      assert.equal(await page.locator('.service').count(), 10);
      await page.locator('#destination').selectOption('Harbor');
      assert.equal(await page.locator('.service').count(), 4);
      await page.locator('#type').selectOption('Express');
      assert.equal(await page.locator('.service').count(), 2);
      await page.locator('#after').fill('09:00');
      assert.equal(await page.locator('.service').count(), 1);
      assert.equal(await page.locator('.service time').textContent(), '18:30');
      await page.locator('#after').fill('19:00');
      assert.equal(await page.locator('.service').count(), 0);
      assert.match(await page.locator('#status').textContent(), /No departures/);
      await page.getByRole('button', { name: 'Reset filters' }).focus();
      await page.keyboard.press('Enter');
      assert.equal(await page.locator('.service').count(), 10);
      assert.equal(await page.locator('.service time').first().textContent(), '07:10');
      assert.deepEqual(errors, []);
      await page.screenshot({ path: '/tmp/aozora-timetable-' + width + '.png', fullPage: true });
      await page.close();
      console.log('Platform Paper pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
