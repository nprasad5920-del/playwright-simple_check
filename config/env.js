// Single place to read environment variables. Never read process.env anywhere else.
require('dotenv').config({ quiet: true });

const isCI = !!process.env.CI;
const headless = process.env.HEADLESS ? process.env.HEADLESS === 'true' : isCI;

module.exports = {
  isCI,
  headless,
  baseUrl: process.env.BASE_URL || 'https://humsafarbus.in/',
  // Maximized window only makes sense for a local headed run
  maximize: !isCI && !headless,
};
