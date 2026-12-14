/**
 * Reception event card (1080×1920, no text) from the owner's mock-up art-src/gemini/reception_art_card.png
 * (756×1344 = 9:16, opaque midnight-navy, text baked in). The decorations (fireworks, orchids, chandelier, lantern,
 * lily stem, champagne, candles, disco ball) are kept exactly; only the baked-in text is painted out with the navy
 * background, so EventCard can lay the live text from wedding.ts in the same place (zones.reception).
 * Run: node scripts/build-reception-card.mjs
 */
import sharp from 'sharp'
import { W, H } from './lib/sprite-card.mjs'

const SRC = 'art-src/gemini/reception_art_card.png'
const BG = [15, 28, 43] // measured navy (sd < 1 across empty patches)

const { data, info } = await sharp(SRC).removeAlpha().raw().toBuffer({ resolveWithObject: true })
const SW = info.width

// rectangles that hold ONLY text in the mock-up [x0, y0, x1, y1] (source px); decorations sit outside them
const textBoxes = [
  [330, 345, 626, 476], // 21ST · FEB 2027, SUNDAY
  [246, 494, 712, 676], // four-line invitation
  [240, 688, 716, 812], // RECEPTION DINNER & PARTY BALL
  [284, 822, 672, 992], // time + place
]

const dist = (i) =>
  Math.max(Math.abs(data[i] - BG[0]), Math.abs(data[i + 1] - BG[1]), Math.abs(data[i + 2] - BG[2]))

// mask = text pixels (anything clearly off the navy), grown by 3px to catch anti-aliased edges
const mask = new Uint8Array(SW * info.height)
for (const [x0, y0, x1, y1] of textBoxes)
  for (let y = y0; y < y1; y++)
    for (let x = x0; x < x1; x++) if (dist((y * SW + x) * 3) > 7) mask[y * SW + x] = 1
const grown = mask.slice()
for (const [x0, y0, x1, y1] of textBoxes)
  for (let y = y0; y < y1; y++)
    for (let x = x0; x < x1; x++) {
      if (!mask[y * SW + x]) continue
      for (let dy = -3; dy <= 3; dy++)
        for (let dx = -3; dx <= 3; dx++) {
          const xx = x + dx
          const yy = y + dy
          if (xx >= x0 && xx < x1 && yy >= y0 && yy < y1) grown[yy * SW + xx] = 1
        }
    }

// paint masked pixels with the navy + the same faint grain (deterministic)
let seed = 11
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
for (let p = 0; p < grown.length; p++) {
  if (!grown[p]) continue
  const n = Math.round((rnd() - 0.5) * 2.4)
  data[p * 3] = BG[0] + n
  data[p * 3 + 1] = BG[1] + n
  data[p * 3 + 2] = BG[2] + n
}

const res = await sharp(data, { raw: { width: SW, height: info.height, channels: 3 } })
  .resize({ width: W, height: H, kernel: 'lanczos3' })
  .webp({ quality: 88 })
  .toFile('public/art/custom/event-reception.webp')
console.log(
  'public/art/custom/event-reception.webp',
  `${res.width}x${res.height}`,
  `${Math.round(res.size / 1024)}KB`,
)
