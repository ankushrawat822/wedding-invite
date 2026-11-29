import { veinPaths, type PetalSpec } from './petal'

interface HatchProps {
  spec: PetalSpec
  /** number of stitch strokes across the petal */
  count?: number
  color: string
  opacity?: number
  width?: number
  from?: number
  to?: number
}

/**
 * "Embroidered" petal texture: fine parallel satin-stitch strokes that follow the petal contour.
 * Render inside the petal's own (rotated) group so the strokes share its local space.
 */
export function Hatch({
  spec,
  count = 9,
  color,
  opacity = 0.38,
  width = 0.4,
  from = 0.08,
  to = 0.9,
}: HatchProps) {
  return (
    <g fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" opacity={opacity}>
      {veinPaths(spec, count, from, to).map((d, i) => (
        <path key={i} d={d} />
      ))}
    </g>
  )
}
