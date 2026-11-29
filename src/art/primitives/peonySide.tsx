import type { ReactElement } from 'react'
import { PetalGradient, useUid } from './defs'
import { f, xf } from './geometry'
import { pal } from './palette'
import { petalPath, type PetalSpec } from './petal'
import { ring, type FlowerProps } from './flowers'
import { rng } from './rng'

export type SideTone = 'mauve' | 'crimson' | 'blush'

type Trio = [string, string, string]

/** back / mid / front / inner petal gradients (base → mid → tip) */
const tones: Record<SideTone, { sets: [Trio, Trio, Trio, Trio]; rim: string; rimFront: string }> = {
  mauve: {
    sets: [
      ['#4a1028', '#8a2a54', '#b8527b'],
      ['#6e1d3e', '#b04a78', '#dc96b2'],
      ['#9a355f', '#d68aa8', '#f6d2dc'],
      ['#8a2a54', '#c4688c', '#eaaec4'],
    ],
    rim: '#4a1028',
    rimFront: '#6e1d3e',
  },
  crimson: {
    sets: [
      ['#3e0c20', '#7a1d3a', '#b03a62'],
      ['#5e1432', '#a52c54', '#d9718f'],
      ['#8e2450', '#cc5479', '#f0b0c2'],
      ['#7a1d3a', '#b8405f', '#e690a8'],
    ],
    rim: '#3e0c20',
    rimFront: '#5e1432',
  },
  blush: {
    sets: [
      ['#9a355f', '#cf7fa0', '#eec0d0'],
      ['#b8527b', '#e3a0b9', '#f8dde4'],
      ['#d98ba8', '#f3c6d3', '#fff1f2'],
      ['#c4688c', '#eaaec4', '#fbe2e8'],
    ],
    rim: '#7a1d3a',
    rimFront: '#8e2450',
  },
}

const frilled = (len: number, width: number, ruffle = 1.25, cup = 0.35): PetalSpec => ({
  len,
  width,
  round: 0.82,
  tip: 0.06,
  ruffle,
  scallop: 1.6,
  cup,
})

/**
 * Side-view (3/4) frilled embroidered peony — the hero bloom of the reference.
 * Local space: stem attaches at (0,0), the flower opens upward. `size` ≈ bloom radius.
 * Layers: green calyx → back fan → mid petals → open cup with ochre stamens → front frilled petals,
 * every petal with a dark rim, dotted stitch line and radiating satin-stitch veins.
 */
export function PeonySide({
  x,
  y,
  size: S,
  rotate = 0,
  seed = 1,
  tone = 'mauve',
  flip = false,
}: FlowerProps & { tone?: SideTone; flip?: boolean }) {
  const id = useUid('ps')
  const r = rng(seed)
  const t = tones[tone]
  const fill = (i: number) => `url(#${id}${i})`

  // stamens: dense ochre cluster filling the open cup + a few filaments
  const stamens: ReactElement[] = []
  const cx = r.range(-0.03, 0.03) * S
  const cy = -0.4 * S
  for (let i = 0; i < 78; i++) {
    const a = r.range(0, Math.PI * 2)
    const rr = Math.sqrt(r.next())
    const px = cx + Math.cos(a) * rr * S * 0.34
    const py = cy + Math.sin(a) * rr * S * 0.1
    stamens.push(
      <circle
        key={i}
        cx={f(px)}
        cy={f(py)}
        r={f(S * r.range(0.016, 0.026))}
        fill={r.pick(['#D9A441', '#D9A441', '#C9A040', '#E0B050'])}
        stroke="#6e4a14"
        strokeWidth={0.3}
        strokeOpacity={0.55}
      />,
    )
  }
  const sepals = [-152, -118, 118, 152].map((a, i) => (
    <g key={a} transform={xf(0, 0, a)}>
      <path
        d={petalPath({ len: S * (0.3 + (i % 2) * 0.06), width: S * 0.16, tip: 0.9, round: 0.3 }, r)}
        fill={pal.leafMid}
        stroke={pal.leafDark}
        strokeWidth={0.5}
        strokeOpacity={0.6}
      />
    </g>
  ))

  return (
    <g transform={`${xf(x, y, rotate)}${flip ? ' scale(-1 1)' : ''}`}>
      <defs>
        {t.sets.map((c, i) => (
          <PetalGradient key={i} id={`${id}${i}`} base={c[0]} mid={c[1]} tip={c[2]} bands />
        ))}
      </defs>
      {sepals}
      {/* back halo: wide splayed fan */}
      {ring({
        r,
        count: 8,
        startDeg: 0,
        angles: [-90, -64, -38, -12, 12, 38, 64, 90],
        jitterDeg: 5,
        lenJitter: 0.1,
        n: 24,
        dotted: true,
        spec: frilled(S * 0.98, S * 0.52, 1.1, 0.3),
        fill: fill(0),
        rim: t.rim,
        rimWidth: 1.5,
        rimOpacity: 0.85,
        hatch: { color: t.rim, count: 7, opacity: 0.4 },
      })}
      {/* mid petals: leave a gap at the top for the cup */}
      {ring({
        r,
        count: 4,
        startDeg: 0,
        angles: [-78, -50, 50, 78],
        jitterDeg: 5,
        lenJitter: 0.08,
        n: 24,
        dotted: true,
        spec: frilled(S * 0.84, S * 0.58, 1.2, 0.4),
        fill: fill(1),
        rim: t.rimFront,
        rimWidth: 1.5,
        rimOpacity: 0.85,
        hatch: { color: t.rimFront, count: 7, opacity: 0.38 },
        light: '#fff0f4',
      })}
      {/* cup back wall: small cupped petals */}
      <g transform={`translate(0 ${f(-S * 0.3)})`}>
        {ring({
          r,
          count: 3,
          startDeg: 0,
          angles: [-30, 0, 30],
          jitterDeg: 4,
          n: 18,
          spec: frilled(S * 0.46, S * 0.4, 0.8, 0.5),
          fill: fill(3),
          rim: t.rimFront,
          rimWidth: 1.5,
          rimOpacity: 0.85,
          hatch: { color: t.rimFront, count: 5, opacity: 0.35 },
        })}
      </g>
      {/* open cup: dark throat + ochre stamens */}
      <ellipse cx={cx} cy={cy} rx={S * 0.4} ry={S * 0.17} fill="#5a1a22" opacity={0.78} />
      {stamens}
      {/* front petals: splayed outward and down, short + wide, overlapping the lower cup rim */}
      <g transform={`translate(0 ${f(-S * 0.04)})`}>
        {ring({
          r,
          count: 4,
          startDeg: 0,
          angles: [-110, -82, 82, 110],
          jitterDeg: 4,
          lenJitter: 0.07,
          n: 24,
          dotted: true,
          spec: (() => frilled(S * 0.6, S * 0.68, 1.3, 0.5))(),
          fill: fill(2),
          rim: t.rimFront,
          rimWidth: 1.5,
          rimOpacity: 0.85,
          hatch: { color: t.rimFront, count: 9, opacity: 0.42 },
          light: '#ffffff',
        })}
        {ring({
          r,
          count: 1,
          startDeg: 0,
          angles: [0],
          jitterDeg: 3,
          n: 20,
          dotted: true,
          spec: frilled(S * 0.27, S * 0.55, 0.9, 0.2),
          fill: fill(2),
          rim: t.rimFront,
          rimWidth: 1.5,
          rimOpacity: 0.85,
          hatch: { color: t.rimFront, count: 6, opacity: 0.4 },
          light: '#ffffff',
        })}
      </g>
    </g>
  )
}

/** Closed peony bud: overlapping round frilled petals forming a ball, green calyx. `size` ≈ bud radius. */
export function PeonyBud({
  x,
  y,
  size: S,
  rotate = 0,
  seed = 1,
  tone = 'mauve',
}: FlowerProps & { tone?: SideTone }) {
  const id = useUid('pb')
  const r = rng(seed)
  const t = tones[tone]
  return (
    <g transform={xf(x, y, rotate)}>
      <defs>
        {t.sets.map((c, i) => (
          <PetalGradient key={i} id={`${id}${i}`} base={c[0]} mid={c[1]} tip={c[2]} bands />
        ))}
      </defs>
      {[-58, 58].map((a) => (
        <g key={a} transform={xf(0, 0, a)}>
          <path
            d={petalPath({ len: S * 0.7, width: S * 0.34, tip: 0.9, round: 0.3 }, r)}
            fill={pal.leafMid}
            stroke={pal.leafDark}
            strokeWidth={0.5}
            strokeOpacity={0.6}
          />
        </g>
      ))}
      {ring({
        r,
        count: 2,
        startDeg: 0,
        angles: [-34, 34],
        jitterDeg: 3,
        n: 20,
        spec: frilled(S * 1.7, S * 1.2, 0.6, 0.5),
        fill: `url(#${id}1)`,
        rim: t.rimFront,
        rimWidth: 1.5,
        rimOpacity: 0.85,
        hatch: { color: t.rimFront, count: 6, opacity: 0.38 },
      })}
      {ring({
        r,
        count: 1,
        startDeg: 0,
        angles: [0],
        jitterDeg: 2,
        n: 20,
        spec: frilled(S * 1.85, S * 1.3, 0.6, 0.25),
        fill: `url(#${id}2)`,
        rim: t.rimFront,
        rimWidth: 1.5,
        rimOpacity: 0.85,
        dotted: true,
        hatch: { color: t.rimFront, count: 7, opacity: 0.4 },
        light: '#fff',
      })}
      {[-48, 48].map((a) => (
        <g key={`c${a}`} transform={xf(0, 0, a * 1.9)}>
          <path
            d={petalPath({ len: S * 0.55, width: S * 0.26, tip: 0.9, round: 0.3 }, r)}
            fill={pal.leafMid}
            stroke={pal.leafDark}
            strokeWidth={0.5}
            strokeOpacity={0.6}
          />
        </g>
      ))}
    </g>
  )
}

export const sideTones = tones
