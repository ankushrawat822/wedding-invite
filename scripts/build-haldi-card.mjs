/**
 * Composes the Haldi event card (1080×1920, no text: live text is laid over it by EventCard) from the owner's
 * sprite sheet art-src/gemini/"haldi art.png": the background + still pieces → public/art/custom/event-haldi.webp,
 * the moving pieces → public/art/custom/haldi/*.webp + a position/animation manifest read by EventCard.
 * Text zone kept clear: x 6–74%, y ~17–58% (EventCard zones.haldi).
 * Shared cutting/writing code: scripts/lib/sprite-card.mjs. Run: node scripts/build-haldi-card.mjs
 */
import { loadSheet, writeCard, W, H } from './lib/sprite-card.mjs'

// sprite boxes in the sheet [x0, y0, x1, y1] (found by connected components on alpha)
const box = {
  vine: [36, 44, 496, 696],
  urli: [540, 60, 900, 260],
  bowl: [952, 72, 1160, 244],
  diya: [1168, 152, 1260, 240],
  umbrella: [296, 288, 696, 648],
  roses: [784, 608, 900, 716],
  marigoldSprig: [636, 620, 768, 712],
  marigoldPair: [400, 636, 488, 712],
  marigold: [308, 640, 380, 712],
  rosebud: [920, 604, 1000, 712],
  leafSprig: [1100, 604, 1188, 708],
  petalA: [1024, 632, 1080, 692],
  petalB: [512, 688, 552, 712],
}
const sheet = await loadSheet('art-src/gemini/haldi art.png')
const piece = (name, scale, opts) => sheet.piece(box[name], scale, opts)

// soft turmeric wash: cream paper, warm glow behind the vine and the bottom still-life
const bgSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="v" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FCF8EA"/><stop offset=".55" stop-color="#FBF4DC"/><stop offset="1" stop-color="#F6E7B0"/>
    </linearGradient>
    <radialGradient id="tr" cx="1" cy="0" r=".75"><stop offset="0" stop-color="#F7E08A" stop-opacity=".55"/><stop offset="1" stop-color="#F7E08A" stop-opacity="0"/></radialGradient>
    <radialGradient id="b" cx=".5" cy="1" r=".6"><stop offset="0" stop-color="#F3C95A" stop-opacity=".35"/><stop offset="1" stop-color="#F3C95A" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#v)"/>
  <rect width="100%" height="100%" fill="url(#tr)"/>
  <rect width="100%" height="100%" fill="url(#b)"/>
</svg>`

// still pieces → baked into the card background
const still = [
  { input: await piece('bowl', 1.15), left: 790, top: 1488 },
  { input: await piece('diya', 1.35), left: 300, top: 1712 },
  { input: await piece('urli', 1.3), left: 470, top: 1560 },
  { input: await piece('marigold', 1.35), left: 26, top: 1790 },
  { input: await piece('marigoldPair', 1.3), left: 150, top: 1800 },
  { input: await piece('roses', 1.2), left: 900, top: 1770 },
]

/**
 * moving pieces → separate transparent WebPs, laid over the card by EventCard (CSS `.card-move`).
 * anim: rot = ± degrees, x/y = ± px drift (at the 1080px design width, scaled by the card), d = seconds,
 * origin = CSS transform-origin inside the piece.
 */
const moving = [
  // corner vine sways from the top-right corner where it "hangs"
  {
    name: 'vine',
    buf: await piece('vine', 1.5, { flip: true }),
    left: 1080 - 690 + 18,
    top: -28,
    anim: { rot: 1.4, d: 6.5, origin: '100% 0%' },
  },
  // umbrella rocks around the end of its handle
  {
    name: 'umbrella',
    buf: await piece('umbrella', 1.42, { rotate: -6 }),
    left: 10,
    top: 1180,
    anim: { rot: 2.2, d: 5.2, origin: '70% 96%' },
  },
  // little sprigs nod from their stems
  {
    name: 'marigold-sprig',
    buf: await piece('marigoldSprig', 1.25),
    left: 300,
    top: 1795,
    anim: { rot: 4, d: 3.8, delay: -1.2, origin: '50% 100%' },
  },
  {
    name: 'rosebud',
    buf: await piece('rosebud', 1.1),
    left: 860,
    top: 1690,
    anim: { rot: 4, d: 4.2, delay: -0.6, origin: '40% 100%' },
  },
  {
    name: 'leaf-sprig',
    buf: await piece('leafSprig', 1.1, { flip: true }),
    left: 980,
    top: 1690,
    anim: { rot: 5, d: 3.6, delay: -2, origin: '30% 100%' },
  },
  // petals drift
  {
    name: 'petal-1',
    buf: await piece('petalA', 1.2),
    left: 640,
    top: 1470,
    anim: { rot: 14, x: 10, y: -14, d: 4.6, origin: '50% 50%' },
  },
  {
    name: 'petal-2',
    buf: await piece('petalB', 1.4),
    left: 420,
    top: 1520,
    anim: { rot: 18, x: -8, y: -12, d: 5.4, delay: -2.2, origin: '50% 50%' },
  },
  {
    name: 'petal-3',
    buf: await piece('petalA', 1.0, { rotate: 40 }),
    left: 120,
    top: 1110,
    anim: { rot: 16, x: 12, y: 10, d: 6, delay: -3, origin: '50% 50%' },
  },
]

await writeCard({
  id: 'haldi',
  bgSvg,
  still,
  moving,
  // diya flame: a soft glow that flickers (pure CSS, no image)
  glows: [{ left: 33.4, top: 90.2, width: 5.5, d: 1.6 }],
})
