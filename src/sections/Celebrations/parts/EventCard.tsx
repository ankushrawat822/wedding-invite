import type { CSSProperties } from 'react'
import { motion } from 'motion/react'
import { Art } from '../../../components/ui/Art'
import type { ArtKey } from '../../../content/assets'
import type { CelebrationEvent } from '../../../content/wedding'
import { CardLayers } from './CardLayers'
import { animatedCards } from './animatedCards'

/** Where the live text sits on each card (docs/03 S5; the art leaves this zone empty). Percent of card size. */
const zones: Record<
  CelebrationEvent['id'],
  { left: number; width: number; top: number; title: number; dark?: boolean | 'gold' }
> = {
  mehndi: { left: 5, width: 60, top: 20, title: 7.6 }, // owner: two-line 'MATA PUJAN / & MEHENDI'
  // owner: night-theme card, white text centred between the corner lanterns and the instruments
  sangeet: { left: 12, width: 76, top: 25, title: 11.4, dark: true },
  haldi: { left: 6, width: 68, top: 17, title: 11.6 },
  // owner: corner layout (banana tree bottom-left), text to its right as in the mock-up
  shubhVivah: { left: 30, width: 66, top: 17, title: 7.4 },
  // owner: reception mock-up — navy card, gold date + title, white text, between lily stem and fireworks
  reception: { left: 31, width: 64, top: 27, title: 5.6, dark: 'gold' },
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
  // white text on the dark (night) card
  const t =
    z.dark === 'gold'
      ? // reception: champagne-gold date + title, white text (as in the owner's mock-up)
        {
          body: 'text-white',
          gold: 'text-[#D9B872]',
          soft: 'text-white/90',
          title: 'text-[#D9B872]',
        }
      : z.dark
        ? { body: 'text-white', gold: 'text-white', soft: 'text-white/85', title: '' }
        : { body: 'text-ink', gold: 'text-gold', soft: 'text-ink-soft', title: '' }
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
      {animatedCards[event.id] ? (
        <CardLayers id={event.id} />
      ) : (
        <Art name={key} className="absolute inset-0 size-full" style={{ aspectRatio: 'auto' }} />
      )}
      <div className={`absolute text-center ${t.body}`} style={style}>
        <p className={`font-display leading-none ${t.gold}`} style={{ fontSize: cq(9.2) }}>
          {event.ordinal}
        </p>
        <p
          className={`mt-[1.2cqw] font-medium uppercase ${t.gold}`}
          style={{ fontSize: cq(3.1), letterSpacing: '0.22em' }}
        >
          {event.micro}
        </p>
        <p
          className={`mt-[3.2cqw] font-normal italic leading-[1.35] ${t.soft}`}
          style={{ fontSize: cq(4.5) }}
        >
          {event.description.map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
        </p>
        <h3
          className={`mt-[2.6cqw] whitespace-pre-line font-display font-normal leading-[1.05] ${t.title}`}
          style={{ fontSize: cq(z.title) }}
        >
          {event.name}
        </h3>
        <div className="mt-[3cqw] font-medium leading-[1.45]" style={{ fontSize: cq(4.2) }}>
          {event.details.map((d) => (
            <p key={d.value}>
              {d.label && <span className={t.gold}>{d.label} · </span>}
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
