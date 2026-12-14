import type { ComponentType } from 'react'
import type { ArtKey } from '../content/assets'
import { BeadLatkan } from './pieces/BeadLatkan'
import { BrassBell } from './pieces/BrassBell'
import { BlossomVineYellow } from './pieces/BlossomVineYellow'
import { ArchFrame } from './pieces/ArchFrame'
import { GaneshaLotus } from './pieces/GaneshaLotus'
import { EventHaldi, EventMehndi, EventShubhVivah, EventSangeet } from './pieces/events/EventCards'
import { StillLife } from './pieces/StillLife'
import { HeroBg } from './pieces/HeroBg'
import { PalaceScene } from './pieces/PalaceScene'
import { LaburnumVine } from './pieces/LaburnumVine'
import { LotusRow } from './pieces/LotusRow'
import { PeonyClusterA } from './pieces/PeonyClusterA'
import { PeonyClusterB } from './pieces/PeonyClusterB'
import { PeonyClusterC } from './pieces/PeonyClusterC'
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
export const rasterPieces: RasterPiece[] = [
  { key: 'hero.bg', Component: HeroBg },
  { key: 'events.mehndi', Component: EventMehndi },
  // animated card (EventCard): still background + the drawing as its own layer
  { key: 'events.mehndiBg', Component: () => <EventMehndi layer="bg" /> },
  { key: 'events.mehndiArt', Component: () => <EventMehndi layer="art" /> },
  { key: 'events.sangeet', Component: EventSangeet },
  { key: 'events.haldi', Component: EventHaldi },
  { key: 'events.shubhVivah', Component: EventShubhVivah },
  { key: 'decor.stillLife', Component: StillLife },
  { key: 'hero.frame', Component: ArchFrame },
  { key: 'hero.palaceScene', Component: PalaceScene },
  { key: 'hero.ganesha', Component: GaneshaLotus },
  { key: 'florals.lotusRow', Component: LotusRow },
  { key: 'florals.peonyTopLeft', Component: PeonyClusterA },
  { key: 'florals.peonyBottomRight', Component: PeonyClusterB },
  { key: 'florals.peonyLeft', Component: PeonyClusterC },
  { key: 'florals.vineTopLeft', Component: BlossomVineYellow },
  { key: 'florals.vineRight', Component: LaburnumVine },
]
