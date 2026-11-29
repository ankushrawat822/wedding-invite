/** Literal art palette (resvg has no CSS variables). Extends docs/02 tokens. */
export const pal = {
  paper: '#FAF7E8',
  ink: '#33321F',

  // petals
  pinkDeep: '#B8325A',
  pinkMid: '#D9607F',
  pinkLight: '#F0A8B8',
  blush: '#F8D4DA',
  crimson: '#C8324F',

  // lotus
  lotusBase: '#C2559A',
  lotusDeep: '#9E3C80',
  lotusMid: '#E39AC6',
  lotusTip: '#F6CCE4',
  lotusRim: '#A53C80',

  // foliage
  leafDark: '#35482B',
  leafMid: '#4F6B3E',
  leafLight: '#7E9A5A',
  leafPale: '#A9BE86',
  stem: '#4C3B27',
  stemLight: '#7A6240',

  // gold & brass
  brassDark: '#6E4F1F',
  brassMid: '#B8893E',
  brassLight: '#E9C77E',
  brassHi: '#F6E2A8',
  gold: '#C9A45C',

  // marigold
  marigoldOrange: '#E8821E',
  marigoldAmber: '#F2A51F',
  marigoldYellow: '#F6C23E',
  marigoldRed: '#D4541E',
  marigoldCrimson: '#D02F55',

  // antique (olive) brass used for temple bells + tassels
  antiqueDark: '#5a461c',
  antiqueMid: '#9a8040',
  antiqueLight: '#c9b06c',
  antiqueHi: '#e8d89c',

  // beads
  beadMaroon: '#6B1F2A',
  beadAmber: '#D9A441',
} as const

export type PaletteKey = keyof typeof pal

/** Mix two #rrggbb colours (t=0 → a, t=1 → b). */
export function mix(a: string, b: string, t: number): string {
  const pa = parseInt(a.slice(1), 16)
  const pb = parseInt(b.slice(1), 16)
  const ch = (s: number) => Math.round(((pa >> s) & 255) * (1 - t) + ((pb >> s) & 255) * t)
  return `#${((1 << 24) | (ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).slice(1)}`
}
