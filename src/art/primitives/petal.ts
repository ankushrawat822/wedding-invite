import { f, lerp, smoothClosed, smoothOpen, type Pt } from './geometry'
import type { Rng } from './rng'

/**
 * Petal local space: base at (0,0), tip at (0,-len). All parametric flowers are built from this.
 */
export interface PetalSpec {
  len: number
  width: number
  /** 0..1 — how far toward the tip the widest point sits (0 = middle, 1 = near tip) */
  round?: number
  /** 0..1 — 0 = rounded tip, 1 = pointed tip */
  tip?: number
  /** edge irregularity (0..1), adds hand-cut ruffles near the tip */
  ruffle?: number
  /** left/right asymmetry −0.3..0.3 */
  asym?: number
  /** serrated / scalloped edge near the tip (0..2) */
  scallop?: number
  /** sideways curl of the tip, in len fractions */
  cup?: number
}

/** Half-width of the petal at t∈[0,1] along its length. */
export function halfWidth(s: PetalSpec, t: number): number {
  const k = 1 + (s.round ?? 0.4) * 0.8
  const q = 1.15 - 0.5 * (1 - (s.tip ?? 0.5))
  const x = Math.pow(Math.min(1, Math.max(0, t)), k)
  return (s.width / 2) * Math.pow(Math.max(0, Math.sin(Math.PI * x)), q)
}

export function petalOutline(s: PetalSpec, r: Rng, n = 12): Pt[] {
  const asym = s.asym ?? 0
  const cup = s.cup ?? 0
  const ruffle = s.ruffle ?? 0
  const right: Pt[] = []
  const left: Pt[] = []
  for (let i = 1; i < n; i++) {
    const t = i / n
    const sc = s.scallop
      ? 1 + s.scallop * 0.085 * Math.sin(t * Math.PI * 11) * Math.max(0, t - 0.4) * 1.6
      : 1
    const w = halfWidth(s, t) * sc
    const rf = ruffle * s.width * 0.05 * t * t
    const bend = cup * s.len * 0.12 * t * t
    right.push([w * (1 - asym) + r.gauss() * rf + bend, -t * s.len])
    left.push([-w * (1 + asym) + r.gauss() * rf + bend, -t * s.len])
  }
  return [[0, 0], ...right, [bend(s, 1), -s.len], ...left.reverse()]
}

const bend = (s: PetalSpec, t: number) => (s.cup ?? 0) * s.len * 0.12 * t * t

export function petalPath(s: PetalSpec, r: Rng, n = 12): string {
  return smoothClosed(petalOutline(s, r, n))
}

/** Curved "satin stitch" strokes following the petal contour (embroidered texture / veins). */
export function veinPaths(s: PetalSpec, count: number, from = 0.08, to = 0.9, steps = 5): string[] {
  const out: string[] = []
  for (let i = 0; i < count; i++) {
    const u = count === 1 ? 0 : lerp(-0.82, 0.82, i / (count - 1))
    const pts: Pt[] = []
    for (let j = 0; j <= steps; j++) {
      const t = lerp(from, to * (1 - Math.abs(u) * 0.18), j / steps)
      pts.push([u * halfWidth(s, t) * 0.9 + bend(s, t), -t * s.len])
    }
    out.push(smoothOpen(pts))
  }
  return out
}

/** Leaf outline (pointed ovate) in local space: base (0,0), tip (0,-len). */
export function leafSpec(len: number, width: number): PetalSpec {
  return { len, width, round: 0.1, tip: 0.9, ruffle: 0, asym: 0 }
}

export const fmt = f
