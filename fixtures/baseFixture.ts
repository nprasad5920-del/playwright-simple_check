import { test as base, expect as baseExpect } from '@playwright/test';

/**
 * Global hooks for EVERY test (runs automatically, nothing to call in specs).
 * Specs must import test and expect from this fixture.
 */
export const test = base.extend<{ autoOpen: boolean; startPath: string; app: void }>({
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
          await testInfo.attach('failure-screenshot', {
            body: screenshot,
            contentType: 'image/png',
          });
        }
      }
    },
    { auto: true },
  ],
});

export const expect = baseExpect;
