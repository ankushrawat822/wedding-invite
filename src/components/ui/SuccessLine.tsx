import { Check } from 'lucide-react'
import type { ReactNode } from 'react'

/** Green tick circle + regular-weight dark green text (frames 26, 28). */
export function SuccessLine({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <p
      role="status"
      className={`flex items-center justify-center gap-2 text-[13px] font-medium text-success-ink ${className}`}
    >
      <span className="grid size-3.5 shrink-0 place-items-center rounded-full bg-success text-white">
        <Check size={9} strokeWidth={3} />
      </span>
      {children}
    </p>
  )
}
