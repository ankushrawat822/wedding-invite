import { test, type Page } from '@playwright/test'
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

async function toSection(page: Page, name: string) {
  await page.evaluate(
    (n) =>
      document.querySelector(`section[data-section="${n}"]`)?.scrollIntoView({ block: 'start' }),
    name,
  )
  await page.evaluate(() => window.scrollBy(0, -12))
  await page.waitForTimeout(250)
}

test('M1 · hero typewriter timeline', async ({ page }) => {
  mkdirSync(OUT, { recursive: true })
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)
  for (const ms of [700, 1500, 4200]) {
    await page.waitForTimeout(ms === 700 ? 700 : ms === 1500 ? 800 : 2700)
    await page.screenshot({ path: `${OUT}/m1-hero-t${ms}.png` })
  }
})

test('M1 · scroll closed → unroll → petals → popover → persisted', async ({ page }) => {
  mkdirSync(OUT, { recursive: true })
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(String(e)))
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))

  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)
  await toSection(page, 'scroll-invite')
  await page.screenshot({ path: `${OUT}/m1-scroll-closed.png` })

  await page.getByRole('button', { name: /tap the scroll to open/i }).click()
  let last = 0
  for (const ms of [500, 900, 1300, 2200, 4000]) {
    await page.waitForTimeout(ms - last)
    last = ms
    await page.screenshot({ path: `${OUT}/m1-scroll-open-t${ms}.png` })
  }
  await page.waitForTimeout(6500)
  if ((await page.locator('canvas').count()) !== 0) throw new Error('petal canvas still mounted')
  await page.screenshot({ path: `${OUT}/m1-scroll-settled.png` })

  await page.getByRole('button', { name: /feb 2027/i }).click()
  await page.waitForTimeout(350)
  await page.screenshot({ path: `${OUT}/m1-popover.png` })
  const items = await page.getByRole('menuitem').allTextContents()
  if (items.length !== 2) throw new Error(`expected 2 menu items, got ${items.join('|')}`)

  // Tap outside closes the popover.
  await page.mouse.click(30, 60)
  await page.waitForTimeout(300)
  if ((await page.getByRole('menuitem').count()) !== 0) throw new Error('popover did not close')

  // Open state persists for the session: reload → already open, no petals.
  await page.reload()
  await page.evaluate(() => document.fonts.ready)
  await toSection(page, 'scroll-invite')
  await page.waitForTimeout(400)
  if ((await page.locator('canvas').count()) !== 0) throw new Error('petals replayed on reload')
  await page.screenshot({ path: `${OUT}/m1-scroll-restored.png` })

  if (errors.length) throw new Error(`console errors: ${errors.join(' | ')}`)
})

test('M1 · scroll fits at 320px (open)', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)
  await toSection(page, 'scroll-invite')
  await page.getByRole('button', { name: /tap the scroll to open/i }).click()
  await page.waitForTimeout(2400)
  await page.getByRole('button', { name: /feb 2027/i }).click()
  await page.waitForTimeout(350)
  await page.screenshot({ path: `${OUT}/m1-scroll-320.png` })
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
  if (overflow > 0) throw new Error(`overflow ${overflow}px`)
})

test('MA · art gallery (dev-only /?art)', async ({ page }) => {
  mkdirSync(OUT, { recursive: true })
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(String(e)))
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  await page.setViewportSize({ width: 980, height: 1200 })
  await page.goto('/?art')
  await page.evaluate(() => document.fonts.ready)
  await page.waitForSelector('[data-gallery-item]')
  await page.waitForTimeout(600)
  const ids = await page.$$eval('[data-gallery-item]', (els) =>
    els.map((e) => e.getAttribute('data-gallery-item') as string),
  )
  for (const id of ids) {
    await page.locator(`[data-gallery-item="${id}"]`).screenshot({ path: `${OUT}/art-${id}.png` })
  }
  if (errors.length) throw new Error(`console errors: ${errors.join(' | ')}`)
})

test('MA · hero + blessings with vector art in place', async ({ page }) => {
  mkdirSync(OUT, { recursive: true })
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(3600)
  await page.screenshot({ path: `${OUT}/ma-hero.png` })
  await toSection(page, 'blessings')
  await page.screenshot({ path: `${OUT}/ma-blessings.png` })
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
