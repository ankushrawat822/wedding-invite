/**
 * Sangeet event card — night theme, pieces kept to two corners (1080×1920, no text) from the owner's sheet art-src/gemini/sangeet_art.png.
 * Text zone kept clear: x 12–88%, y ~25–62% (EventCard zones.sangeet). Text is drawn white (zones.sangeet.dark).
 * Shared cutting/writing code: scripts/lib/sprite-card.mjs. Run: node scripts/build-sangeet-card.mjs
 */
import { loadSheet, writeCard, W, H } from './lib/sprite-card.mjs'

// sprite boxes in the sheet [x0, y0, x1, y1] (connected components on alpha)
const box = {
  sitar: [984, 44, 1292, 320],
  dholak: [52, 68, 292, 284],
  tabla: [344, 72, 628, 260],
  lanternBig: [60, 296, 164, 556],
  lanternSmall: [184, 296, 272, 532],
  lights: [316, 328, 656, 472],
  moon: [1056, 360, 1256, 508], // moon + its little stars (whole)
  ghungroo: [360, 520, 660, 708],
  diyaA: [1056, 528, 1136, 600],
  diyaB: [1068, 612, 1164, 700],
  flowers: [1152, 560, 1288, 704],
  petalA: [1176, 528, 1204, 552],
  petalB: [1216, 536, 1248, 568],
  petalC: [1256, 556, 1284, 584],
  notes: [64, 588, 304, 716],
}
// the Gemini sparkle sits by the flowers, bottom-right; elsewhere the sheet has real white glows/stars
const sheet = await loadSheet('art-src/gemini/sangeet_art.png', {
  sparkle: [[1100, 540, 1344, 756]],
})
const piece = (name, scale, opts) => sheet.piece(box[name], scale, opts)

// night sky: deep indigo, warming to violet at the bottom (owner asked for indigo blue), soft lamp-glow in the two art corners,
// a fine gold inset line like the rest of the invite. No stars or moon (owner).
const bgSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="v" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#191A44"/><stop offset=".55" stop-color="#25235A"/><stop offset="1" stop-color="#342453"/>
    </linearGradient>
    <radialGradient id="tl" cx="0" cy="0" r=".55"><stop offset="0" stop-color="#E9A94F" stop-opacity=".28"/><stop offset="1" stop-color="#E9A94F" stop-opacity="0"/></radialGradient>
    <radialGradient id="br" cx="1" cy="1" r=".65"><stop offset="0" stop-color="#E39A45" stop-opacity=".34"/><stop offset="1" stop-color="#E39A45" stop-opacity="0"/></radialGradient>
    <radialGradient id="c" cx=".5" cy=".42" r=".5"><stop offset="0" stop-color="#3A3A7A" stop-opacity=".5"/><stop offset="1" stop-color="#3A3A7A" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#v)"/>
  <rect width="100%" height="100%" fill="url(#c)"/>
  <rect width="100%" height="100%" fill="url(#tl)"/>
  <rect width="100%" height="100%" fill="url(#br)"/>
  <rect x="34" y="34" width="${W - 68}" height="${H - 68}" rx="14" fill="none" stroke="#C9A45C" stroke-opacity=".45" stroke-width="2"/>
</svg>`

// still pieces, bottom-right corner only: sitar leaning back, tabla in front, one diya
const still = [
  { input: await piece('sitar', 1.3), left: 690, top: 1450 },
  { input: await piece('tabla', 1.0), left: 560, top: 1705 },
  { input: await piece('diyaB', 1.15), left: 875, top: 1792 },
]

const moving = [
  // two lanterns hang in the top-left corner and sway from their hooks
  {
    name: 'lantern-big',
    buf: await piece('lanternBig', 1.3),
    left: 60,
    top: -26,
    anim: { rot: 2.2, d: 4.8, origin: '50% 0%' },
  },
  {
    name: 'lantern-small',
    buf: await piece('lanternSmall', 1.1),
    left: 205,
    top: -34,
    anim: { rot: 2.6, d: 4.1, delay: -1.6, origin: '50% 0%' },
  },
  // a few music notes drift up from the instruments' corner
  {
    name: 'notes',
    buf: await piece('notes', 1.05),
    left: 470,
    top: 1500,
    anim: { rot: 3, x: 8, y: -14, op: 0.65, d: 4.6, origin: '50% 50%' },
  },
  // two petals drift
  {
    name: 'petal-1',
    buf: await piece('petalA', 1.4),
    left: 640,
    top: 1640,
    anim: { rot: 16, x: 10, y: -12, d: 4.8, origin: '50% 50%' },
  },
  {
    name: 'petal-2',
    buf: await piece('petalB', 1.3),
    left: 1000,
    top: 1700,
    anim: { rot: 20, x: -8, y: -10, d: 5.6, delay: -2, origin: '50% 50%' },
  },
]

await writeCard({
  id: 'sangeet',
  bgSvg,
  still,
  moving,
  // diya flame glow (centre %, on the composed card)
  glows: [{ left: 86.5, top: 94.1, width: 5.5, d: 1.6 }],
})
