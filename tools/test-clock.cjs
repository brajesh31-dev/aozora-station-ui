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
      await page.goto(pathToFileURL(path.resolve(__dirname, '../departure-clock/index.html')).href);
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
      assert.equal(await page.locator('#clock').textContent(), '07:00');
      const first = page.locator('.departure').first();
      assert.equal(await first.getAttribute('data-state'), 'upcoming');
      await page.getByRole('button', { name: '+ 5 min' }).click();
      assert.equal(await first.getAttribute('data-state'), 'boarding');
      const range = page.getByRole('slider');
      await range.focus();
      await page.keyboard.press('ArrowRight');
      await page.keyboard.press('ArrowRight');
      assert.equal(await first.getAttribute('data-state'), 'departing');
      await page.keyboard.press('ArrowRight');
      assert.equal(await first.getAttribute('data-state'), 'departed');
      await page.getByRole('button', { name: 'Play demo' }).click();
      await page.waitForFunction(() => Number(document.querySelector('#time').value) >= 9);
      await page.getByRole('button', { name: 'Pause demo' }).click();
      const paused = await range.inputValue();
      await page.waitForTimeout(1150);
      assert.equal(await range.inputValue(), paused);
      await range.focus();
      await page.keyboard.press('End');
      assert.equal(await page.locator('#clock').textContent(), '08:15');
      assert.equal(await page.locator('.departure[data-state=departed]').count(), 6);
      assert.equal(await page.getByRole('button', { name: 'Play demo' }).isDisabled(), true);
      await page.getByRole('button', { name: 'Reset' }).click();
      assert.equal(await page.locator('#clock').textContent(), '07:00');
      assert.equal(await page.locator('.departure[data-state=upcoming]').count(), 6);
      assert.deepEqual(errors, []);
      await page.screenshot({ path: '/tmp/aozora-clock-' + width + '.png', fullPage: true });
      await page.close();
      console.log('Signal Bell pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
