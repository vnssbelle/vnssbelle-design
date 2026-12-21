import { test as base } from '@playwright/test'

/**
 * Set CDP_URL to test in a Chrome that is already running with
 * --remote-debugging-port, for systems Playwright ships no browser for.
 */
export const test = process.env.CDP_URL
  ? base.extend<object, object>({
      browser: [
        async ({ playwright }, use) => {
          const browser = await playwright.chromium.connectOverCDP(process.env.CDP_URL!)
          await use(browser)
          await browser.close()
        },
        { scope: 'worker' },
      ],
    })
  : base

export { expect } from '@playwright/test'
