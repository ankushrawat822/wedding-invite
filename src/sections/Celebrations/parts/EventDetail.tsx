import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { CalendarPlus, X } from 'lucide-react'
import { CalendarPopover } from '../../../components/CalendarPopover'
import { Pill } from '../../../components/ui/Pill'
import { useBodyScrollLock } from '../../../hooks/useBodyScrollLock'
import { eventCalendarEvent, eventIcsFilename } from '../../../lib/calendar'
import { ease } from '../../../lib/motion'
import { wedding, type CelebrationEvent } from '../../../content/wedding'
import { EventCard } from './EventCard'
import { ThemePill } from './ThemePill'

interface Props {
  event: CelebrationEvent | null
  onClose: () => void
  /** element to return focus to when the sheet closes */
  returnFocusTo: HTMLElement | null
}

const FOCUSABLE = 'a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])'

/**
 * Event detail sheet (M11): the tapped card zooms (shared layoutId, 420ms ease-in-out) into a centred modal over a
 * dimmed beige backdrop (fade 250ms, 6px blur). Shows the same art + full text, plus "Add to calendar" and the colour
 * theme. Closes with X, backdrop tap, swipe-down or Esc; traps focus; returns focus to the trigger; locks body scroll.
 */
export function EventDetail({ event, onClose, returnFocusTo }: Props) {
  const reduce = useReducedMotion()
  const dialog = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const open = event !== null
  useBodyScrollLock(open)

  useEffect(() => {
    if (!open) return
    closeBtn.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        onClose()
        return
      }
      if (e.key !== 'Tab' || !dialog.current) return
      const items = [...dialog.current.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
        (el) => el.offsetParent !== null,
      )
      if (!items.length) return
      const first = items[0]!
      const last = items[items.length - 1]!
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey, true)
    return () => document.removeEventListener('keydown', onKey, true)
  }, [open, onClose])

  const wasOpen = useRef(false)
  useEffect(() => {
    if (wasOpen.current && !open) returnFocusTo?.focus({ preventScroll: true })
    wasOpen.current = open
  }, [open, returnFocusTo])

  return (
    <AnimatePresence>
      {event && (
        <motion.div
          key="sheet"
          className="fixed inset-0 z-50 grid place-items-center overflow-hidden px-3"
          role="dialog"
          aria-modal="true"
          aria-label={`${event.name} details`}
          ref={dialog}
        >
          <motion.div
            aria-hidden
            className="absolute inset-0"
            style={{
              background: 'rgba(228,214,188,.85)',
              backdropFilter: 'blur(6px)',
              WebkitBackdropFilter: 'blur(6px)',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
          />
          <motion.div
            className="relative z-10 flex w-[min(92vw,404px,calc((100svh-150px)*9/16))] flex-col items-center gap-3"
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.5 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 90 || info.velocity.y > 600) onClose()
            }}
            initial={reduce ? { opacity: 0 } : false}
            animate={{ opacity: 1 }}
            exit={{
              opacity: 0,
              transition: { duration: reduce ? 0.15 : 0.25, delay: reduce ? 0 : 0.1 },
            }}
            transition={{
              duration: 0.42,
              ease: ease.inOut,
              layout: { duration: 0.42, ease: ease.inOut },
            }}
          >
            <EventCard
              event={event}
              className="w-full"
              layoutId={reduce ? undefined : `event-${event.id}`}
            />
            <motion.div
              className="flex flex-wrap items-center justify-center gap-2.5"
              initial={{ opacity: 0, y: reduce ? 0 : 8 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: { delay: reduce ? 0 : 0.28, duration: 0.3 },
              }}
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
            >
              <AddToCalendar event={event} />
              <ThemePill theme={event.theme} />
            </motion.div>
          </motion.div>
          <motion.button
            ref={closeBtn}
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="pressable absolute right-3 top-[max(12px,env(safe-area-inset-top))] z-20 grid size-9 place-items-center rounded-full border border-paper-line bg-paper text-ink shadow-[0_2px_8px_-2px_rgba(60,45,20,.4)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: reduce ? 0 : 0.2 } }}
            exit={{ opacity: 0 }}
          >
            <X size={16} strokeWidth={1.4} />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/** "Add to calendar" pill + the Google / Apple-Outlook popover for one celebration (own state → resets per open). */
function AddToCalendar({ event }: { event: CelebrationEvent }) {
  const [open, setOpen] = useState(false)
  return (
    <CalendarPopover
      open={open}
      onClose={() => setOpen(false)}
      event={eventCalendarEvent(event)}
      filename={eventIcsFilename(event)}
    >
      <Pill
        icon={<CalendarPlus size={13} strokeWidth={1.25} />}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {wedding.celebrations.addToCalendar}
      </Pill>
    </CalendarPopover>
  )
}
