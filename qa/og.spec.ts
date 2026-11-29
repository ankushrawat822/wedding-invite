import { test } from '@playwright/test'
import { mkdirSync } from 'node:fs'

/** `npm run og:build` — renders the dev-only /?og page into public/og-image.jpg (1200×630). */
test.use({ deviceScaleFactor: 1, isMobile: false, hasTouch: false })

test('build og-image.jpg', async ({ page }) => {
  mkdirSync('public', { recursive: true })
  await page.setViewportSize({ width: 1200, height: 630 })
  await page.goto('/?og')
  await page.evaluate(() => document.fonts.ready)
  await page.waitForFunction(() =>
    [...document.querySelectorAll('[data-og] img')].every((i) => (i as HTMLImageElement).complete),
  )
  await page.waitForTimeout(500)
  await page
    .locator('[data-og]')
    .screenshot({ path: 'public/og-image.jpg', type: 'jpeg', quality: 90 })
})
