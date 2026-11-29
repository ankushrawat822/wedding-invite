import { test } from '@playwright/test'
import { mkdirSync } from 'node:fs'

const OUT = 'qa/shots'

test.describe.configure({ mode: 'serial' })

test('section screenshots at 390x844', async ({ page }) => {
  mkdirSync(OUT, { recursive: true })
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)

  const names = await page.$$eval('section[data-section]', (els) =>
    els.map((el) => el.getAttribute('data-section') as string),
  )

  let i = 1
  for (const name of names) {
    const section = page.locator(`section[data-section="${name}"]`)
    await section.scrollIntoViewIfNeeded()
    await section.evaluate((el) => el.scrollIntoView({ block: 'start' }))
    await page.evaluate(() => window.scrollBy(0, -12))
    await page.waitForTimeout(350)
    await page.screenshot({ path: `${OUT}/${String(i).padStart(2, '0')}-${name}.png` })
    i++
  }
})

test('no horizontal overflow at 320 / 390 / 440', async ({ page }) => {
  for (const width of [320, 390, 440]) {
    await page.setViewportSize({ width, height: 844 })
    await page.goto('/')
    await page.evaluate(() => document.fonts.ready)
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    )
    if (overflow > 0) throw new Error(`Horizontal overflow of ${overflow}px at ${width}px`)
  }
})

test('display headings fit their box at 320px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 })
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)
  const bad = await page.$$eval('.font-display', (els) =>
    els
      .filter((el) => el.scrollWidth > el.clientWidth + 1)
      .map((el) => `${el.textContent} (${el.scrollWidth} > ${el.clientWidth})`),
  )
  if (bad.length) throw new Error(`Display text overflows at 320px: ${bad.join('; ')}`)
})
