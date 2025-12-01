export const env = {
  BASE_URL: process.env.BASE_URL ?? 'https://demo.testim.io/',
  BROWSER: (process.env.BROWSER ?? 'chromium') as 'chromium' | 'firefox' | 'webkit',
  HEADLESS: (process.env.HEADLESS ?? 'false').toLowerCase() === 'true',
  SLOW_MO_MS: Number(process.env.SLOW_MO_MS ?? '0'),
  TIMEOUT_MS: Number(process.env.TIMEOUT_MS ?? '60000'),
};
