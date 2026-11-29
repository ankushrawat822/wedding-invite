import type { CSSProperties } from 'react'

/** Props every inline (animated) vector piece accepts. Extra keys come from `<Art pieceProps={…}>`. */
export interface VectorProps {
  className?: string
  style?: CSSProperties
  seed?: number | string
  /** hang length in px for strings/latkans */
  length?: number
}
