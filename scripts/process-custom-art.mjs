/**
 * One-off importer for the owner's Gemini PNGs (art-src/gemini/) → trimmed WebP in public/art/custom/.
 * - removes the Gemini sparkle watermark (flat white @ ~30% alpha, 4-fold symmetric star) by reverse alpha-blending
 * Run: node scripts/process-custom-art.mjs
 */
import sharp from 'sharp'
import { mkdirSync } from 'node:fs'

const SRC = 'art-src/gemini/'
const OUT = 'public/art/custom/'
mkdirSync(OUT, { recursive: true })

async function load(file) {
  const { data, info } = await sharp(SRC + file)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })
  return { data, w: info.width, h: info.height }
}

const isWm = (d, i) =>
  d[i + 3] >= 8 && d[i + 3] <= 110 && d[i] > 235 && d[i + 1] > 235 && d[i + 2] > 235

/** Remove the sparkle around (cx0, cy0). Finds the exact centre by symmetry, then un-blends covered pixels. */
function removeSparkle(img, cx0, cy0, R = 34, template, fixed) {
  const { data: d, w } = img
  const at = (x, y) => (y * w + x) * 4
  // best centre (half-pixel steps) = most mirror agreement between watermark pixels
  let best = { s: -1 }
  for (let cx2 = 2 * cx0 - 12; cx2 <= 2 * cx0 + 12; cx2++)
    for (let cy2 = 2 * cy0 - 12; cy2 <= 2 * cy0 + 12; cy2++) {
      let s = 0
      for (let y = cy0 - R; y <= cy0 + R; y++)
        for (let x = cx0 - R; x <= cx0 + R; x++) {
          if (!isWm(d, at(x, y))) continue
          if (isWm(d, at(cx2 - x, y))) s++
          if (isWm(d, at(x, cy2 - y))) s++
        }
      if (s > best.s) best = { s, cx2, cy2 }
    }
  const { cx2, cy2 } = fixed ? { cx2: fixed[0] * 2, cy2: fixed[1] * 2 } : best
  // alpha mask from any of the 4 mirrors that sits on transparent background
  const mask = (x, y) => {
    let a = 0
    for (const [mx, my] of [
      [x, y],
      [cx2 - x, y],
      [x, cy2 - y],
      [cx2 - x, cy2 - y],
    ]) {
      const i = at(mx, my)
      if (isWm(d, i)) a = Math.max(a, d[i + 3])
    }
    if (!a && template) a = template(x - cx2 / 2, y - cy2 / 2)
    return a / 255
  }
  const masks = []
  for (let y = cy0 - R; y <= cy0 + R; y++)
    for (let x = cx0 - R; x <= cx0 + R; x++) masks.push([x, y, mask(x, y)])
  for (const [x, y, a] of masks) {
    if (a <= 0) continue
    const i = at(x, y)
    if (isWm(d, i)) {
      d[i + 3] = 0 // watermark on empty background
    } else if (d[i + 3] > 0) {
      for (let c = 0; c < 3; c++)
        d[i + c] = Math.max(0, Math.min(255, Math.round((d[i + c] - a * 255) / (1 - a))))
    }
  }
  // clean the thin light outline left where the star edge was anti-aliased: pull any covered opaque pixel
  // that is brighter than its 5×5 neighbourhood median back to that median (dark petal veins are untouched)
  const lum = (i) => d[i] + d[i + 1] + d[i + 2]
  const copy = Uint8ClampedArray.from(d)
  for (const [x, y, a] of masks) {
    const i = at(x, y)
    if (
      a <= 0 &&
      !template?.(x - cx2 / 2 + 1, y - cy2 / 2) &&
      !template?.(x - cx2 / 2 - 1, y - cy2 / 2)
    )
      continue
    if (d[i + 3] < 250) continue
    const nb = []
    for (let dy = -2; dy <= 2; dy++)
      for (let dx = -2; dx <= 2; dx++) {
        const j = at(x + dx, y + dy)
        if (copy[j + 3] >= 250) nb.push(j)
      }
    nb.sort((p, q) => copy[p] + copy[p + 1] + copy[p + 2] - (copy[q] + copy[q + 1] + copy[q + 2]))
    const m = nb[nb.length >> 1]
    if (m !== undefined && lum(i) > copy[m] + copy[m + 1] + copy[m + 2] + 30)
      for (let c = 0; c < 3; c++) d[i + c] = copy[m + c]
  }
  return { cx: cx2 / 2, cy: cy2 / 2 }
}

/** Star alpha template sampled from a fully visible sparkle (peacock1). */
function starTemplate(img, cx, cy) {
  const { data: d, w } = img
  return (dx, dy) => {
    const i = (Math.round(cy + dy) * w + Math.round(cx + dx)) * 4
    return isWm(d, i) ? d[i + 3] : 0
  }
}

async function save(img, name, width) {
  const out = await sharp(img.data, { raw: { width: img.w, height: img.h, channels: 4 } })
    .trim({ threshold: 1 })
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 86, alphaQuality: 90 })
    .toFile(OUT + name)
  console.log(name, `${out.width}x${out.height}`, `${Math.round(out.size / 1024)}KB`)
}

// peacock1's sparkle is fully visible on transparent background → use it as the star template
const tpl = starTemplate(await load('peacock1.png'), 903.5, 903.5)
const g = await load('ganesh_idol.png')
// centre measured by eye (the petal hides the top half of the star)
console.log('ganesha sparkle at', removeSparkle(g, 744, 1032, 34, tpl, [743.5, 1031.5]))
await save(g, 'ganesha.webp', 820)

// page background (gold arch + domes, peacocks and trees at the bottom) — no watermark, convert only
const bg = await sharp(SRC + 'background_page1.png')
  .webp({ quality: 86 })
  .toFile(OUT + 'hero-bg.webp')
console.log('hero-bg.webp', `${bg.width}x${bg.height}`, `${Math.round(bg.size / 1024)}KB`)
