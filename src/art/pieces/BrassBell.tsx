import { BrassDefs, useUid } from '../primitives/defs'
import { f } from '../primitives/geometry'
import { pal } from '../primitives/palette'
import type { VectorProps } from './types'

/**
 * Antique temple bell in muted olive brass (inline SVG, no filters — it sways via CSS transform).
 * Design box 60×72, shown at ~30×36. Stacked tiers (domed crown → collar → shoulder → collar → fluted
 * skirt), engraved ridges, lip ring and clapper — the stepped silhouette of a Rajasthani temple bell.
 */
export function BrassBell({ className, style }: VectorProps) {
  const id = useUid('bl')
  const g = `url(#${id}-bell)`
  const cyl = `url(#${id}-cyl)`
  const edge = {
    stroke: pal.antiqueDark,
    strokeWidth: 0.6,
    strokeOpacity: 0.7,
    strokeLinejoin: 'round' as const,
  }
  const ribs = Array.from({ length: 13 }, (_, i) => {
    const xt = 18.2 + i * 2.1
    const xb = 9.4 + i * 3.6
    const t = (xb - 8) / 44
    const yb = 58 + 13 * t * (1 - t) - 0.8
    return `M${f(xt)} 43.4L${f(xb)} ${f(yb)}`
  }).join('')
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 60 72"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <defs>
        <BrassDefs id={id} tone="antique" />
      </defs>
      {/* hanging ring + neck */}
      <ellipse
        cx="30"
        cy="4.8"
        rx="4"
        ry="4.4"
        fill="none"
        stroke={`url(#${id}-ball)`}
        strokeWidth="1.9"
      />
      <rect x="26.5" y="8.4" width="7" height="4.4" rx="1.4" fill={cyl} {...edge} />
      {/* domed crown */}
      <path d="M21.5 25C21.5 16 25.5 12 30 12S38.5 16 38.5 25Z" fill={g} {...edge} />
      <rect x="19.6" y="23.6" width="20.8" height="3.4" rx="1.7" fill={cyl} {...edge} />
      {/* shoulder tier */}
      <path d="M21 27H39L42.4 40H17.6Z" fill={g} {...edge} />
      <path
        d="M20 33.4Q30 36.2 40 33.4"
        fill="none"
        stroke={pal.antiqueDark}
        strokeWidth=".6"
        strokeOpacity=".55"
      />
      <rect x="15.6" y="39.2" width="28.8" height="3.6" rx="1.8" fill={cyl} {...edge} />
      {/* fluted skirt */}
      <path d="M17 42.6H43L52 58Q30 64.5 8 58Z" fill={g} {...edge} />
      <path
        d={ribs}
        fill="none"
        stroke={pal.antiqueDark}
        strokeWidth=".55"
        strokeOpacity=".5"
        strokeLinecap="round"
      />
      <path
        d="M11.6 52.4Q30 58.6 48.4 52.4"
        fill="none"
        stroke={pal.antiqueDark}
        strokeWidth=".6"
        strokeOpacity=".5"
      />
      {/* lip */}
      <path
        d="M8 58Q30 64.5 52 58"
        fill="none"
        stroke={pal.antiqueDark}
        strokeWidth="1.8"
        strokeOpacity=".6"
      />
      <path
        d="M9.6 56.7Q30 63 50.4 56.7"
        fill="none"
        stroke={pal.antiqueHi}
        strokeWidth=".6"
        strokeOpacity=".7"
      />
      {/* soft gloss on the left of every tier + core shadow on the right */}
      <path
        d="M24 16.4C22.8 19 22.4 21.6 22.4 24.4M22.6 29.4L20.4 38.6M20 45.4C17 49.6 14 53.6 11.4 56.4"
        fill="none"
        stroke="#fff6d6"
        strokeWidth="1.8"
        strokeOpacity=".42"
        strokeLinecap="round"
      />
      <path
        d="M36.6 17C37.6 19.4 37.8 22 37.8 24.4M38 29.4L40.4 38.6M40.4 46C43 50 46 54 49 56.6"
        fill="none"
        stroke="#2a1f0a"
        strokeWidth="2.4"
        strokeOpacity=".2"
        strokeLinecap="round"
      />
      {/* clapper */}
      <circle
        cx="30"
        cy="65"
        r="3.2"
        fill={`url(#${id}-ball)`}
        stroke={pal.antiqueDark}
        strokeWidth=".5"
        strokeOpacity=".7"
      />
    </svg>
  )
}
