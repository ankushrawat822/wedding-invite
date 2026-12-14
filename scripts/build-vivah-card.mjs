/**
 * Shubh Vivah event card (1080×1920, no text), lifted from the owner's mock-up art-src/gemini/vivah_page.png
 * (756×1344, opaque, text baked in) and re-laid in CORNERS like the rest of the invite:
 *   - bottom-left: the banana tree (with its pot, jasmine and coconuts) rising up the left side, and beside its
 *     foot a tall brass lamp, the flower bowl on its stool and the kumkum/haldi platter
 *   - top-right:   a short run of the marigold/jasmine toran with its hanging strands
 *   - bottom-right: kalash on its stool, a brass lamp and a lotus
 * Left out: hanging diyas, urli, kolam, floor tiles, the second lamp and all baked-in text. Pieces are lifted off the cream wall
 * (and the beige floor) by colour distance and laid on a clean cream background.
 * Text zone kept clear: x 30–96%, y ~17–64% (EventCard zones.shubhVivah). Run: node scripts/build-vivah-card.mjs
 */
import sharp from 'sharp'
import { W, H } from './lib/sprite-card.mjs'

const SRC = 'art-src/gemini/vivah_page.png'
const WALL = [249, 245, 233]
const FLOOR = [232, 209, 178]
const { data, info } = await sharp(SRC).removeAlpha().raw().toBuffer({ resolveWithObject: true })
const SW = info.width
const SH = info.height

const dist = (i, c) =>
  Math.max(Math.abs(data[i] - c[0]), Math.abs(data[i + 1] - c[1]), Math.abs(data[i + 2] - c[2]))
const ramp = (v) => Math.max(0, Math.min(1, v))

/** RGBA cut where `keep(x,y,i)`; alpha from colour distance to the wall (and floor below `floorY`), × `edge`. */
function lift(x0, y0, x1, y1, { keep = () => true, edge = () => 1, floorY = SH } = {}) {
  const w = x1 - x0
  const h = y1 - y0
  const out = Buffer.alloc(w * h * 4)
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const sx = x0 + x
      const sy = y0 + y
      const si = (sy * SW + sx) * 3
      if (!keep(sx, sy, si)) continue
      const d = sy >= floorY ? Math.min(dist(si, WALL), dist(si, FLOOR) * 0.7) : dist(si, WALL)
      const a = ramp((d - 10) / 16) * edge(sx, sy)
      if (!a) continue
      const di = (y * w + x) * 4
      out[di] = data[si]
      out[di + 1] = data[si + 1]
      out[di + 2] = data[si + 2]
      out[di + 3] = Math.round(a * 255)
    }
  return sharp(out, { raw: { width: w, height: h, channels: 4 } })
}

const isGreen = (i) => data[i + 1] > data[i] + 4 && data[i + 1] > data[i + 2]

// ---- banana tree: left column. Excluded: the toran and its leaf tips above it (y < 105), the hanging diyas + chains (non-green,
// x 150–300, y < 600), the mock-up's text (x ≥ 236 between y 330 and 900), and the left lamp + stool
// (x ≥ 175, y 900–1214, incl. its base). The floor under the pot is lifted off.
const banana = await lift(0, 0, 300, SH, {
  keep: (x, y, i) =>
    y >= 105 &&
    !(x > 150 && y < 600 && !isGreen(i)) &&
    !(x >= 236 && y >= 330 && y < 900) &&
    !(x >= 175 && y >= 900 && y < 1214),
  floorY: 1120,
  edge: (x, y) => ramp((298 - x) / 70) * ramp((y - 105) / 60),
})
  .resize({ height: Math.round(H * 0.74) })
  .png()
  .toBuffer()
const bananaMeta = await sharp(banana).metadata()

// ---- toran run, top-right: from x 470 to the right edge; below y 215 keep only the far-right strands
// (the mock-up's date text sits left of x 612); the left end fades out.
const toran = await lift(470, 0, SW, 336, {
  keep: (x, y) => y < 215 || x >= 612,
  edge: (x, y) => ramp((x - 470) / 90) * ramp(((x >= 612 ? 336 : 215) - y) / 40),
})
  .resize({ width: Math.round((SW - 470) * 1.45) })
  .png()
  .toBuffer()
const toranMeta = await sharp(toran).metadata()

// ---- bottom-right group: kalash on stool, lamp, lotus (right of the urli, above the kolam)
const group = await lift(548, 925, SW, 1236, {
  floorY: 1100,
  // fade top/bottom cuts and the darker wall strip right of the lamp
  edge: (x, y) => ramp((y - 925) / 50) * ramp((1236 - y) / 30) * ramp((SW - 10 - x) / 40),
})
  .resize({ width: Math.round((SW - 548) * 1.55) })
  .png()
  .toBuffer()
const groupMeta = await sharp(group).metadata()

// ---- bottom-left group beside the banana's foot: tall brass lamp, flower bowl on its stool, kumkum/haldi platter.
// Excluded: the urli (x > 396 below y 1125; the side is faded) and the rice bowl of the banana group (x < 262 below y 1222).
const leftGroup = await lift(185, 925, 405, 1252, {
  keep: (x, y) => !(x > 396 && y > 1125) && !(x < 262 && y > 1222),
  floorY: 1150,
  // the urli overlaps the stool's right corner: fade that side out softly instead of cutting it
  edge: (x, y) =>
    ramp((y - 925) / 30) *
    ramp((1252 - y) / 20) *
    ramp((y > 1120 ? 384 - x : 405 - x) / (y > 1120 ? 30 : 24)),
})
  .resize({ width: Math.round(220 * 1.5) })
  .png()
  .toBuffer()
const leftGroupMeta = await sharp(leftGroup).metadata()

const bgSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="100%" height="100%" fill="rgb(${WALL.join(',')})"/></svg>`

const res = await sharp(Buffer.from(bgSvg))
  .composite([
    { input: toran, left: W - toranMeta.width, top: 0 },
    { input: group, left: W - groupMeta.width - 10, top: H - groupMeta.height - 30 },
    { input: leftGroup, left: 270, top: H - leftGroupMeta.height - 40 },
    { input: banana, left: 0, top: H - bananaMeta.height },
  ])
  .webp({ quality: 86 })
  .toFile('public/art/custom/event-shubh-vivah.webp')
console.log(
  'public/art/custom/event-shubh-vivah.webp',
  `${res.width}x${res.height}`,
  `${Math.round(res.size / 1024)}KB`,
)
