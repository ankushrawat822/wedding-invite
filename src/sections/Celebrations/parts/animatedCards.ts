import type { ArtKey } from '../../../content/assets'
import type { CelebrationEvent } from '../../../content/wedding'
import haldiLayers from './haldi-layers.json'
import sangeetLayers from './sangeet-layers.json'

/**
 * Owner addition: animated cards. A still background + pieces that move a little (CSS `.card-move`, transform only,
 * paused off-screen, off for reduced motion). Positions/sizes are % of the card; drift is in card-width units.
 */
export interface Layer {
  /** raster file, or an art key from assets.ts */
  src?: string
  art?: ArtKey
  /** diya flame glow (pure CSS) */
  glow?: boolean
  left: number
  top: number
  width: number
  rot?: number
  /** lowest opacity of a gentle pulse back to 1 (twinkle) */
  op?: number
  /** drift in px at the 1080px design width */
  x?: number
  y?: number
  d: number
  delay?: number
  origin?: string
}

export const animatedCards: Partial<
  Record<CelebrationEvent['id'], { bg: ArtKey; layers: Layer[] }>
> = {
  // the whole pomegranate vine + wildflowers sway together from the bottom-right, like a breeze
  mehndi: {
    bg: 'events.mehndiBg',
    layers: [
      {
        art: 'events.mehndiArt',
        left: 0,
        top: 0,
        width: 100,
        rot: 1.1,
        d: 6.5,
        origin: '88% 100%',
      },
    ],
  },
  // built by scripts/build-haldi-card.mjs
  haldi: { bg: 'events.haldi', layers: haldiLayers as Layer[] },
  // night theme, built by scripts/build-sangeet-card.mjs
  sangeet: { bg: 'events.sangeet', layers: sangeetLayers as Layer[] },
}
