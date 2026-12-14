import { motion, useReducedMotion } from 'motion/react'
import { Art } from '../../../components/ui/Art'
import type { AnyArtKey } from '../../../content/assets'
import { ease } from '../../../lib/motion'

interface Props {
  name: AnyArtKey
  /** positions the wrapper; the art fills its width */
  className: string
  /** which corner the cluster drifts in from */
  from: 'top-left' | 'bottom-right'
  delay?: number
}

/**
 * Owner addition: the corner peony clusters drift in from their own corner when the section scrolls into view
 * (once): opacity 0 → 1, offset 28% → 0, scale .86 → 1, rotate ∓10° → 0, 1.3s ease-out.
 * Reduced motion → plain 150ms fade, no movement.
 */
export function FlowerIn({ name, className, from, delay = 0 }: Props) {
  const reduce = useReducedMotion()
  const dir = from === 'top-left' ? -1 : 1
  const hidden = reduce
    ? { opacity: 0 }
    : { opacity: 0, x: `${dir * 28}%`, y: `${dir * 22}%`, scale: 0.86, rotate: dir * 10 }
  return (
    <motion.div
      aria-hidden
      className={`pointer-events-none ${className}`}
      style={{ transformOrigin: from === 'top-left' ? '0% 0%' : '100% 100%' }}
      initial={hidden}
      whileInView={{ opacity: 1, x: '0%', y: '0%', scale: 1, rotate: 0 }}
      // start once the cluster is a quarter of the way up the screen, so the guest sees it arrive
      viewport={{ once: true, amount: 0.15, margin: '0px 0px -25% 0px' }}
      transition={reduce ? { duration: 0.15 } : { duration: 1.3, ease: ease.out, delay }}
    >
      <Art name={name} className="w-full" />
    </motion.div>
  )
}
