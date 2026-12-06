import type { CSSProperties } from 'react'
import { motion } from 'motion/react'
import { Art } from '../../../components/ui/Art'
import type { ArtKey } from '../../../content/assets'
import type { CelebrationEvent } from '../../../content/wedding'

/** Where the live text sits on each card (docs/03 S5; the art leaves this zone empty). Percent of card size. */
const zones: Record<
  CelebrationEvent['id'],
  { left: number; width: number; top: number; title: number }
> = {
  mehndi: { left: 5, width: 60, top: 22, title: 11.2 },
  sangeet: { left: 36, width: 60, top: 15, title: 9.4 },
  haldi: { left: 6, width: 68, top: 17, title: 11.6 },
  shubhVivah: { left: 33, width: 65, top: 14, title: 7.4 },
}

const cq = (n: number) => `${n}cqw`

/**
 * One event card: pre-rendered art (no text baked in) + live HTML text from wedding.ts positioned in the art's
 * empty zone. Every size is in container-query units, so the text scales with the card (320px safe).
 */
export function EventCard({
  event,
  className = '',
  layoutId,
}: {
  event: CelebrationEvent
  className?: string
  /** shared-layout id so the card can zoom into the detail sheet (omitted for reduced motion) */
  layoutId?: string
}) {
  const z = zones[event.id]
  const key = `events.${event.id}` as ArtKey
  const style: CSSProperties = {
    left: `${z.left}%`,
    width: `${z.width}%`,
    top: `${z.top}%`,
  }
  return (
    <motion.article
      layoutId={layoutId}
      aria-label={event.name}
      className={`relative overflow-hidden rounded-[6px] bg-paper shadow-[0_10px_24px_-12px_rgba(60,45,20,.45),0_1px_2px_rgba(60,45,20,.1)] ${className}`}
      style={{ containerType: 'inline-size', aspectRatio: '9 / 16' }}
    >
      <Art name={key} className="absolute inset-0 size-full" style={{ aspectRatio: 'auto' }} />
      <div className="absolute text-center text-ink" style={style}>
        <p className="font-display leading-none text-gold" style={{ fontSize: cq(9.2) }}>
          {event.ordinal}
        </p>
        <p
          className="mt-[1.2cqw] font-medium uppercase text-gold"
          style={{ fontSize: cq(3.1), letterSpacing: '0.22em' }}
        >
          {event.micro}
        </p>
        <p
          className="mt-[3.2cqw] font-normal italic leading-[1.35] text-ink-soft"
          style={{ fontSize: cq(4.5) }}
        >
          {event.description.map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
        </p>
        <h3
          className="mt-[2.6cqw] whitespace-nowrap font-display font-normal leading-[1.05]"
          style={{ fontSize: cq(z.title) }}
        >
          {event.name}
        </h3>
        <div className="mt-[3cqw] font-medium leading-[1.45]" style={{ fontSize: cq(4.2) }}>
          {event.details.map((d) => (
            <p key={d.value}>
              {d.label && <span className="text-gold">{d.label} · </span>}
              {d.value}
            </p>
          ))}
        </div>
        <p className="mt-[2.4cqw] font-medium leading-[1.4]" style={{ fontSize: cq(4.2) }}>
          {event.place.map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
        </p>
      </div>
    </motion.article>
  )
}
