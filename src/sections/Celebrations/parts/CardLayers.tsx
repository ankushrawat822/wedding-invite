import type { CSSProperties } from 'react'
import { Art } from '../../../components/ui/Art'
import type { CelebrationEvent } from '../../../content/wedding'
import { animatedCards } from './animatedCards'

/** px at the 1080 design width → container-query width units */
const cqw = (px = 0) => `${((px / 1080) * 100).toFixed(3)}cqw`

/** Still background + moving pieces of an animated event card (data: animatedCards.ts). */
export function CardLayers({ id }: { id: CelebrationEvent['id'] }) {
  const card = animatedCards[id]
  if (!card) return null
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <Art name={card.bg} className="absolute inset-0 size-full" style={{ aspectRatio: 'auto' }} />
      {card.layers.map((l, i) => {
        const style = {
          left: `${l.left}%`,
          top: `${l.top}%`,
          width: `${l.width}%`,
          transformOrigin: l.origin ?? '50% 50%',
          '--m-rot': `${l.rot ?? 0}deg`,
          '--m-x': cqw(l.x),
          '--m-y': cqw(l.y),
          '--m-op': l.op ?? 1,
          '--m-d': `${l.d}s`,
          '--m-delay': `${l.delay ?? 0}s`,
        } as CSSProperties
        if (l.glow)
          return <span key={i} className="card-glow absolute aspect-square" style={style} />
        return (
          <div key={i} className="card-move absolute" style={style}>
            {l.art ? (
              <Art name={l.art} className="w-full" />
            ) : (
              <img src={l.src} alt="" draggable={false} className="block w-full select-none" />
            )}
          </div>
        )
      })}
    </div>
  )
}
