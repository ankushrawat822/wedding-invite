import type { ReactNode } from 'react'
import { PaperGrain, WatercolorDefs, useUid } from '../../primitives/defs'

export const EVENT = { w: 540, h: 960 } // × 2 = 1080×1920

/** Event card chassis: opaque cream (#FAF7E8) with paper grain + an optional faint theme wash on the art side. */
export function EventCardSvg({
  children,
  washes = [],
  seed = 1,
  filterScale = 2.4,
}: {
  children: (id: string) => ReactNode
  /** faint colour pools echoing the card's colour theme */
  washes?: { cx: number; cy: number; r: number; color: string; opacity: number }[]
  seed?: number
  filterScale?: number
}) {
  const id = useUid('ev')
  const { w, h } = EVENT
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${w} ${h}`} width={w} height={h}>
      <defs>
        <WatercolorDefs id={id} width={w} height={h} scale={filterScale} freq={0.05} seed={seed} />
        <filter id={`${id}wash`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="46" />
        </filter>
      </defs>
      <rect width={w} height={h} fill="#FAF7E8" />
      <g filter={`url(#${id}wash)`}>
        {washes.map((p, i) => (
          <circle key={i} cx={p.cx} cy={p.cy} r={p.r} fill={p.color} opacity={p.opacity} />
        ))}
      </g>
      <g filter={`url(#${id}-edge)`}>{children(id)}</g>
      <PaperGrain id={id} width={w} height={h} opacity={0.05} />
    </svg>
  )
}
