import { useCallback, useRef, useState } from 'react'
import { useInView } from '../../hooks/useInView'
import { Eyebrow } from '../../components/ui/Eyebrow'
import { SectionTitle } from '../../components/ui/SectionTitle'
import { ItalicLead } from '../../components/ui/ItalicLead'
import { Reveal, RevealItem } from '../../components/Reveal'
import { wedding, type CelebrationEvent } from '../../content/wedding'
import { EventCarousel } from './parts/EventCarousel'
import { EventDetail } from './parts/EventDetail'

/**
 * S5 · The Celebrations. Sits directly on the beige page: header (eyebrow, title, lead), the peeking event carousel,
 * and the detail sheet that a tapped card zooms into.
 */
export function Celebrations() {
  const c = wedding.celebrations
  const [open, setOpen] = useState<CelebrationEvent | null>(null)
  const [trigger, setTrigger] = useState<HTMLElement | null>(null)
  const close = useCallback(() => setOpen(null), [])
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref)

  return (
    <section
      ref={ref}
      data-section="celebrations"
      aria-labelledby="celebrations-title"
      className={`px-0 pb-8 pt-10 ${inView ? '' : 'is-paused'}`}
    >
      <Reveal>
        <RevealItem>
          <Eyebrow>{c.eyebrow}</Eyebrow>
        </RevealItem>
        <RevealItem>
          <SectionTitle id="celebrations-title">{c.title}</SectionTitle>
        </RevealItem>
        <RevealItem>
          <ItalicLead className="mt-2.5 mb-6">{c.lead}</ItalicLead>
        </RevealItem>
        <RevealItem>
          <EventCarousel
            events={c.events}
            openId={open?.id}
            onOpen={(ev, el) => {
              setTrigger(el)
              setOpen(ev)
            }}
          />
        </RevealItem>
      </Reveal>
      <EventDetail event={open} onClose={close} returnFocusTo={trigger} />
    </section>
  )
}
