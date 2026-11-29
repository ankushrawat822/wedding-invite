import { useCallback, useState } from 'react'
import { CalendarPlus } from 'lucide-react'
import { CalendarPopover } from '../../../components/CalendarPopover'
import { Pill } from '../../../components/ui/Pill'
import { wedding } from '../../../content/wedding'

/** The date pill; tapping it opens the Google / Apple-Outlook calendar popover above it. */
export function DatePill() {
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  return (
    <CalendarPopover open={open} onClose={close}>
      <Pill
        icon={<CalendarPlus size={13} strokeWidth={1.25} />}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="max-w-full gap-1.5! whitespace-nowrap px-2.5! text-[clamp(11.5px,3.5vw,14px)] tracking-[0.01em]"
      >
        {wedding.scroll.dateLong}
      </Pill>
    </CalendarPopover>
  )
}
