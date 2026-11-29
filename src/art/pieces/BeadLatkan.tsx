import type { ReactElement } from 'react'
import { BrassDefs, useUid } from '../primitives/defs'
import { f } from '../primitives/geometry'
import { pal } from '../primitives/palette'
import type { VectorProps } from './types'

export const LATKAN_W = 16
const TASSEL_H = 25

/**
 * Hanging beaded latkan: gold + maroon beads with larger amber accent beads on a thin cord, ending in a
 * bronze bell-shaped tassel with fringe (inline SVG, no filters; sways via CSS transform).
 */
export function BeadLatkan({ className, style, length = 300 }: VectorProps) {
  const id = useUid('lk')
  const W = LATKAN_W
  const cx = W / 2
  const beads: ReactElement[] = []
  const end = length - TASSEL_H
  let y = 4
  let i = 0
  while (y < end - 3) {
    const k = i % 6
    if (k === 5) {
      beads.push(
        <g key={i}>
          <circle
            cx={cx}
            cy={f(y + 1.2)}
            r="3.5"
            fill="#d9cfae"
            stroke={pal.brassDark}
            strokeWidth=".4"
            strokeOpacity=".6"
          />
          <circle cx={f(cx - 1)} cy={f(y)} r="1" fill="#fff6d6" opacity=".7" />
        </g>,
      )
      y += 8.2
    } else if (k === 2) {
      beads.push(
        <g key={i}>
          <circle cx={cx} cy={f(y)} r="2.5" fill={pal.beadMaroon} />
          <circle cx={f(cx - 0.8)} cy={f(y - 0.8)} r=".7" fill="#e9a0a0" opacity=".6" />
        </g>,
      )
      y += 5.6
    } else {
      beads.push(<circle key={i} cx={cx} cy={f(y)} r="2.2" fill={`url(#${id}-ball)`} />)
      y += 5.2
    }
    i++
  }
  const t = end
  const strands: ReactElement[] = []
  for (let s = 0; s < 6; s++) {
    const x = 3.6 + s * 1.76
    strands.push(<line key={s} x1={f(x)} y1={t + 16} x2={f(x + (s - 2.5) * 0.12)} y2={t + 23.5} />)
  }
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${W} ${f(length)}`}
      className={className}
      style={style}
      aria-hidden="true"
    >
      <defs>
        <BrassDefs id={id} tone="antique" />
      </defs>
      <line x1={cx} y1="0" x2={cx} y2={f(t + 4)} stroke="#6b4e1a" strokeWidth=".7" />
      {beads}
      {/* tassel: connector, bronze bell cap, rim, fringe */}
      <circle cx={cx} cy={t + 2} r="2" fill={`url(#${id}-ball)`} />
      <path
        d={`M3.8 ${t + 14.4}C3.8 ${t + 5.5} 12.2 ${t + 5.5} 12.2 ${t + 14.4}L14 ${t + 16}H2Z`}
        fill={`url(#${id}-bell)`}
        stroke={pal.brassDark}
        strokeWidth=".5"
        strokeOpacity=".7"
      />
      <rect x="1.6" y={t + 15.4} width="12.8" height="2" rx="1" fill={`url(#${id}-cyl)`} />
      <g stroke={pal.brassMid} strokeWidth=".7" strokeLinecap="round">
        {strands}
      </g>
      <g fill={pal.brassDark}>
        {[0, 2, 4].map((s) => (
          <circle key={s} cx={f(3.6 + s * 1.76 + 0.2)} cy={t + 24} r=".6" />
        ))}
      </g>
    </svg>
  )
}
