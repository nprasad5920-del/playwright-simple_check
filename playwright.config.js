// @ts-check
const { defineConfig, devices } = require('@playwright/test');
const env = require('./config/env');

// Local headed run -> real maximized window. Headless/CI -> fixed Full HD viewport.
const windowSettings = env.maximize
  ? { viewport: null, launchOptions: { args: ['--start-maximized'] } }
  : { viewport: { width: 1920, height: 1080 } };

module.exports = defineConfig({
  testDir: './tests',
  outputDir: 'test-results',
  fullyParallel: true,
  forbidOnly: env.isCI,
  retries: env.isCI ? 2 : 1, // auto retry failed tests
  workers: env.isCI ? 2 : undefined,
  timeout: 60_000,
  expect: {
    timeout: 10_000,
    toHaveScreenshot: { maxDiffPixelRatio: 0.02 },
  },
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['junit', { outputFile: 'reports/junit.xml' }],
  ],
  use: {
    baseURL: env.baseUrl,
    headless: env.headless,
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
    launchOptions: {
    args: ['--disable-http2'],
  },
  },
  projects: [
    {
      name: 'chromium',
      use: env.maximize
        ? {
            viewport: null,
            launchOptions: { args: ['--start-maximized'] },
          }
        : {
            ...devices['Desktop Chrome'],
            ...windowSettings,
          },
    },
  ],
});
