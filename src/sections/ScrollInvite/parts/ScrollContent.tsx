import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ease } from '../../../lib/motion'
import { wedding } from '../../../content/wedding'
import { DatePill } from './DatePill'

/** One line of the open scroll: fades + rises 8px as the paper passes it (stagger 70ms+). */
function Line({
  i,
  open,
  restored,
  className = '',
  children,
}: {
  i: number
  open: boolean
  restored: boolean
  className?: string
  children: ReactNode
}) {
  const reduce = useReducedMotion()
  const shown = { opacity: 1, y: 0 }
  const hidden = { opacity: 0, y: reduce ? 0 : 8 }
  return (
    <motion.div
      className={className}
      initial={restored ? shown : hidden}
      animate={open ? shown : hidden}
      transition={{
        duration: reduce ? 0.2 : 0.5,
        ease: ease.out,
        delay: open && !restored && !reduce ? 0.3 + i * 0.09 : 0,
      }}
    >
      {children}
    </motion.div>
  )
}

const name = 'text-center font-display uppercase leading-[1.08] tracking-[0.02em] text-ink'

/**
 * Name size: the usual clamp, capped so the whole name fits the paper width on one line
 * (≈0.8em per Cinzel Decorative capital; 100cqi = content width, see container-type below).
 */
const nameSize = (n: string) => ({
  fontSize: `min(clamp(24px, 8.4vw, 32px), calc(92cqi / ${(n.length * 0.8).toFixed(2)}))`,
})

/** Everything below the monogram on the open scroll (S2, docs/03). */
export function ScrollContent({ open, restored }: { open: boolean; restored: boolean }) {
  const { scroll, couple } = wedding
  const p = { open, restored }
  return (
    <div inert={!open} className="flex w-full flex-col items-center [container-type:inline-size]">
      <Line i={0} {...p} className="mt-[18px]">
        <p className="text-center text-[10.5px] font-medium uppercase tracking-[0.3em] text-gold">
          {scroll.eyebrow}
        </p>
      </Line>
      <Line i={1} {...p} className="mt-[14px]">
        <p className={name} style={nameSize(couple.bride.first)}>
          {couple.bride.first}
        </p>
      </Line>
      <Line i={2} {...p} className="my-[6px]">
        <p className="text-center text-[9px] font-medium uppercase tracking-[0.3em] text-ink-muted">
          {scroll.connector}
        </p>
      </Line>
      <Line i={3} {...p}>
        <p className={name} style={nameSize(couple.groom.first)}>
          {couple.groom.first}
        </p>
      </Line>
      <Line i={4} {...p} className="mt-[16px] max-w-full">
        <DatePill />
      </Line>
      <Line i={5} {...p} className="mt-[5px]">
        <p className="text-balance text-center text-[11px] font-normal italic leading-tight text-gold">
          {scroll.dateHint}
        </p>
      </Line>
      <Line i={6} {...p} className="mt-[8px] max-w-full">
        <p className="text-balance text-center text-[15px] font-medium leading-tight text-ink">
          {scroll.venueShort}
        </p>
      </Line>
    </div>
  )
}
