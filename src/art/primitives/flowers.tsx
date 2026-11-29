import type { ReactElement } from 'react'
import { PetalGradient, useUid } from './defs'
import { Hatch } from './embroidery'
import { f, lerp, polar, smoothClosed, xf } from './geometry'
import { mix, pal } from './palette'
import { halfWidth, leafSpec, petalPath, type PetalSpec } from './petal'
import { rng, type Rng } from './rng'

export interface FlowerProps {
  x: number
  y: number
  /** overall radius (peony/rose/marigold) or petal length (lotus/bud) in design units */
  size: number
  rotate?: number
  seed?: number | string
}

type Trio = [string, string, string]

/* ------------------------------------------------------------------ petal rings */

export interface RingOpts {
  r: Rng
  count: number
  startDeg: number
  /** explicit petal angles (deg from "up"); overrides count/startDeg spacing */
  angles?: number[]
  jitterDeg?: number
  spec: PetalSpec
  fill: string
  rim: string
  rimOpacity?: number
  /** rim stroke width (default 0.7; the side-view peony uses ~1.5 for the heavy stitched outline) */
  rimWidth?: number
  hatch?: { color: string; count: number; opacity?: number }
  lenJitter?: number
  /** outline sample count (use ~22 for scalloped petals) */
  n?: number
  /** embroidered dotted stitching along the petal rim */
  dotted?: boolean
  /** lighter highlight strokes through the middle of each petal (gives a satin sheen) */
  light?: string
}

/** A ring of petals radiating from the flower centre (each petal drawn in its own rotated space). */
export function ring(o: RingOpts): ReactElement[] {
  const out: ReactElement[] = []
  const total = o.angles ? o.angles.length : o.count
  for (let i = 0; i < total; i++) {
    const base = o.angles ? o.angles[i]! : o.startDeg + (i * 360) / o.count
    const ang = base + o.r.gauss() * (o.jitterDeg ?? 4)
    const k = 1 + o.r.gauss() * (o.lenJitter ?? 0.04)
    const spec: PetalSpec = {
      ...o.spec,
      len: o.spec.len * k,
      width: o.spec.width * (1 + o.r.gauss() * 0.05),
      asym: (o.spec.asym ?? 0) + o.r.gauss() * 0.05,
    }
    const d = petalPath(spec, o.r, o.n ?? 12)
    out.push(
      <g key={i} transform={xf(0, 0, ang)}>
        <path
          d={d}
          fill={o.fill}
          stroke={o.rim}
          strokeWidth={o.rimWidth ?? 0.7}
          strokeOpacity={o.rimOpacity ?? 0.5}
          strokeLinejoin="round"
        />
        {o.dotted && (
          <path
            d={d}
            fill="none"
            stroke={o.rim}
            strokeWidth={1.1}
            strokeOpacity={0.75}
            strokeDasharray="0.01 2.5"
            strokeLinecap="round"
            transform="scale(0.93)"
          />
        )}
        {o.light && (
          <Hatch
            spec={spec}
            count={4}
            color={o.light}
            opacity={0.2}
            width={0.7}
            from={0.22}
            to={0.78}
          />
        )}
        {o.hatch && (
          <Hatch
            spec={spec}
            count={o.hatch.count}
            color={o.hatch.color}
            opacity={o.hatch.opacity ?? 0.36}
          />
        )}
      </g>,
    )
  }
  return out
}

/* ------------------------------------------------------------------ leaf */

export function Leaf({
  x,
  y,
  len,
  width,
  rotate = 0,
  seed = 1,
  fill = pal.leafMid,
  shade = pal.leafDark,
  vein = pal.leafPale,
}: {
  x: number
  y: number
  len: number
  width: number
  rotate?: number
  seed?: number | string
  fill?: string
  shade?: string
  vein?: string
}) {
  const r = rng(seed)
  const spec: PetalSpec = {
    ...leafSpec(len, width),
    asym: r.range(-0.1, 0.1),
    cup: r.range(-0.4, 0.4),
  }
  const half: [number, number][] = [[0, 0]]
  for (let i = 1; i < 10; i++) {
    const t = i / 10
    half.push([-halfWidth(spec, t) * 0.98, -t * len])
  }
  half.push([0, -len])
  const veins: ReactElement[] = []
  for (let i = 1; i <= 5; i++) {
    const t = i / 7
    const hw = halfWidth(spec, t + 0.12)
    for (const s of [-1, 1]) {
      veins.push(
        <path
          key={`${i}${s}`}
          d={`M0 ${f(-t * len)}L${f(s * hw * 0.78)} ${f(-(t + 0.12) * len)}`}
        />,
      )
    }
  }
  return (
    <g transform={xf(x, y, rotate)}>
      <path
        d={petalPath(spec, r, 14)}
        fill={fill}
        stroke={shade}
        strokeWidth={0.6}
        strokeOpacity={0.5}
      />
      <path d={smoothClosed(half, 0.7)} fill={shade} opacity={0.26} />
      <g fill="none" stroke={vein} strokeWidth={0.45} strokeOpacity={0.45} strokeLinecap="round">
        <path d={`M0 0L0 ${f(-len * 0.94)}`} strokeWidth={0.7} strokeOpacity={0.6} />
        {veins}
      </g>
    </g>
  )
}

/* ------------------------------------------------------------------ peony */

export type PeonyTone = 'pink' | 'crimson' | 'blush' | 'yellow'

const peonyTones: Record<PeonyTone, [Trio, Trio, Trio, Trio]> = {
  pink: [
    ['#7E2248', '#C45A82', '#E3A5BC'],
    ['#8E2450', '#D98BA8', '#F3CFDA'],
    [pal.pinkDeep, '#EDB8C8', '#FBE6EA'],
    [pal.pinkMid, '#F8D4DA', '#FFF4F2'],
  ],
  yellow: [
    ['#B8860B', '#E8B820', '#F6DE6A'],
    ['#C99A10', '#F0C830', '#FAE88A'],
    ['#D9AE20', '#F6D850', '#FDF2B0'],
    ['#E8C23A', '#FAE680', '#FFFBE0'],
  ],
  crimson: [
    ['#6E1B38', pal.crimson, pal.pinkMid],
    ['#8E2450', pal.pinkMid, pal.pinkLight],
    [pal.pinkDeep, pal.pinkLight, pal.blush],
    [pal.pinkMid, pal.blush, '#FFF1F1'],
  ],
  blush: [
    [pal.pinkMid, pal.pinkLight, pal.blush],
    [pal.pinkLight, pal.blush, '#FFF3F1'],
    ['#F4BFC8', '#FDE6E6', '#FFFBF6'],
    ['#F8D4DA', '#FFF1EE', '#FFFFFF'],
  ],
}

/** Embroidered-texture peony: 4 overlapping petal rings, hatch stitching, gold stamen centre. */
export function Peony({
  x,
  y,
  size: S,
  rotate = 0,
  seed = 1,
  tone = 'pink',
}: FlowerProps & { tone?: PeonyTone }) {
  const id = useUid('pn')
  const r = rng(seed)
  const t = peonyTones[tone]
  // hand-made asymmetry: squashed head, off-centre cup
  const squash = r.range(0.82, 0.94)
  const ox = r.range(-0.09, 0.09) * S
  const oy = r.range(-0.12, 0.02) * S
  const sp = (len: number, width: number, ruffle: number, cup: number): PetalSpec => ({
    len,
    width,
    round: 0.8,
    tip: 0.1,
    ruffle,
    scallop: 1.3,
    cup,
  })
  const stamens: ReactElement[] = []
  for (let i = 0; i < 18; i++) {
    const [px, py] = polar(0, 0, S * r.range(0.03, 0.16), r.range(0, Math.PI * 2))
    stamens.push(
      <circle
        key={i}
        cx={f(px)}
        cy={f(py)}
        r={f(S * r.range(0.018, 0.036))}
        fill={r.pick([pal.gold, pal.brassLight, pal.marigoldAmber, pal.marigoldOrange])}
      />,
    )
  }
  return (
    <g transform={`${xf(x, y, rotate)} scale(1 ${f(squash)})`}>
      <defs>
        {t.map((c, i) => (
          <PetalGradient key={i} id={`${id}${i}`} base={c[0]} mid={c[1]} tip={c[2]} />
        ))}
      </defs>
      <ellipse cx={0} cy={S * 0.1} rx={S * 1.04} ry={S * 0.98} fill="#5a1630" opacity={0.1} />
      {ring({
        r,
        count: 7,
        startDeg: 0,
        jitterDeg: 9,
        lenJitter: 0.1,
        n: 22,
        dotted: true,
        spec: sp(S, S * 1.02, 1.1, 0.3),
        fill: `url(#${id}0)`,
        rim: '#7a1d3a',
        hatch: { color: '#7a1d3a', count: 8 },
      })}
      {ring({
        r,
        count: 6,
        startDeg: 22,
        jitterDeg: 9,
        lenJitter: 0.1,
        n: 22,
        dotted: true,
        spec: sp(S * 0.8, S * 0.88, 1, 0.4),
        fill: `url(#${id}1)`,
        rim: '#8E2450',
        hatch: { color: '#8E2450', count: 7 },
      })}
      <g transform={`translate(${f(ox)} ${f(oy)})`}>
        {ring({
          r,
          count: 5,
          startDeg: 8,
          jitterDeg: 8,
          lenJitter: 0.08,
          n: 18,
          spec: sp(S * 0.58, S * 0.66, 0.7, 0.6),
          fill: `url(#${id}2)`,
          rim: pal.pinkDeep,
          hatch: { color: pal.pinkDeep, count: 5 },
        })}
        {ring({
          r,
          count: 4,
          startDeg: 40,
          jitterDeg: 8,
          spec: sp(S * 0.36, S * 0.42, 0.4, 0.8),
          fill: `url(#${id}3)`,
          rim: pal.pinkMid,
          hatch: { color: pal.pinkMid, count: 3 },
        })}
        <circle r={S * 0.16} fill={pal.gold} opacity={0.92} />
        <circle r={S * 0.1} fill={pal.marigoldAmber} />
        {stamens}
      </g>
    </g>
  )
}

/* ------------------------------------------------------------------ rose */

/** Layered rose: rounded overlapping petals around a spiral bud. */
export function Rose({
  x,
  y,
  size: S,
  rotate = 0,
  seed = 1,
  tone = 'pink',
}: FlowerProps & { tone?: PeonyTone }) {
  const id = useUid('rs')
  const r = rng(seed)
  const t = peonyTones[tone]
  const spiral: [number, number][] = []
  for (let i = 0; i <= 18; i++) {
    const a = i * 0.62
    const rr = S * (0.04 + 0.012 * i)
    spiral.push([Math.cos(a) * rr, Math.sin(a) * rr])
  }
  const d = spiral.map((p, i) => `${i ? 'L' : 'M'}${f(p[0])} ${f(p[1])}`).join('')
  return (
    <g transform={xf(x, y, rotate)}>
      <defs>
        {[t[1], t[2], t[3]].map((c, i) => (
          <PetalGradient key={i} id={`${id}${i}`} base={c[0]} mid={c[1]} tip={c[2]} />
        ))}
      </defs>
      {ring({
        r,
        count: 5,
        startDeg: 0,
        spec: { len: S * 0.95, width: S * 1.15, round: 0.7, tip: 0.05, cup: 0.2 },
        fill: `url(#${id}0)`,
        rim: pal.pinkDeep,
        hatch: { color: pal.pinkDeep, count: 6, opacity: 0.28 },
      })}
      {ring({
        r,
        count: 5,
        startDeg: 36,
        spec: { len: S * 0.72, width: S * 0.9, round: 0.65, tip: 0.05, cup: 0.4 },
        fill: `url(#${id}1)`,
        rim: pal.pinkMid,
        hatch: { color: pal.pinkDeep, count: 5, opacity: 0.25 },
      })}
      {ring({
        r,
        count: 4,
        startDeg: 18,
        spec: { len: S * 0.5, width: S * 0.62, round: 0.6, tip: 0.05, cup: 0.7 },
        fill: `url(#${id}2)`,
        rim: pal.pinkMid,
      })}
      <path
        d={d}
        fill="none"
        stroke={pal.pinkDeep}
        strokeWidth={0.6}
        strokeOpacity={0.55}
        strokeLinecap="round"
      />
      <circle r={S * 0.05} fill={pal.pinkDeep} opacity={0.5} />
    </g>
  )
}

/* ------------------------------------------------------------------ lotus */

const lotusSets: Record<'back' | 'mid' | 'front', Trio> = {
  back: [pal.lotusDeep, '#C95FA3', '#E59AC9'],
  mid: ['#B8508F', '#E07DB8', '#F2B3D7'],
  front: ['#D071AD', '#EE9FCC', '#FAD0E6'],
}

/**
 * Side-view lotus. `size` = petal length. Layers (back→front): drooping outer petals, back fan, mid fan,
 * seed pod + stamens, front petals. Pointed ovate petals with embroidered vein hatching.
 */
export function Lotus({ x, y, size: L, rotate = 0, seed = 1 }: FlowerProps) {
  const id = useUid('lt')
  const r = rng(seed)
  const spec = (len: number, width: number): PetalSpec => ({
    len,
    width,
    round: 0.35,
    tip: 0.8,
    ruffle: 0.25,
    cup: 0.15,
  })
  const petal = (
    key: string,
    ang: number,
    len: number,
    width: number,
    set: keyof typeof lotusSets,
    hatch = 7,
  ) => {
    const s = spec(len * (1 + r.gauss() * 0.03), width)
    return (
      <g key={key} transform={xf(0, 0, ang + r.gauss() * 2)}>
        <path
          d={petalPath(s, r, 14)}
          fill={`url(#${id}${set})`}
          stroke={pal.lotusRim}
          strokeWidth={0.7}
          strokeOpacity={0.5}
          strokeLinejoin="round"
        />
        <Hatch spec={s} count={hatch} color={pal.lotusRim} opacity={0.3} width={0.45} />
        <path
          d={petalPath({ ...s, len: s.len * 0.72, width: s.width * 0.5 }, r, 10)}
          fill="#fff"
          opacity={0.1}
          transform={`translate(0 ${f(-s.len * 0.14)})`}
        />
      </g>
    )
  }
  const stamens: ReactElement[] = []
  for (let i = 0; i < 14; i++) {
    const a = lerp(-1.1, 1.1, i / 13)
    stamens.push(
      <path
        key={i}
        d={`M${f(Math.sin(a) * L * 0.1)} ${f(-L * 0.12)}l${f(Math.sin(a) * L * 0.06)} ${f(-L * 0.1)}`}
        stroke={pal.marigoldAmber}
        strokeWidth={0.8}
        strokeLinecap="round"
        fill="none"
      />,
    )
  }
  return (
    <g transform={xf(x, y, rotate)}>
      <defs>
        {(Object.keys(lotusSets) as (keyof typeof lotusSets)[]).map((k) => (
          <PetalGradient
            key={k}
            id={`${id}${k}`}
            base={lotusSets[k][0]}
            mid={lotusSets[k][1]}
            tip={lotusSets[k][2]}
          />
        ))}
      </defs>
      <ellipse
        cx={0}
        cy={L * 0.02}
        rx={L * 0.22}
        ry={L * 0.07}
        fill={pal.leafDark}
        opacity={0.85}
      />
      {[-97, 97].map((a) => petal(`d${a}`, a, L * 0.6, L * 0.3, 'back', 4))}
      {[-82, -62, -42, -22, 0, 22, 42, 62, 82].map((a) =>
        petal(`b${a}`, a, L * (0.97 - Math.abs(a) / 420), L * 0.34, 'back', 6),
      )}
      {[-72, -52, -32, -12, 12, 32, 52, 72].map((a) =>
        petal(`m${a}`, a, L * 0.86, L * 0.34, 'mid', 6),
      )}
      <ellipse cx={0} cy={-L * 0.08} rx={L * 0.2} ry={L * 0.06} fill={pal.gold} />
      <ellipse cx={0} cy={-L * 0.11} rx={L * 0.13} ry={L * 0.035} fill={pal.marigoldAmber} />
      {stamens}
      {[-58, -36, -14, 14, 36, 58].map((a) => petal(`s${a}`, a, L * 0.72, L * 0.34, 'front', 5))}
      {[-15, 0, 15].map((a) => petal(`f${a}`, a, L * 0.56, L * 0.3, 'front', 5))}
    </g>
  )
}

/** Closed lotus bud with green sepals. `size` = bud height. */
export function Bud({ x, y, size: L, rotate = 0, seed = 1 }: FlowerProps) {
  const id = useUid('bd')
  const r = rng(seed)
  const s = (w: number): PetalSpec => ({ len: L, width: L * w, round: 0.3, tip: 0.85, cup: 0.1 })
  return (
    <g transform={xf(x, y, rotate)}>
      <defs>
        <PetalGradient id={`${id}a`} base="#B8508F" mid={pal.lotusMid} tip="#F4C2DE" />
        <PetalGradient id={`${id}b`} base="#C96FA8" mid="#EBA9D1" tip={pal.lotusTip} />
      </defs>
      {[-16, 16].map((a) => (
        <g key={a} transform={xf(0, 0, a)}>
          <path
            d={petalPath({ ...s(0.52), len: L * 0.92 }, r)}
            fill={`url(#${id}a)`}
            stroke={pal.lotusRim}
            strokeWidth={0.6}
            strokeOpacity={0.5}
          />
        </g>
      ))}
      <path
        d={petalPath(s(0.5), r)}
        fill={`url(#${id}b)`}
        stroke={pal.lotusRim}
        strokeWidth={0.6}
        strokeOpacity={0.5}
      />
      <Hatch spec={s(0.5)} count={5} color={pal.lotusRim} opacity={0.3} />
      {[-34, 34].map((a) => (
        <g key={`s${a}`} transform={xf(0, 0, a)}>
          <path
            d={petalPath({ len: L * 0.38, width: L * 0.2, tip: 0.9 }, r)}
            fill={pal.leafMid}
            stroke={pal.leafDark}
            strokeWidth={0.5}
            strokeOpacity={0.5}
          />
        </g>
      ))}
    </g>
  )
}

/* ------------------------------------------------------------------ marigold */

const marigoldCols = [
  pal.marigoldOrange,
  pal.marigoldAmber,
  pal.marigoldYellow,
  pal.marigoldRed,
  pal.marigoldOrange,
  pal.marigoldCrimson,
]

/** Marigold bloom from ellipse petals (cheap: ~20 elements, fine for inline strings). `size` = radius. */
export function Marigold({
  x,
  y,
  size: S,
  rotate = 0,
  seed = 1,
  lowDetail = false,
  color,
}: FlowerProps & { lowDetail?: boolean; color?: string }) {
  const r = rng(seed)
  const c1 = color ?? r.pick(marigoldCols)
  const c2 = mix(c1, '#FFD98A', 0.4)
  const core = mix(c1, '#7A2C0B', 0.55)
  const outer: ReactElement[] = []
  const inner: ReactElement[] = []
  const n1 = lowDetail ? 8 : 10
  const n2 = lowDetail ? 5 : 7
  for (let i = 0; i < n1; i++) {
    outer.push(
      <ellipse
        key={i}
        cx={0}
        cy={f(-S * 0.55)}
        rx={f(S * 0.3)}
        ry={f(S * 0.46)}
        transform={`rotate(${f((i * 360) / n1 + r.gauss() * 4)})`}
      />,
    )
  }
  for (let i = 0; i < n2; i++) {
    inner.push(
      <ellipse
        key={i}
        cx={0}
        cy={f(-S * 0.33)}
        rx={f(S * 0.24)}
        ry={f(S * 0.32)}
        transform={`rotate(${f((i * 360) / n2 + 20 + r.gauss() * 5)})`}
      />,
    )
  }
  return (
    <g transform={xf(x, y, rotate)}>
      <g fill={c1} stroke={mix(c1, '#7A2C0B', 0.5)} strokeWidth={0.3} strokeOpacity={0.5}>
        {outer}
      </g>
      <g fill={c2}>{inner}</g>
      <circle r={f(S * 0.22)} fill={core} />
    </g>
  )
}
