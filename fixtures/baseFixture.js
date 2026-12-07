const base = require('@playwright/test');

/**
 * Global hooks for EVERY test (runs automatically, nothing to call in specs).
 *  BEFORE : open URL (window size comes from playwright.config.js)
 *  AFTER  : attach full page screenshot when the test failed
 *  Retry  : retries in playwright.config.js | Close window: Playwright closes the context itself
 *
 * Specs must import { test, expect } from this file, NOT from '@playwright/test'.
 * Opt out of auto open per file/describe:  test.use({ autoOpen: false });
 * Open a different start path:             test.use({ startPath: '/hotels/' });
 */
const test = base.test.extend({
  autoOpen: [true, { option: true }],
  startPath: ['/', { option: true }],

  app: [
    async ({ page, autoOpen, startPath }, use, testInfo) => {
      if (autoOpen) {
        await page.goto(startPath, { waitUntil: 'domcontentloaded' });
      }

      await use();

      if (testInfo.status !== testInfo.expectedStatus) {
        const screenshot = await page.screenshot({ fullPage: true }).catch(() => null);
        if (screenshot) {
          await testInfo.attach('failure-screenshot', { body: screenshot, contentType: 'image/png' });
        }
      }
    },
    { auto: true },
  ],
});

module.exports = { test, expect: base.expect };
