import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'

interface Props {
  onPrev: () => void
  onNext: () => void
  canPrev: boolean
  canNext: boolean
  /** Dots (or anything) rendered between the arrows. */
  children?: ReactNode
  label?: string
}

const btn =
  'pressable grid size-[30px] place-items-center rounded-full border border-paper-line bg-field text-ink shadow-[0_2px_6px_-2px_rgba(60,45,20,.3)] disabled:opacity-35 disabled:shadow-none'

export function CarouselArrows({
  onPrev,
  onNext,
  canPrev,
  canNext,
  children,
  label = 'slide',
}: Props) {
  return (
    <div className="flex items-center justify-center gap-3.5">
      <button
        type="button"
        className={btn}
        onClick={onPrev}
        disabled={!canPrev}
        aria-label={`Previous ${label}`}
      >
        <ChevronLeft size={14} strokeWidth={1.25} />
      </button>
      {children}
      <button
        type="button"
        className={btn}
        onClick={onNext}
        disabled={!canNext}
        aria-label={`Next ${label}`}
      >
        <ChevronRight size={14} strokeWidth={1.25} />
      </button>
    </div>
  )
}
