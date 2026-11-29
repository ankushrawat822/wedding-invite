import type { ReactElement } from 'react'
import { f, xf } from '../primitives/geometry'
import { Marigold } from '../primitives/flowers'
import { pal } from '../primitives/palette'
import { rng } from '../primitives/rng'
import type { VectorProps } from './types'

export const MARIGOLD_STRING_W = 16

const leaf = 'M0 0C2.2-1.8 2.4-5.2 0-7.4-2.4-5.2-2.2-1.8 0 0Z'

/**
 * A hanging toran: marigold blooms threaded on a cord with small leaves between (inline SVG, no filters,
 * ~14 elements per bloom). `length` is the hang length in px; same seed → same garland.
 */
export function MarigoldString({ className, style, seed = 7, length = 100 }: VectorProps) {
  const r = rng(seed)
  // banded garland like the reference: orange / yellow with crimson accents
  const band = [
    pal.marigoldOrange,
    pal.marigoldYellow,
    pal.marigoldCrimson,
    pal.marigoldAmber,
    pal.marigoldOrange,
    pal.marigoldCrimson,
  ]
  const off = r.int(0, band.length - 1)
  const W = MARIGOLD_STRING_W
  const pitch = 9.6
  const parts: ReactElement[] = []
  let i = 0
  for (let y = 7.2; y < length - 3; y += pitch, i++) {
    const x = W / 2 + r.jitter(0, 0.45)
    parts.push(
      <Marigold
        key={`m${i}`}
        x={f(x)}
        y={f(y)}
        size={f(r.range(6.6, 7.4))}
        rotate={f(r.range(0, 360))}
        seed={`${String(seed)}-${i}`}
        lowDetail
        color={band[(i + off) % band.length]}
      />,
    )
    if (i % 3 === 2 && y + pitch < length - 3) {
      const ly = y + pitch / 2
      parts.push(
        <g
          key={`l${i}`}
          fill={pal.leafMid}
          stroke={pal.leafDark}
          strokeWidth=".3"
          strokeOpacity=".5"
        >
          <path d={leaf} transform={xf(W / 2 - 0.5, ly, -62, 0.85)} />
          <path d={leaf} transform={xf(W / 2 + 0.5, ly, 62, 0.85)} />
        </g>,
      )
    }
  }
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${W} ${f(length)}`}
      className={className}
      style={style}
      aria-hidden="true"
    >
      <line x1={W / 2} y1="0" x2={W / 2} y2={f(length)} stroke="#6b4e1a" strokeWidth=".8" />
      <circle cx={W / 2} cy="1.6" r="1.5" fill="none" stroke={pal.brassMid} strokeWidth=".7" />
      {parts}
    </svg>
  )
}
