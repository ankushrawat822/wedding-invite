import type { ReactElement } from 'react'
import { f } from './geometry'
import type { Pt } from './geometry'
import { Blossom, BlossomBud, type BlossomTone } from './blossoms'
import { Leaf } from './flowers'
import { rng } from './rng'

type Bez = [Pt, Pt, Pt, Pt]

export function bezierPoint(b: Bez, t: number): Pt {
  const u = 1 - t
  return [
    u * u * u * b[0][0] + 3 * u * u * t * b[1][0] + 3 * u * t * t * b[2][0] + t * t * t * b[3][0],
    u * u * u * b[0][1] + 3 * u * u * t * b[1][1] + 3 * u * t * t * b[2][1] + t * t * t * b[3][1],
  ]
}

/** Direction of travel at t, in SVG "rotate from up" degrees (0 = up, 90 = right, 180 = down). */
export function bezierDirDeg(b: Bez, t: number): number {
  const u = 1 - t
  const dx =
    3 * u * u * (b[1][0] - b[0][0]) +
    6 * u * t * (b[2][0] - b[1][0]) +
    3 * t * t * (b[3][0] - b[2][0])
  const dy =
    3 * u * u * (b[1][1] - b[0][1]) +
    6 * u * t * (b[2][1] - b[1][1]) +
    3 * t * t * (b[3][1] - b[2][1])
  return (Math.atan2(dx, -dy) * 180) / Math.PI
}

const greens = ['#4F6B3E', '#5f7c45', '#6f8a4b', '#86a05a']
const tones: BlossomTone[] = ['pink', 'pink', 'white', 'coral', 'pink']

interface VineBranchProps {
  path: Bez
  seed: number | string
  /** leaf/blossom stations along the branch */
  nodes: number
  leaf: { len: number; width: number }
  blossom?: { size: number; chance?: number }
  stem?: { width: number; color?: string }
  /** fraction of the path used (default 0.04…1) */
  t0?: number
  t1?: number
}

/**
 * A branch with a stem and, at every node, a pair of leaves (alternating lengths) and a tight cluster of
 * blossoms/buds — the dense, hand-painted look of the reference vines. Drawn back→front: stem, leaves, flowers.
 */
export function VineBranch({
  path,
  seed,
  nodes,
  leaf,
  blossom,
  stem = { width: 2.6 },
  t0 = 0.04,
  t1 = 1,
}: VineBranchProps) {
  const r = rng(seed)
  const leaves: ReactElement[] = []
  const flowers: ReactElement[] = []
  for (let i = 0; i < nodes; i++) {
    const t = Math.min(1, t0 + ((t1 - t0) * (i + 0.5 + r.range(-0.3, 0.3))) / nodes)
    const [px, py] = bezierPoint(path, t)
    const dir = bezierDirDeg(path, t)
    for (const side of [-1, 1]) {
      const lenK = r.range(0.62, 1.2)
      leaves.push(
        <Leaf
          key={`l${i}${side}`}
          x={f(px)}
          y={f(py)}
          len={f(leaf.len * lenK)}
          width={f(leaf.width * r.range(0.85, 1.1))}
          rotate={f(dir + side * r.range(40, 86) + r.range(-6, 6))}
          seed={`${String(seed)}-${i}-${side}`}
          fill={r.pick(greens)}
        />,
      )
    }
    if (blossom && r.chance(blossom.chance ?? 0.9)) {
      const count = r.int(2, 3)
      for (let k = 0; k < count; k++) {
        const off = r.range(-1, 1) * blossom.size * 1.4
        const rad = ((dir + 90) * Math.PI) / 180
        const fx = px + Math.sin(rad) * off + r.range(-3, 3)
        const fy = py - Math.cos(rad) * off + r.range(-3, 3)
        const sz = blossom.size * r.range(0.75, 1.2)
        flowers.push(
          r.chance(0.22) ? (
            <BlossomBud
              key={`f${i}${k}`}
              x={f(fx)}
              y={f(fy)}
              size={f(sz * 0.7)}
              rotate={f(r.range(-60, 60))}
              tone={r.chance(0.5) ? 'coral' : 'pink'}
            />
          ) : (
            <Blossom
              key={`f${i}${k}`}
              x={f(fx)}
              y={f(fy)}
              size={f(sz)}
              rotate={f(r.range(0, 72))}
              seed={`${String(seed)}-b${i}${k}`}
              tone={r.pick(tones)}
            />
          ),
        )
      }
    }
  }
  const [a, b, c, d] = path
  return (
    <g>
      <path
        d={`M${a[0]} ${a[1]}C${b[0]} ${b[1]} ${c[0]} ${c[1]} ${d[0]} ${d[1]}`}
        fill="none"
        stroke={stem.color ?? '#566632'}
        strokeWidth={stem.width}
        strokeLinecap="round"
      />
      {leaves}
      {flowers}
    </g>
  )
}
