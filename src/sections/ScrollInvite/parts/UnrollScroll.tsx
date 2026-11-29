import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type Ref,
} from 'react'
import { animate, motion, useMotionValue, useReducedMotion } from 'motion/react'
import { Monogram } from '../../../components/Monogram'
import { ScrollRod, ROD_H } from '../../../components/ScrollRod'
import { dur, ease } from '../../../lib/motion'
import { wedding } from '../../../content/wedding'
import { ScrollContent } from './ScrollContent'

/** Distance between the two rod tops while closed (~120px in the reference). */
const CLOSED_Y = 124
/** The paper is ~19px narrower than the rods on each side (frame 09). */
const PAPER_INSET = 19

interface Props {
  open: boolean
  /** Scroll was already open when the page loaded (sessionStorage): render settled, no animation. */
  restored: boolean
  onRequestOpen: () => void
  topRodRef: Ref<HTMLDivElement>
}

/**
 * The scroll. The paper is laid out at its full open height from the start (so the card never jumps)
 * and is revealed top-down with a clip-path while the bottom rod rolls down in sync (M7).
 * One progress value `p` (0 closed → 1 open) drives both, written straight to the DOM (no re-renders).
 */
export function UnrollScroll({ open, restored, onRequestOpen, topRodRef }: Props) {
  const reduce = useReducedMotion()
  const bottomRod = useRef<HTMLDivElement>(null)
  const paper = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)
  const [openY, setOpenY] = useState(300)
  const p = useMotionValue(restored ? 1 : 0)

  // Open height = measured paper content; the bottom rod's top edge sits there when open.
  useLayoutEffect(() => {
    const el = inner.current
    if (!el) return
    const measure = () => setOpenY(el.offsetHeight)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const apply = useCallback(
    (v: number) => {
      const rod = bottomRod.current
      const sheet = paper.current
      if (!rod || !sheet) return
      const y = CLOSED_Y + v * (openY - CLOSED_Y)
      rod.style.transform = `translate3d(0,${y}px,0)`
      rod.style.setProperty('--roll', String(v))
      sheet.style.clipPath = v >= 1 ? 'none' : `inset(0 0 ${Math.max(0, openY - y)}px 0)`
    },
    [openY],
  )
  useLayoutEffect(() => {
    apply(p.get())
    return p.on('change', apply)
  }, [apply, p])

  useEffect(() => {
    if (!open || restored || p.get() >= 1) return
    if (reduce) {
      p.set(1)
      return
    }
    const controls = animate(p, 1, { duration: dur.unroll, delay: 0.15, ease: ease.inOut })
    return () => controls.stop()
  }, [open, restored, reduce, p])

  const onKey = (e: KeyboardEvent) => {
    if (open) return
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onRequestOpen()
    }
  }

  return (
    <div
      role={open ? undefined : 'button'}
      tabIndex={open ? undefined : 0}
      aria-expanded={open ? undefined : false}
      aria-label={open ? undefined : wedding.scroll.closedHint}
      onClick={open ? undefined : onRequestOpen}
      onKeyDown={onKey}
      className={`relative mx-auto w-[73%] select-none ${open ? '' : 'pressable cursor-pointer'}`}
      style={{
        height: openY + ROD_H,
        touchAction: 'manipulation',
        WebkitTapHighlightColor: 'transparent',
      }}
    >
      <div
        ref={paper}
        className="absolute border border-paper-line bg-paper-2 shadow-[inset_10px_0_10px_-10px_rgba(110,90,40,.16),inset_-10px_0_10px_-10px_rgba(110,90,40,.16)]"
        style={{ left: PAPER_INSET, right: PAPER_INSET, top: ROD_H / 2, height: openY }}
      >
        <div ref={inner} className="flex flex-col items-center px-3 pb-6 pt-4">
          <Monogram />
          <ScrollContent open={open} restored={restored} />
        </div>
      </div>

      <ScrollRod rodRef={topRodRef} className="z-10" />
      <ScrollRod rodRef={bottomRod} className="z-10" />

      <motion.div
        aria-hidden={open}
        initial={false}
        animate={{ opacity: open ? 0 : 1 }}
        transition={{ duration: dur.fast }}
        className="pointer-events-none absolute inset-x-0 flex flex-col items-center gap-2.5"
        style={{ top: CLOSED_Y + ROD_H + 14 }}
      >
        <span className="dot-pulse block size-1.5 rounded-full bg-gold-bright" />
        <span className="breathe text-[12px] font-normal italic text-ink-muted">
          {wedding.scroll.closedHint}
        </span>
      </motion.div>
    </div>
  )
}
