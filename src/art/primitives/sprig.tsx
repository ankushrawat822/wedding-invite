import type { ReactElement } from 'react'
import { f, xf } from './geometry'
import { mix } from './palette'
import { rng } from './rng'

/**
 * Gold-olive leaf sprig — the small dusty-gold sprays that sit between the blooms.
 * Local space: base (0,0) → tip (0,-len).
 */
export function Sprig({
  x,
  y,
  len,
  rotate = 0,
  seed = 1,
  color = '#B89A3A',
}: {
  x: number
  y: number
  len: number
  rotate?: number
  seed?: number | string
  color?: string
}) {
  const r = rng(seed)
  const pairs = Math.max(3, Math.round(len / 11))
  const leaves: ReactElement[] = []
  const edge = { stroke: '#6e5a1c', strokeWidth: 0.35, strokeOpacity: 0.5 }
  for (let i = 0; i < pairs; i++) {
    const t = 0.18 + (i / pairs) * 0.78
    const sz = (1 - t * 0.45) * r.range(0.85, 1.1) * (len / 60)
    for (const side of [-1, 1]) {
      leaves.push(
        <path
          key={`${i}${side}`}
          d="M0 0C4-1.5 8-6 8.4-12.5 2-9-.6-4.4 0 0Z"
          fill={i % 2 ? color : mix(color, '#7A8A3A', 0.4)}
          {...edge}
          transform={`translate(${f(side * 0.4)} ${f(-t * len)}) rotate(${f(side * (52 + r.gauss() * 6))}) scale(${f(sz * side)} ${f(sz)})`}
        />,
      )
    }
  }
  leaves.push(
    <path
      key="tip"
      d="M0 0C3-2 5-7 0-14-5-7-3-2 0 0Z"
      fill={color}
      {...edge}
      transform={`translate(0 ${f(-len)}) scale(${f(len / 70 + 0.5)})`}
    />,
  )
  return (
    <g transform={xf(x, y, rotate)}>
      <path
        d={`M0 0Q${f(r.range(-4, 4))} ${f(-len * 0.5)} 0 ${f(-len)}`}
        fill="none"
        stroke="#6e5a1c"
        strokeWidth={0.8}
        strokeLinecap="round"
      />
      {leaves}
    </g>
  )
}
