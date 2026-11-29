import { useEffect, useRef, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ease } from '../lib/motion'
import { wedding } from '../content/wedding'
import {
  downloadIcs,
  googleCalendarUrl,
  mainCalendarEvent,
  mainIcsFilename,
  type CalendarEvent,
} from '../lib/calendar'

interface Props {
  open: boolean
  onClose: () => void
  /** Defaults to the main wedding event; the event detail sheet (M3) passes its own. */
  event?: CalendarEvent
  filename?: string
  /** The trigger (date pill). Popover anchors above it, overlapping its top edge (frame 10). */
  children: ReactNode
}

const row =
  'block w-full px-4 py-[7px] text-center text-[14px] font-medium text-ink transition-colors active:bg-paper-2'

/** Two-option "Add to calendar" popover: Google Calendar (new tab) / Apple or Outlook (.ics download). */
export function CalendarPopover({ open, onClose, event, filename, children }: Props) {
  const wrap = useRef<HTMLDivElement>(null)
  const { google, ics } = wedding.scroll.calendarOptions

  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) onClose()
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  const ev = event ?? mainCalendarEvent()
  return (
    <div ref={wrap} className="relative inline-flex">
      {children}
      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            aria-label="Add to calendar"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.18, ease: ease.out }}
            style={{ transformOrigin: 'bottom center' }}
            className="absolute bottom-[calc(100%-10px)] left-1/2 z-30 w-[188px] -translate-x-1/2 overflow-hidden rounded-lg border border-paper-line bg-[#FFFEF8] shadow-[0_10px_24px_-8px_rgba(60,45,20,.38),0_1px_3px_rgba(60,45,20,.12)]"
          >
            <a
              role="menuitem"
              className={`${row} border-b border-paper-line`}
              href={googleCalendarUrl(ev)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
            >
              {google}
            </a>
            <button
              type="button"
              role="menuitem"
              className={row}
              onClick={() => {
                downloadIcs(ev, filename ?? mainIcsFilename())
                onClose()
              }}
            >
              {ics}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
