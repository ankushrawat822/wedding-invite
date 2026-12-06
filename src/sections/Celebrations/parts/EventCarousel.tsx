import { useEffect, useMemo, useRef, useState, type PointerEvent } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { CarouselArrows } from '../../../components/ui/CarouselArrows'
import { Dots } from '../../../components/ui/Dots'
import { ease } from '../../../lib/motion'
import type { CelebrationEvent } from '../../../content/wedding'
import { EventCard } from './EventCard'
import { ThemePill } from './ThemePill'

/** Gutter (as a fraction of the viewport) the first/last card keeps from the edge: ~54px at 390 (frames 14, 18). */
const EDGE = 0.138

interface Props {
  events: CelebrationEvent[]
  /** called when the ACTIVE card is tapped (or activated by keyboard) */
  onOpen: (event: CelebrationEvent, trigger: HTMLElement) => void
  /** event id currently open in the detail sheet (its carousel card hides so the zoom reads as one object) */
  openId?: string | null
}

/**
 * S5 carousel (docs/03, M10): cards ~65% of the viewport, 14px gap, middle cards centred, first/last edge-snapped with a
 * ~54px gutter, neighbours peek. Neighbours keep full size and opacity (frames 15–18 win over the docs). Below it: a cross-fading caption, the colour-theme pill, arrows and dots.
 */
export function EventCarousel({ events, onOpen, openId }: Props) {
  const reduce = useReducedMotion()
  const n = events.length
  const options = useMemo(
    () => ({
      containScroll: false as const,
      align: (view: number, snap: number, i: number) =>
        i === 0 ? view * EDGE : i === n - 1 ? view - snap - view * EDGE : (view - snap) / 2,
    }),
    [n],
  )
  const [viewportRef, api] = useEmblaCarousel(options)
  const [selected, setSelected] = useState(0)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)

  useEffect(() => {
    if (!api) return
    const sync = () => {
      setSelected(api.selectedScrollSnap())
      setCanPrev(api.canScrollPrev())
      setCanNext(api.canScrollNext())
    }
    sync()
    api.on('select', sync).on('reInit', sync)
    return () => {
      api.off('select', sync).off('reInit', sync)
    }
  }, [api])

  // Tap vs drag: a click only counts if the pointer barely moved (Embla 8 has no clickAllowed()).
  const down = useRef<[number, number]>([0, 0])
  const onPointerDown = (e: PointerEvent) => (down.current = [e.clientX, e.clientY])

  const active = events[selected] ?? events[0]!

  return (
    <div>
      <div
        ref={viewportRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Celebrations"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') api?.scrollPrev()
          if (e.key === 'ArrowRight') api?.scrollNext()
        }}
        className="-mx-3 -my-5 touch-pan-y overflow-hidden py-5 outline-offset-[-4px]"
      >
        <div className="flex">
          {events.map((ev, i) => (
            <div
              key={ev.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${n}`}
              className="min-w-0 shrink-0 grow-0 basis-[65%]"
              style={{ marginRight: 14 }}
            >
              <div>
                <button
                  type="button"
                  aria-label={`${ev.name}, ${ev.dateLabel}. ${i === selected ? 'Open details' : 'Go to this celebration'}`}
                  onPointerDown={onPointerDown}
                  onClick={(e) => {
                    const moved =
                      e.detail > 0 &&
                      Math.hypot(e.clientX - down.current[0], e.clientY - down.current[1]) > 8
                    if (moved) return
                    if (i !== selected) api?.scrollTo(i)
                    else onOpen(ev, e.currentTarget)
                  }}
                  className="block w-full cursor-pointer rounded-[6px] text-left"
                  style={{ visibility: openId === ev.id ? 'hidden' : 'visible' }}
                >
                  <EventCard event={ev} layoutId={reduce ? undefined : `event-${ev.id}`} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* caption under the carousel, cross-fades on select (150ms out / 250ms in, 6px rise) */}
      <div className="mt-5 flex min-h-[112px] flex-col items-center" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.id}
            className="flex flex-col items-center"
            initial={{ opacity: 0, y: reduce ? 0 : 6 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.25, ease: ease.out } }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
          >
            <p className="font-display text-[18px] leading-tight text-ink">{active.name}</p>
            <p className="mt-0.5 text-[14px] font-medium text-ink">{active.dateLabel}</p>
            <ThemePill theme={active.theme} className="mt-3" />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-3">
        <CarouselArrows
          onPrev={() => api?.scrollPrev()}
          onNext={() => api?.scrollNext()}
          canPrev={canPrev}
          canNext={canNext}
          label="celebration"
        >
          <Dots
            count={n}
            active={selected}
            onSelect={(i) => api?.scrollTo(i)}
            label="celebration"
          />
        </CarouselArrows>
      </div>
    </div>
  )
}
