/**
 * Shared helpers for building animated event cards (1080×1920, no text) from the owner's Gemini sprite sheets.
 * - loadSheet(): reads a transparent sheet, optionally clears the Gemini sparkle in given regions, labels shapes
 * - sheet.piece(box, scale, opts): cuts ONE shape by its own outline (not its rectangle), scales/flips/rotates it
 * - writeCard(): background SVG + still pieces → one WebP; moving pieces → separate WebPs + a JSON manifest
 *   (read by src/sections/Celebrations/parts/animatedCards.ts; animated with CSS `.card-move` / `.card-glow`)
 */
import sharp from 'sharp'
import { mkdirSync, writeFileSync } from 'node:fs'

export const W = 1080
export const H = 1920

/** Gemini sparkle = flat white at low alpha; clear it inside `regions` ([x0,y0,x1,y1]) or everywhere if 'all'. */
function clearSparkle(data, width, regions) {
  const hit = (x, y) =>
    regions === 'all' || regions.some(([x0, y0, x1, y1]) => x >= x0 && x < x1 && y >= y0 && y < y1)
  for (let i = 0; i < data.length; i += 4) {
    const p = i / 4
    if (!hit(p % width, (p / width) | 0)) continue
    if (data[i + 3] <= 110 && data[i] > 235 && data[i + 1] > 235 && data[i + 2] > 235)
      data[i + 3] = 0
  }
}

export async function loadSheet(src, { sparkle = 'all' } = {}) {
  const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  if (sparkle) clearSparkle(data, info.width, sparkle)

  // label connected shapes on a coarse 4px grid
  const S = 4
  const gw = Math.ceil(info.width / S)
  const gh = Math.ceil(info.height / S)
  const grid = new Uint8Array(gw * gh)
  for (let y = 0; y < info.height; y++)
    for (let x = 0; x < info.width; x++)
      if (data[(y * info.width + x) * 4 + 3] > 40) grid[((y / S) | 0) * gw + ((x / S) | 0)] = 1
  const label = new Int32Array(gw * gh)
  let next = 0
  for (let p = 0; p < gw * gh; p++) {
    if (!grid[p] || label[p]) continue
    label[p] = ++next
    const stack = [p]
    while (stack.length) {
      const q = stack.pop()
      const x = q % gw
      const y = (q / gw) | 0
      for (let dy = -2; dy <= 2; dy++)
        for (let dx = -2; dx <= 2; dx++) {
          const xx = x + dx
          const yy = y + dy
          if (xx < 0 || yy < 0 || xx >= gw || yy >= gh) continue
          const r = yy * gw + xx
          if (grid[r] && !label[r]) ((label[r] = next), stack.push(r))
        }
    }
  }
  const lab = (x, y) => label[((y / S) | 0) * gw + ((x / S) | 0)]

  /** Cut the dominant shape inside `box`; `{ whole: true }` keeps every shape in the box (e.g. moon + stars). */
  async function piece([x0, y0, x1, y1], scale, { flip = false, rotate = 0, whole = false } = {}) {
    const w = x1 - x0
    const h = y1 - y0
    let own = 0
    if (!whole) {
      const count = new Map()
      for (let y = y0; y < y1; y += S)
        for (let x = x0; x < x1; x += S) {
          const l = lab(x, y)
          if (l) count.set(l, (count.get(l) ?? 0) + 1)
        }
      own = [...count].sort((a, b) => b[1] - a[1])[0][0]
    }
    const crop = Buffer.alloc(w * h * 4)
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        if (!whole && lab(x0 + x, y0 + y) !== own) continue
        const si = ((y0 + y) * info.width + x0 + x) * 4
        data.copy(crop, (y * w + x) * 4, si, si + 4)
      }
    let img = sharp(crop, { raw: { width: w, height: h, channels: 4 } }).resize({
      width: Math.round(w * scale),
    })
    if (flip) img = img.flop()
    let buf = await img.png().toBuffer()
    if (rotate)
      buf = await sharp(buf)
        .rotate(rotate, { background: { r: 0, g: 0, b: 0, alpha: 0 } })
        .png()
        .toBuffer()
    return buf
  }
  return { piece }
}

/**
 * bgSvg: full-size SVG string; still: sharp composite inputs; moving: { name, buf, left, top, anim };
 * glows: CSS-only flame glows { left, top (centre, %), width (%), d }.
 * anim: rot (± deg), x/y (± px at 1080 width), op (lowest opacity, pulses to 1), d (s), delay (s), origin.
 */
export async function writeCard({ id, bgSvg, still, moving, glows = [] }) {
  const out = `public/art/custom/event-${id}.webp`
  const dir = `public/art/custom/${id}/`
  const manifestPath = `src/sections/Celebrations/parts/${id}-layers.json`
  const res = await sharp(Buffer.from(bgSvg)).composite(still).webp({ quality: 86 }).toFile(out)
  console.log(out, `${res.width}x${res.height}`, `${Math.round(res.size / 1024)}KB`)

  mkdirSync(dir, { recursive: true })
  const pct = (v, of) => +((v / of) * 100).toFixed(3)
  const manifest = []
  for (const m of moving) {
    const meta = await sharp(m.buf).metadata()
    await sharp(m.buf).webp({ quality: 88, alphaQuality: 92 }).toFile(`${dir}${m.name}.webp`)
    manifest.push({
      src: `/art/custom/${id}/${m.name}.webp`,
      left: pct(m.left, W),
      top: pct(m.top, H),
      width: pct(meta.width, W),
      ...m.anim,
    })
  }
  for (const g of glows) manifest.push({ glow: true, ...g })
  writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n')
  console.log(manifestPath, manifest.length, 'layers')
}
