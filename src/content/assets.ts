/**
 * Art map. Doc 07 keys are the source of truth; names used in doc 03 are `aliases`.
 * To wire real art: set `src` (or drop the file named in `file` into public/art/ and run /swap-assets).
 * While `src` is missing, <Art> renders a soft placeholder in the `tint` colours.
 */
import built from '../art/built.json'

export type PlaceholderShape =
  'corner' | 'edge' | 'row' | 'full' | 'object' | 'string' | 'frame' | 'bell'

export interface ArtEntry {
  /** File name expected in public/art/ */
  file: string
  /** Set once real art exists, e.g. '/art/hero-bg.webp'. Undefined → placeholder. */
  src?: string
  /** Intrinsic size (px) of the real art, used for aspect ratio. */
  size: [number, number]
  placeholder: { shape: PlaceholderShape; tint: string[] }
}

const pink = ['#C8324F', '#E8A2B2', '#C9A45C']
const green = ['#8FA77A', '#C8D9B8', '#E1E8CF']
const gold = ['#B8893E', '#E9C77E', '#6E4F1F']

export const art = {
  hero: {
    bg: {
      file: 'hero-bg.webp',
      // owner's art (art-src/gemini → scripts/process-custom-art.mjs); includes the gold arch + bottom scene
      src: '/art/custom/hero-bg.webp',
      size: [756, 1344],
      placeholder: { shape: 'full', tint: ['#DCEAD6', '#EEF1DD', '#F4E4E8'] },
    },
    frame: {
      file: 'hero-arch-frame.webp',
      size: [1080, 2340],
      placeholder: { shape: 'frame', tint: ['#FAF7E8'] },
    },
    marigold: {
      file: 'marigold-string.webp',
      size: [160, 900],
      placeholder: { shape: 'string', tint: ['#E8821E', '#E8C21E', '#C8324F'] },
    },
    bell: {
      file: 'brass-bell.webp',
      size: [220, 420],
      placeholder: { shape: 'bell', tint: gold },
    },
    ganesha: {
      file: 'ganesha-lotus.webp',
      src: '/art/custom/ganesha.webp',
      size: [820, 1009],
      placeholder: { shape: 'object', tint: ['#D9506A', '#F2B8A0', '#8FA77A'] },
    },
    palaceScene: {
      file: 'palace-peacock-scene.webp',
      size: [1080, 700],
      placeholder: { shape: 'row', tint: [...green, '#E8E4D0'] },
    },
  },
  florals: {
    peonyTopLeft: {
      file: 'peony-cluster-a.webp',
      size: [900, 700],
      placeholder: { shape: 'corner', tint: pink },
    },
    peonyBottomRight: {
      file: 'peony-cluster-b.webp',
      size: [1000, 1100],
      placeholder: { shape: 'corner', tint: pink },
    },
    vineTopLeft: {
      file: 'blossom-vine-yellow.webp',
      size: [600, 1200],
      placeholder: { shape: 'edge', tint: ['#E8C21E', '#E8A2B2', '#8FA77A'] },
    },
    peonyLeft: {
      file: 'peony-cluster-c.webp',
      size: [700, 1000],
      placeholder: { shape: 'edge', tint: pink },
    },
    lotusRow: {
      file: 'lotus-row.webp',
      size: [1080, 520],
      placeholder: { shape: 'row', tint: ['#D987B8', '#E8A2C8', '#6E5A3A'] },
    },
    vineRight: {
      file: 'blossom-vine-laburnum.webp',
      size: [520, 1500],
      placeholder: { shape: 'edge', tint: ['#E8C21E', '#E8A2B2', '#8FA77A'] },
    },
  },
  decor: {
    latkan: {
      file: 'bead-latkan.webp',
      size: [120, 1000],
      placeholder: { shape: 'string', tint: gold },
    },
    stillLife: {
      file: 'brass-still-life.webp',
      size: [1080, 700],
      placeholder: { shape: 'row', tint: ['#8A4B2A', '#B8893E', '#E8A2B2', '#8FA77A'] },
    },
  },
  events: {
    mehndi: {
      file: 'event-mehndi.webp',
      size: [1080, 1920],
      placeholder: { shape: 'edge', tint: ['#3F7D3A', '#7FB24A', '#C8D96A'] },
    },
    sangeet: {
      file: 'event-sangeet.webp',
      // owner's art, night theme: scripts/build-sangeet-card.mjs (background + still pieces; moving pieces separate)
      src: '/art/custom/event-sangeet.webp',
      size: [1080, 1920],
      placeholder: { shape: 'edge', tint: ['#2B2F8F', '#6A2C8E', '#C9A227'] },
    },
    mehndiBg: {
      file: 'event-mehndi-bg.webp',
      size: [1080, 1920],
      placeholder: { shape: 'full', tint: ['#EEF3DC', '#F6F4E4', '#FAF7E8'] },
    },
    mehndiArt: {
      file: 'event-mehndi-art.webp',
      size: [1080, 1920],
      placeholder: { shape: 'edge', tint: ['#3F7D3A', '#7FB24A', '#C8D96A'] },
    },
    haldi: {
      file: 'event-haldi.webp',
      // owner's art: composed from art-src/gemini/"haldi art.png" by scripts/build-haldi-card.mjs
      src: '/art/custom/event-haldi.webp',
      size: [1080, 1920],
      placeholder: { shape: 'edge', tint: ['#E8C21E', '#F3DF6B', '#E8821E'] },
    },
    reception: {
      file: 'event-reception.webp',
      // owner's mock-up with its baked-in text painted out: scripts/build-reception-card.mjs (static)
      src: '/art/custom/event-reception.webp',
      size: [1080, 1920],
      placeholder: { shape: 'full', tint: ['#0F1C2B', '#1A2A40', '#C9A45C'] },
    },
    shubhVivah: {
      file: 'event-shubh-vivah.webp',
      // owner's mock-up re-laid in corners (banana tree, toran, kalash + lamp): scripts/build-vivah-card.mjs (static)
      src: '/art/custom/event-shubh-vivah.webp',
      size: [1080, 1920],
      placeholder: { shape: 'edge', tint: ['#F2C4CE', '#BFE3D6', '#EAD9B8'] },
    },
  },
} satisfies Record<string, Record<string, ArtEntry>>

type Group = keyof typeof art
export type ArtKey = {
  [G in Group]: `${G}.${Extract<keyof (typeof art)[G], string>}`
}[Group]

/** Doc 03 names → doc 07 keys, with the CSS treatment to apply (see doc 03 appendix). */
export interface ArtAlias {
  key: ArtKey
  flip?: boolean
  scale?: number
  opacity?: number
}

export const aliases = {
  'hero.bellsLeft': { key: 'hero.bell' },
  'hero.bellsRight': { key: 'hero.bell' },
  'decor.latkans': { key: 'decor.latkan' },
  'florals.peonyTopLeftAlt': { key: 'florals.peonyTopLeft' },
  'florals.peonyTopRight': { key: 'florals.peonyTopLeft', flip: true },
  'florals.peonyTopRightSmall': {
    key: 'florals.peonyTopLeft',
    flip: true,
    scale: 0.7,
    opacity: 0.45,
  },
  'florals.peonyRight': { key: 'florals.peonyBottomRight', scale: 0.55 },
} satisfies Record<string, ArtAlias>

export type ArtAliasKey = keyof typeof aliases
export type AnyArtKey = ArtKey | ArtAliasKey

export function resolveArt(name: AnyArtKey): { key: ArtKey; entry: ArtEntry; alias?: ArtAlias } {
  const alias = name in aliases ? aliases[name as ArtAliasKey] : undefined
  const key: ArtKey = alias ? (alias.key as ArtKey) : (name as ArtKey)
  const [group, item] = key.split('.') as [Group, string]
  const entry = (art[group] as Record<string, ArtEntry>)[item] as ArtEntry
  return { key, entry, alias }
}

/**
 * Raster URL for an entry. Precedence: explicit `src` (manual swap) → WebP built by `npm run art:build`
 * (listed in src/art/built.json) → undefined (→ inline vector piece, else soft placeholder).
 */
export function artSrc(entry: ArtEntry): string | undefined {
  if (entry.src) return entry.src
  return (built.files as string[]).includes(entry.file) ? `/art/${entry.file}` : undefined
}
