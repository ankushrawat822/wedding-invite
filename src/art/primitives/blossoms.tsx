import type { ReactElement } from 'react'
import { PetalGradient, useUid } from './defs'
import { f, xf } from './geometry'
import { mix, pal } from './palette'
import { petalPath } from './petal'
import { ring, type FlowerProps } from './flowers'
import { rng } from './rng'

export type BlossomTone = 'pink' | 'white' | 'coral'

const blossomSets: Record<BlossomTone, [string, string, string]> = {
  pink: ['#d56a93', '#f0a8c0', '#fde6ec'],
  white: ['#e9c8d2', '#fbeef0', '#ffffff'],
  coral: ['#b8334e', '#e0607a', '#f6a5b4'],
}

/** Five-petal cherry blossom with a yellow stamen burst. `size` = petal length. */
export function Blossom({
  x,
  y,
  size: S,
  rotate = 0,
  seed = 1,
  tone = 'pink',
}: FlowerProps & { tone?: BlossomTone }) {
  const id = useUid('bs')
  const r = rng(seed)
  const c = blossomSets[tone]
  const rim = tone === 'white' ? '#c98ba0' : '#9c2f56'
  const fil: ReactElement[] = []
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2 + r.range(-0.2, 0.2)
    const l = S * r.range(0.32, 0.5)
    const ex = Math.sin(a) * l
    const ey = -Math.cos(a) * l
    fil.push(
      <g key={i}>
        <path d={`M0 0L${f(ex)} ${f(ey)}`} stroke="#c9902a" strokeWidth={0.5} strokeOpacity={0.8} />
        <circle cx={f(ex)} cy={f(ey)} r={f(S * 0.07)} fill="#E8B820" />
      </g>,
    )
  }
  return (
    <g transform={xf(x, y, rotate)}>
      <defs>
        <PetalGradient id={`${id}p`} base={c[0]} mid={c[1]} tip={c[2]} />
      </defs>
      {ring({
        r,
        count: 5,
        startDeg: 0,
        jitterDeg: 4,
        lenJitter: 0.06,
        n: 14,
        spec: { len: S, width: S * 0.98, round: 0.7, tip: 0.04, ruffle: 0.3, cup: 0.1 },
        fill: `url(#${id}p)`,
        rim,
        rimOpacity: 0.55,
        hatch: { color: rim, count: 4, opacity: 0.3 },
      })}
      <circle r={S * 0.16} fill="#d98a2a" opacity={0.85} />
      {fil}
    </g>
  )
}

/** Small closed blossom bud on its calyx. `size` = bud height. */
export function BlossomBud({
  x,
  y,
  size: S,
  rotate = 0,
  tone = 'coral',
}: FlowerProps & { tone?: BlossomTone }) {
  const c = blossomSets[tone]
  return (
    <g transform={xf(x, y, rotate)}>
      <ellipse
        cx={0}
        cy={-S * 0.55}
        rx={S * 0.36}
        ry={S * 0.55}
        fill={c[1]}
        stroke={c[0]}
        strokeWidth={0.5}
        strokeOpacity={0.7}
      />
      <path
        d={`M0 ${f(-S * 0.2)}Q${f(S * 0.18)} ${f(-S * 0.7)} 0 ${f(-S * 1.05)}`}
        fill="none"
        stroke={c[2]}
        strokeWidth={0.8}
        strokeOpacity={0.7}
      />
      <path
        d={`M${f(-S * 0.28)} 0 0 ${f(-S * 0.18)} ${f(S * 0.28)} 0Z`}
        fill={pal.leafMid}
        stroke={pal.leafDark}
        strokeWidth={0.4}
        strokeOpacity={0.6}
      />
    </g>
  )
}

/**
 * Hanging laburnum (amaltas) raceme: a drooping stalk strung with pale yellow pea-flowers (a pair at every
 * level) that shrink towards the tip, over a soft translucent wash, finishing in green buds.
 * `scale` enlarges the flowers (use ~2.2–2.8 for the big vines). Local space: attach (0,0), hangs down `length`.
 */
export function Raceme({
  x,
  y,
  length,
  rotate = 0,
  seed = 1,
  sway = 6,
  scale = 1,
}: {
  x: number
  y: number
  length: number
  rotate?: number
  seed?: number | string
  sway?: number
  scale?: number
}) {
  const r = rng(seed)
  const L = length
  const dx = r.range(-sway, sway)
  const P = (t: number): [number, number] => [2 * (1 - t) * t * dx * 1.2 + t * t * dx * 0.2, t * L]
  const parts: ReactElement[] = []
  const n = Math.max(7, Math.round(L / (4.6 * scale)))
  const pale = ['#E8DC5E', '#DCCF4A', '#EDE580', '#D9C84A', '#C9B52E']
  for (let i = 0; i < n; i++) {
    const t = 0.05 + (i / n) * 0.9
    const [px, py] = P(t)
    const sc = (1.2 - 0.66 * t) * scale * r.range(0.88, 1.14)
    for (const side of [-1, 1]) {
      const fx = px + side * 3.1 * sc * r.range(0.7, 1.15)
      const fy = py + r.range(0, 2.4) * scale
      const col = r.pick(pale)
      parts.push(
        <g key={`${i}${side}`}>
          <path d={`M${f(px)} ${f(py)}L${f(fx)} ${f(fy)}`} stroke="#8a9a3a" strokeWidth={0.5} />
          <g
            transform={`translate(${f(fx)} ${f(fy)}) rotate(${f(side * 26 + r.gauss() * 7)}) scale(${f(sc)})`}
          >
            <ellipse
              cx={0}
              cy={2.2}
              rx={2.8}
              ry={3.7}
              fill={col}
              stroke="#b0a428"
              strokeWidth={0.3}
              strokeOpacity={0.55}
            />
            <ellipse cx={side * -0.9} cy={3.4} rx={1.6} ry={2.2} fill={mix(col, '#E3B31E', 0.4)} />
            <path
              d="M-1.4 .5Q0 3 1.4 .5"
              fill="none"
              stroke="#a89420"
              strokeWidth={0.35}
              strokeOpacity={0.55}
            />
          </g>
        </g>,
      )
    }
  }
  for (let i = 0; i < 4; i++) {
    const [px, py] = P(0.97 + i * 0.008)
    parts.push(
      <circle
        key={`b${i}`}
        cx={f(px + (i % 2 ? 1 : -1) * 0.8 * scale)}
        cy={f(py + i * 1.8 * scale)}
        r={f((1.2 - i * 0.2) * scale)}
        fill="#b9c24a"
      />,
    )
  }
  const washSpec = { len: L * 0.96, width: 11 * scale, round: 0.25, tip: 0.85 }
  return (
    <g transform={xf(x, y, rotate)}>
      <g transform={`translate(${f(dx * 0.1)} 0) rotate(180)`}>
        <path d={petalPath(washSpec, r, 12)} fill="#E2D858" opacity={0.14} />
      </g>
      <path
        d={`M0 0Q${f(dx * 0.6)} ${f(L * 0.5)} ${f(dx * 0.2)} ${f(L)}`}
        fill="none"
        stroke="#7d8f33"
        strokeWidth={1}
        strokeLinecap="round"
      />
      {parts}
    </g>
  )
}

/**
 * Soft green plume (the "parrot feather" leaf): curved quill with fine barbs that taper to the tip.
 * Local space: base (0,0) → tip (curve, -len).
 */
export function ParrotFeather({
  x,
  y,
  len,
  rotate = 0,
  curve = 0.18,
  seed = 1,
}: {
  x: number
  y: number
  len: number
  rotate?: number
  curve?: number
  seed?: number | string
}) {
  const r = rng(seed)
  const cx = curve * len
  const Q = (t: number): [number, number] => [2 * (1 - t) * t * cx * 0.9 + t * t * cx, -t * len]
  const tan = (t: number): [number, number] => {
    const dx = 2 * (1 - t) * cx * 0.9 + 2 * t * (cx - cx * 0.9) * 1
    const dy = -len
    const m = Math.hypot(dx, dy)
    return [dx / m, dy / m]
  }
  const barbs: ReactElement[] = []
  const N = 38
  for (let i = 1; i < N; i++) {
    const t = i / N
    const [px, py] = Q(t)
    const [tx, ty] = tan(t)
    const bl =
      len *
      0.2 *
      Math.pow(Math.sin(Math.PI * Math.min(1, t * 0.95 + 0.04)), 0.7) *
      r.range(0.85, 1.1)
    for (const s of [-1, 1]) {
      const ang = s * (1.05 - 0.4 * t) + r.gauss() * 0.06
      const ca = Math.cos(ang)
      const sa = Math.sin(ang)
      const dx = tx * ca - ty * sa
      const dy = tx * sa + ty * ca
      barbs.push(
        <path
          key={`${i}${s}`}
          d={`M${f(px)} ${f(py)}Q${f(px + dx * bl * 0.6 + 0.8 * s)} ${f(py + dy * bl * 0.6 + bl * 0.1)} ${f(px + dx * bl)} ${f(py + dy * bl + bl * 0.28)}`}
          fill="none"
          stroke={i % 3 === 0 ? pal.leafLight : i % 3 === 1 ? '#8fae4c' : pal.leafMid}
          strokeWidth={1.3}
          strokeLinecap="round"
          strokeOpacity={0.75}
        />,
      )
    }
  }
  return (
    <g transform={xf(x, y, rotate)}>
      <path
        d={petalPath({ len, width: len * 0.22, round: 0.45, tip: 0.85, cup: curve * 5 }, r, 14)}
        fill="#7e9a4c"
        opacity={0.45}
      />
      {barbs}
      <path
        d={`M0 0Q${f(cx * 0.9)} ${f(-len * 0.5)} ${f(cx)} ${f(-len)}`}
        fill="none"
        stroke="#5a7a34"
        strokeWidth={1.6}
        strokeLinecap="round"
      />
    </g>
  )
}
