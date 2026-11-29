import type { ReactElement } from 'react'
import { f, smoothOpen, type Pt } from '../primitives/geometry'
import { bezierPoint } from '../primitives/vine'
import { rng } from '../primitives/rng'

export const ARCH_FRAME = { w: 540, h: 1170 } // × 2 = 1080×2340

const CREAM = '#EFE6BE'
const SHADOW = '#8E8A5C'

type Bez = [Pt, Pt, Pt, Pt]
const left: Bez = [
  [16, 236],
  [16, 110],
  [140, 66],
  [270, 14],
]
const mirrorBez = (b: Bez): Bez => b.map(([x, y]) => [540 - x, y]) as Bez

/** Scalloped (cusped) edge along a Bézier: small arcs bulging inward, like a multifoil Mughal arch. */
function scallops(b: Bez, n: number): string {
  const pts: Pt[] = []
  for (let i = 0; i <= n; i++) pts.push(bezierPoint(b, i / n))
  let d = `M${f(pts[0]![0])} ${f(pts[0]![1])}`
  for (let i = 1; i <= n; i++) {
    const p = pts[i]!
    const q = pts[i - 1]!
    const rr = Math.hypot(p[0] - q[0], p[1] - q[1]) * 0.62
    d += `A${f(rr)} ${f(rr)} 0 0 0 ${f(p[0])} ${f(p[1])}`
  }
  return d
}

/** A curl of filigree: spiral + small leaf buds, drawn as thin cream strokes. */
function curl(cx: number, cy: number, r: number, turns: number, flip = 1): string {
  const pts: Pt[] = []
  const steps = 26
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const a = t * Math.PI * 2 * turns
    const rr = r * (1 - t * 0.85)
    pts.push([cx + flip * Math.cos(a) * rr, cy + Math.sin(a) * rr])
  }
  return smoothOpen(pts)
}

/**
 * Thin cream scalloped Mughal arch inset from the card edge with filigree curls in the spandrels
 * (transparent PNG-style overlay; only the top arch + faded side rules, like the reference).
 */
export function ArchFrame() {
  const { w, h } = ARCH_FRAME
  const r = rng(41)
  const right = mirrorBez(left)
  const paths: ReactElement[] = []
  const stroke = (d: string, key: string, wd = 2.2, op = 0.95) => (
    <g key={key} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path
        d={d}
        stroke={SHADOW}
        strokeWidth={wd * 1.4}
        strokeOpacity={op * 0.5}
        transform="translate(1.2 1.4)"
      />
      <path d={d} stroke={CREAM} strokeWidth={wd * 1.4} strokeOpacity={1} />
    </g>
  )
  const arch = (b: Bez, k: string) => [
    stroke(
      `M${b[0][0]} ${b[0][1]}C${b[1][0]} ${b[1][1]} ${b[2][0]} ${b[2][1]} ${b[3][0]} ${b[3][1]}`,
      `${k}o`,
      3,
    ),
    stroke(scallops(b.map(([x, y]) => [x + (x < 270 ? 12 : -12), y + 14]) as Bez, 14), `${k}s`, 2),
  ]
  paths.push(...arch(left, 'L'), ...arch(right, 'R'))
  // side rules fading downwards
  for (const [x, k] of [
    [16, 'sl'],
    [524, 'sr'],
  ] as const) {
    paths.push(
      <g key={k}>
        <line
          x1={x}
          y1={236}
          x2={x}
          y2={760}
          stroke={CREAM}
          strokeWidth={2.2}
          strokeOpacity={0.9}
          strokeLinecap="round"
        />
        <line
          x1={x + (x < 270 ? 7 : -7)}
          y1={236}
          x2={x + (x < 270 ? 7 : -7)}
          y2={640}
          stroke={CREAM}
          strokeWidth={1.2}
          strokeOpacity={0.7}
        />
      </g>,
    )
  }
  // filigree in the corners + a finial at the apex
  const curls: ReactElement[] = []
  for (const side of [1, -1]) {
    const x0 = side === 1 ? 0 : 540
    ;[
      [54, 120, 26, 1.7],
      [104, 70, 18, 1.4],
      [38, 190, 16, 1.2],
      [150, 38, 12, 1.2],
      [196, 22, 10, 1.1],
      [26, 262, 14, 1.2],
      [84, 150, 11, 1.1],
    ].forEach(([cx, cy, rr, tn], i) => {
      curls.push(
        stroke(
          curl(x0 + side * (cx as number), cy as number, rr as number, tn as number, side),
          `c${side}${i}`,
          1.6,
          0.85,
        ),
      )
      curls.push(
        <ellipse
          key={`b${side}${i}`}
          cx={x0 + side * ((cx as number) - 4 + r.range(-2, 2))}
          cy={(cy as number) + 2}
          rx={3.4}
          ry={5.4}
          fill={CREAM}
          opacity={0.8}
          transform={`rotate(${side * (30 + i * 25)} ${x0 + side * (cx as number)} ${cy})`}
        />,
      )
    })
  }
  paths.push(...curls)
  paths.push(
    <g key="apex" fill={CREAM} opacity={0.95}>
      <circle cx={270} cy={12} r={5} />
      <path d="M270 4C262 14 262 24 270 30C278 24 278 14 270 4Z" opacity={0.9} />
    </g>,
  )
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${w} ${h}`} width={w} height={h}>
      {paths}
    </svg>
  )
}
