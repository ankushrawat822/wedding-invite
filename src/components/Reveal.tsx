import type { CSSProperties, ReactNode } from 'react'
import { motion, useReducedMotion, type Variants } from 'motion/react'
import { ease } from '../lib/motion'
import { Art } from './ui/Art'
import type { AnyArtKey } from '../content/assets'

/**
 * Section reveal (docs/04 M4): when the section enters the viewport (amount 0.25, once) its children fade from
 * opacity 0 + translateY 18px → in, 700ms ease-out, 90ms stagger. Decorative art fades + settles from scale 1.04
 * over 1000ms. Reduced motion → plain 150ms opacity fades, no stagger, no movement.
 *
 * `<Reveal>` must be a real box (not display: contents) so IntersectionObserver can see it.
 */
function useReveal() {
  const reduce = useReducedMotion()
  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.09 } },
  }
  const fade: Variants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { duration: 0.15 } },
  }
  const item: Variants = reduce
    ? fade
    : {
        hidden: { opacity: 0, y: 18 },
        show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: ease.out } },
      }
  const deco: Variants = reduce
    ? fade
    : {
        hidden: { opacity: 0, scale: 1.04 },
        show: { opacity: 1, scale: 1, transition: { duration: 1, ease: ease.out } },
      }
  return { container, item, deco }
}

export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const { container } = useReveal()
  return (
    <motion.div
      className={className}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
    >
      {children}
    </motion.div>
  )
}

export function RevealItem({
  children,
  className = '',
  style,
}: {
  children: ReactNode
  className?: string
  style?: CSSProperties
}) {
  const { item } = useReveal()
  return (
    <motion.div className={className} style={style} variants={item}>
      {children}
    </motion.div>
  )
}

/** Decorative art that fades in + settles (scale 1.04 → 1). `className` positions the wrapper; the art fills it. */
export function ArtReveal({
  name,
  className = '',
  pieceProps,
  opacity,
}: {
  name: AnyArtKey
  className?: string
  pieceProps?: Record<string, unknown>
  /** static art opacity (the wrapper itself is animated, so do not use an opacity class on it) */
  opacity?: number
}) {
  const { deco } = useReveal()
  return (
    <motion.div aria-hidden className={`pointer-events-none ${className}`} variants={deco}>
      <Art
        name={name}
        className="w-full"
        pieceProps={pieceProps}
        style={opacity === undefined ? undefined : { opacity }}
      />
    </motion.div>
  )
}
