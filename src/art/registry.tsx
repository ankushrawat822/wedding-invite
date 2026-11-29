import type { ComponentType } from 'react'
import type { ArtKey } from '../content/assets'
import { BeadLatkan } from './pieces/BeadLatkan'
import { BrassBell } from './pieces/BrassBell'
import { LotusRow } from './pieces/LotusRow'
import { MarigoldString } from './pieces/MarigoldString'
import type { VectorProps } from './pieces/types'

/**
 * Inline (animated) vector pieces — rendered live as React SVG. No filters, small element counts.
 * `<Art name=…>` uses one when no raster `src` exists for the key.
 */
export const vectorPieces: Partial<Record<ArtKey, ComponentType<VectorProps>>> = {
  'hero.bell': BrassBell,
  'hero.marigold': MarigoldString,
  'decor.latkan': BeadLatkan,
}

export interface RasterPiece {
  key: ArtKey
  /** Renders a complete <svg xmlns viewBox width height>; output width comes from assets.ts size[0] (2× design canvas). */
  Component: ComponentType
}

/** Filter-heavy pieces: pre-rendered to public/art/<file>.webp by `npm run art:build`. */
export const rasterPieces: RasterPiece[] = [{ key: 'florals.lotusRow', Component: LotusRow }]
