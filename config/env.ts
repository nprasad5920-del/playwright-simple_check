import dotenv from 'dotenv';

dotenv.config({ quiet: true });

export const isCI = !!process.env.CI;
export const headless = process.env.HEADLESS
  ? process.env.HEADLESS === 'true'
  : isCI;
export const baseUrl = process.env.BASE_URL || 'https://humsafarbus.in/';
export const maximize = !isCI && !headless;
