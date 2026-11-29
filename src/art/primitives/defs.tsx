import { useId } from 'react'
import { pal } from './palette'

/** Unique, SVG-safe id prefix per component instance (several instances share one page). */
export function useUid(prefix = 'a'): string {
  return prefix + useId().replace(/[^a-zA-Z0-9]/g, '')
}

const metals = {
  bright: {
    dark: pal.brassDark,
    mid: pal.brassMid,
    light: pal.brassLight,
    hi: pal.brassHi,
    deep: '#4a3414',
    glint: '#fff3c9',
  },
  antique: {
    dark: pal.antiqueDark,
    mid: pal.antiqueMid,
    light: pal.antiqueLight,
    hi: pal.antiqueHi,
    deep: '#35290f',
    glint: '#f4ecc0',
  },
} as const

/**
 * Metal gradients. `bright` = polished gold brass (rods, finials); `antique` = olive temple-bell brass
 * (reference bells/tassels). Ids: `-cyl` vertical cylinder, `-bell` horizontal body, `-ball`, `-dome`.
 */
export function BrassDefs({ id, tone = 'bright' }: { id: string; tone?: keyof typeof metals }) {
  const m = metals[tone]
  return (
    <>
      <linearGradient id={`${id}-cyl`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={m.dark} />
        <stop offset=".28" stopColor={m.hi} />
        <stop offset=".52" stopColor={m.mid} />
        <stop offset=".8" stopColor={m.dark} />
        <stop offset="1" stopColor={m.deep} />
      </linearGradient>
      <linearGradient id={`${id}-bell`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor={m.deep} />
        <stop offset=".2" stopColor={m.mid} />
        <stop offset=".4" stopColor={m.hi} />
        <stop offset=".62" stopColor={m.light} />
        <stop offset=".85" stopColor={m.dark} />
        <stop offset="1" stopColor={m.deep} />
      </linearGradient>
      <radialGradient id={`${id}-ball`} cx=".35" cy=".3" r=".8">
        <stop offset="0" stopColor={m.glint} />
        <stop offset=".35" stopColor={m.light} />
        <stop offset=".75" stopColor={m.mid} />
        <stop offset="1" stopColor={m.dark} />
      </radialGradient>
      <radialGradient id={`${id}-dome`} cx=".4" cy=".25" r=".9">
        <stop offset="0" stopColor={m.hi} />
        <stop offset=".5" stopColor={m.mid} />
        <stop offset="1" stopColor={m.dark} />
      </radialGradient>
    </>
  )
}

interface WatercolorProps {
  id: string
  /** canvas size in user units (filter region) */
  width: number
  height: number
  /** displacement strength (ragged pigment edges), default 3 */
  scale?: number
  /** turbulence base frequency, default 0.04 */
  freq?: number
  seed?: number
}

/**
 * Watercolour filters for PRE-RENDERED pieces only (never inline — too slow on phones):
 *  `${id}-edge`  ragged pigment edges (feTurbulence → feDisplacementMap)
 *  `${id}-bloom` soft blurred halo merged under the source
 *  `${id}-soft`  plain soft blur (washes)
 */
export function WatercolorDefs({
  id,
  width,
  height,
  scale = 3,
  freq = 0.04,
  seed = 3,
}: WatercolorProps) {
  const region = { x: 0, y: 0, width, height, filterUnits: 'userSpaceOnUse' as const }
  return (
    <>
      <filter id={`${id}-edge`} {...region}>
        <feTurbulence
          type="fractalNoise"
          baseFrequency={freq}
          numOctaves={3}
          seed={seed}
          result="n"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="n"
          scale={scale}
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
      <filter id={`${id}-bloom`} {...region}>
        <feGaussianBlur in="SourceGraphic" stdDeviation={2} result="b" />
        <feTurbulence
          type="fractalNoise"
          baseFrequency={freq}
          numOctaves={3}
          seed={seed}
          result="n"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="n"
          scale={scale}
          xChannelSelector="R"
          yChannelSelector="G"
          result="d"
        />
        <feMerge>
          <feMergeNode in="b" />
          <feMergeNode in="d" />
        </feMerge>
      </filter>
      <filter id={`${id}-soft`} {...region}>
        <feGaussianBlur stdDeviation={1.6} />
      </filter>
    </>
  )
}

/** Paper grain overlay for OPAQUE pieces (hero bg, event cards). */
export function PaperGrain({
  id,
  width,
  height,
  opacity = 0.05,
}: {
  id: string
  width: number
  height: number
  opacity?: number
}) {
  return (
    <>
      <filter
        id={`${id}-grain`}
        x="0"
        y="0"
        width={width}
        height={height}
        filterUnits="userSpaceOnUse"
      >
        <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves={2} seed={7} />
        <feColorMatrix values="0 0 0 0 .35  0 0 0 0 .28  0 0 0 0 .15  0 0 0 .9 0" />
      </filter>
      <rect width={width} height={height} filter={`url(#${id}-grain)`} opacity={opacity} />
    </>
  )
}

/** Three-stop vertical gradient, base (bottom) → tip (top), in the petal's own bounding box. */
/**
 * Three-stop vertical gradient, base (bottom) → tip (top), in the petal's own bounding box.
 * `bands` turns it into 3 near-flat tonal bands (like satin-stitch thread colour changes).
 */
export function PetalGradient({
  id,
  base,
  mid,
  tip,
  bands = false,
}: {
  id: string
  base: string
  mid: string
  tip: string
  bands?: boolean
}) {
  return (
    <linearGradient id={id} x1="0" y1="1" x2="0" y2="0">
      {bands ? (
        <>
          <stop offset="0" stopColor={base} />
          <stop offset=".34" stopColor={base} />
          <stop offset=".46" stopColor={mid} />
          <stop offset=".66" stopColor={mid} />
          <stop offset=".78" stopColor={tip} />
          <stop offset="1" stopColor={tip} />
        </>
      ) : (
        <>
          <stop offset="0" stopColor={base} />
          <stop offset=".55" stopColor={mid} />
          <stop offset="1" stopColor={tip} />
        </>
      )}
    </linearGradient>
  )
}
