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
    await page.waitForTimeout(1700)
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

test('hero: mantra → Ganesha → video → scene fits at 390x844 and 320x568, nothing overflows', async ({
  page,
}) => {
  mkdirSync(OUT, { recursive: true })
  for (const [w, h, name] of [
    [390, 844, 'hero-390'],
    [320, 568, 'hero-320'],
  ] as const) {
    await page.setViewportSize({ width: w, height: h })
    await page.goto('/')
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(3600)
    const m = await page.evaluate(() => {
      const card = document.querySelector('section[data-section="hero"]')!.getBoundingClientRect()
      const q = (s: string) => document.querySelector(s)!.getBoundingClientRect()
      const title = q('#hero-title')
      const gan = q('[data-art="hero.ganesha"], img[alt*="Ganesha"]')
      const vid = q('[data-hero-video]')
      return {
        cardH: card.height,
        titleBottom: title.bottom - card.top,
        ganTop: gan.top - card.top,
        ganBottom: gan.bottom - card.top,
        vidTop: vid.top - card.top,
        vidBottom: vid.bottom - card.top,
        vidLeft: vid.left - card.left,
        vidRight: card.right - vid.right,
        overflowX: document.documentElement.scrollWidth - innerWidth,
      }
    })
    if (m.overflowX > 0) throw new Error(`${name}: overflow ${m.overflowX}px`)
    if (!(m.titleBottom <= m.ganTop + 4 && m.ganBottom <= m.vidTop + 12))
      throw new Error(`${name}: order broken ${JSON.stringify(m)}`)
    if (m.vidLeft < 0 || m.vidRight < 0) throw new Error(`${name}: video outside card`)
    if (w === 390 && m.vidBottom > h - 28 + 4)
      throw new Error(`${name}: video not on first screen ${JSON.stringify(m)}`)
    console.log(name, JSON.stringify(m))
    await page.screenshot({ path: `${OUT}/${name}.png` })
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

/** Records a short synthetic WebM in the browser (no ffmpeg needed) and serves it at /video/test.webm. */
async function serveTestVideo(page: Page) {
  await page.goto('/?x=1')
  const b64 = await page.evaluate(async () => {
    const c = document.createElement('canvas')
    c.width = 320
    c.height = 180
    const g = c.getContext('2d')!
    const stream = c.captureStream(30)
    const rec = new MediaRecorder(stream, { mimeType: 'video/webm' })
    const chunks: Blob[] = []
    rec.ondataavailable = (e) => chunks.push(e.data)
    rec.start()
    let n = 0
    const iv = setInterval(() => {
      g.fillStyle = `hsl(${(n * 12) % 360} 60% 60%)`
      g.fillRect(0, 0, 320, 180)
      n++
    }, 33)
    await new Promise((r) => setTimeout(r, 1500))
    clearInterval(iv)
    await new Promise<void>((r) => {
      rec.onstop = () => r()
      rec.stop()
    })
    const buf = await new Blob(chunks, { type: 'video/webm' }).arrayBuffer()
    let s = ''
    new Uint8Array(buf).forEach((v) => (s += String.fromCharCode(v)))
    return btoa(s)
  })
  const body = Buffer.from(b64, 'base64')
  await page.route(
    (url) => url.pathname === '/video/test.webm',
    (route) =>
      route.fulfill({ body, contentType: 'video/webm', headers: { 'Accept-Ranges': 'none' } }),
  )
}

test('hero video: autoplays muted in view, pauses out of view, sound toggle, play button', async ({
  page,
}) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(String(e)))
  await serveTestVideo(page)
  await page.goto('/?videoSrc=/video/test.webm')
  await page.evaluate(() => document.fonts.ready)
  const vid = page.locator('[data-hero-video] video')
  await vid.waitFor()
  const attrs = await vid.evaluate((v: HTMLVideoElement) => ({
    muted: v.muted,
    loop: v.loop,
    playsInline: v.playsInline,
    preload: v.preload,
  }))
  if (!attrs.muted || !attrs.loop || !attrs.playsInline || attrs.preload !== 'metadata')
    throw new Error(`bad video attrs ${JSON.stringify(attrs)}`)

  // in view → autoplays
  await page.waitForFunction(() => {
    const v = document.querySelector('[data-hero-video] video') as HTMLVideoElement
    return v && !v.paused
  })
  await page.screenshot({ path: `${OUT}/hero-video-playing.png` })

  // sound toggle: unmute then mute
  const speaker = page.getByRole('button', { name: /unmute video/i })
  await speaker.click()
  if (await vid.evaluate((v: HTMLVideoElement) => v.muted)) throw new Error('did not unmute')
  await page.getByRole('button', { name: /^mute video/i }).click()
  if (!(await vid.evaluate((v: HTMLVideoElement) => v.muted))) throw new Error('did not mute')

  // scrolled out of view → paused
  await toSection(page, 'venue')
  await page.waitForFunction(
    () => (document.querySelector('[data-hero-video] video') as HTMLVideoElement).paused,
  )
  // back in view → plays again
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForFunction(
    () => !(document.querySelector('[data-hero-video] video') as HTMLVideoElement).paused,
  )
  if (errors.length) throw new Error(`errors: ${errors.join(' | ')}`)
})

test('hero video: reduced motion does not autoplay and shows the play button', async ({
  browser,
}) => {
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    reducedMotion: 'reduce',
    isMobile: true,
    hasTouch: true,
  })
  const page = await ctx.newPage()
  await serveTestVideo(page)
  await page.goto('/?videoSrc=/video/test.webm')
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(1500)
  const paused = await page
    .locator('[data-hero-video] video')
    .evaluate((v: HTMLVideoElement) => v.paused)
  if (!paused) throw new Error('video autoplayed under reduced motion')
  await page.getByRole('button', { name: /play video/i }).click()
  await page.waitForFunction(
    () => !(document.querySelector('[data-hero-video] video') as HTMLVideoElement).paused,
  )
  await ctx.close()
})

test('MA · event card live text fits its card at the 320px card width (192px) and at 390 (240px)', async ({
  page,
}) => {
  await page.setViewportSize({ width: 980, height: 1200 })
  await page.goto('/?art')
  await page.evaluate(() => document.fonts.ready)
  await page.waitForSelector('article[aria-label]')
  for (const width of [192, 240]) {
    const bad = await page.evaluate((w) => {
      const out: string[] = []
      document.querySelectorAll<HTMLElement>('article[aria-label]').forEach((card) => {
        card.style.width = `${w}px`
        const cr = card.getBoundingClientRect()
        const zone = card.querySelector<HTMLElement>('div.absolute')!
        const zr = zone.getBoundingClientRect()
        const name = card.getAttribute('aria-label')
        if (zr.right > cr.right + 0.5 || zr.left < cr.left - 0.5)
          out.push(`${name}@${w}: text zone outside card`)
        if (zr.bottom > cr.top + cr.height * 0.72)
          out.push(
            `${name}@${w}: text runs into the art area (bottom ${(((zr.bottom - cr.top) / cr.height) * 100).toFixed(0)}%)`,
          )
        zone.querySelectorAll<HTMLElement>('*').forEach((el) => {
          const r = el.getBoundingClientRect()
          if (r.width && (r.right > zr.right + 1 || r.left < zr.left - 1))
            out.push(
              `${name}@${w}: <${el.tagName.toLowerCase()}> "${(el.textContent ?? '').slice(0, 24)}" overflows its zone`,
            )
        })
      })
      return out
    }, width)
    if (bad.length) throw new Error(bad.join('\n'))
  }
})

test('M2 · venue maps link, rsvp tel links, reveal animation (and reduced motion)', async ({
  page,
  browser,
}) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(String(e)))
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)

  // Maps link: real <a>, official deep link, opens in a new tab safely.
  const maps = page.getByRole('link', { name: /open in google maps/i })
  const href = await maps.getAttribute('href')
  if (!href?.startsWith('https://www.google.com/maps/search/?api=1&query=Umaid'))
    throw new Error(`bad maps href: ${href}`)
  if ((await maps.getAttribute('target')) !== '_blank')
    throw new Error('maps link should open a new tab')
  if (!(await maps.getAttribute('rel'))?.includes('noopener'))
    throw new Error('maps link missing noopener')

  // RSVP: three tel: links with the dummy numbers.
  const tels = await page
    .locator('a[href^="tel:"]')
    .evaluateAll((els) => els.map((e) => e.getAttribute('href')))
  if (
    JSON.stringify(tels) !==
    JSON.stringify(['tel:+919800000001', 'tel:+919800000002', 'tel:+919800000003'])
  )
    throw new Error(`tel links: ${tels.join(',')}`)

  // Reveal: content is hidden before the section is scrolled to, then fades/rises in.
  const lead = page.locator('#blessings-lead')
  const op0 = await lead.evaluate((e) => getComputedStyle(e.parentElement!).opacity)
  if (Number(op0) > 0.05) throw new Error(`blessings text visible before scroll (opacity ${op0})`)
  await toSection(page, 'blessings')
  await page.waitForTimeout(1800)
  const op1 = await lead.evaluate((e) => getComputedStyle(e.parentElement!).opacity)
  if (Number(op1) < 0.99) throw new Error(`blessings text not revealed (opacity ${op1})`)
  if (errors.length) throw new Error(errors.join(' | '))

  // Reduced motion: still revealed, but with no translate (opacity-only).
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    reducedMotion: 'reduce',
  })
  const rm = await ctx.newPage()
  await rm.goto('/')
  await rm.evaluate(() => document.fonts.ready)
  await toSection(rm, 'family-invite')
  await rm.waitForTimeout(600)
  const tf = await rm
    .locator('section[data-section="family-invite"] h2')
    .first()
    .evaluate((e) => getComputedStyle(e.parentElement!.parentElement!).transform)
  if (tf !== 'none' && !/matrix\(1, 0, 0, 1, 0, 0\)/.test(tf))
    throw new Error(`reduced motion still moves: ${tf}`)
  await ctx.close()
})
