export type Pt = [number, number]

/** Round to 2 decimals (keeps generated SVG small). */
export const f = (n: number): number => Math.round(n * 100) / 100

export const rad = (deg: number): number => (deg * Math.PI) / 180

export const polar = (cx: number, cy: number, r: number, a: number): Pt => [
  cx + r * Math.cos(a),
  cy + r * Math.sin(a),
]

export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t

/** Smooth closed curve through points (Catmull-Rom → cubic Bézier). */
export function smoothClosed(pts: Pt[], k = 1): string {
  const n = pts.length
  if (n < 3) return ''
  let d = `M${f(pts[0]![0])} ${f(pts[0]![1])}`
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n]!
    const p1 = pts[i]!
    const p2 = pts[(i + 1) % n]!
    const p3 = pts[(i + 2) % n]!
    const c1: Pt = [p1[0] + ((p2[0] - p0[0]) / 6) * k, p1[1] + ((p2[1] - p0[1]) / 6) * k]
    const c2: Pt = [p2[0] - ((p3[0] - p1[0]) / 6) * k, p2[1] - ((p3[1] - p1[1]) / 6) * k]
    d += `C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`
  }
  return d + 'Z'
}

/** Smooth open curve through points. */
export function smoothOpen(pts: Pt[], k = 1): string {
  const n = pts.length
  if (n < 2) return ''
  let d = `M${f(pts[0]![0])} ${f(pts[0]![1])}`
  for (let i = 0; i < n - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)]!
    const p1 = pts[i]!
    const p2 = pts[i + 1]!
    const p3 = pts[Math.min(n - 1, i + 2)]!
    const c1: Pt = [p1[0] + ((p2[0] - p0[0]) / 6) * k, p1[1] + ((p2[1] - p0[1]) / 6) * k]
    const c2: Pt = [p2[0] - ((p3[0] - p1[0]) / 6) * k, p2[1] - ((p3[1] - p1[1]) / 6) * k]
    d += `C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`
  }
  return d
}

/** SVG transform string: translate, rotate (deg), uniform scale. */
export const xf = (x: number, y: number, rotDeg = 0, s = 1): string =>
  `translate(${f(x)} ${f(y)}) rotate(${f(rotDeg)}) scale(${f(s)})`
