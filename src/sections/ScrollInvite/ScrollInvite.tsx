import { useCallback, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { SectionCard } from '../../components/ui/SectionCard'
import { PetalShower } from '../../components/PetalShower'
import type { Origin } from '../../lib/petals'
import { wedding } from '../../content/wedding'
import { UnrollScroll } from './parts/UnrollScroll'
import { FlowerIn } from './parts/FlowerIn'

/**
 * S2 · Scroll invitation: tap the closed scroll → unroll + petal shower. Owner decision: every page load starts
 * closed ("Tap the scroll to open"); it stays open while the guest is on the page (scrolling away doesn't re-close).
 */
export function ScrollInvite() {
  const reduce = useReducedMotion()
  const restored = false // UnrollScroll/ScrollContent still support a pre-opened state; unused by owner choice
  const [open, setOpen] = useState(false)
  const [petals, setPetals] = useState<Origin | null>(null)
  const topRod = useRef<HTMLDivElement>(null)

  const handleOpen = useCallback(() => {
    setOpen(true)
    if (!reduce && topRod.current) {
      const r = topRod.current.getBoundingClientRect()
      setPetals({ x: r.left, y: r.top + r.height / 2, w: r.width })
    }
  }, [reduce])

  return (
    <SectionCard name="scroll-invite">
      <FlowerIn
        name="florals.peonyTopLeft"
        from="top-left"
        className="absolute -left-2 -top-1 w-[62%]"
      />
      <FlowerIn
        name="florals.peonyBottomRight"
        from="bottom-right"
        delay={0.25}
        className="absolute -bottom-2 -right-3 w-[70%]"
      />
      <div className="relative z-10 pt-[calc(min(100svh-28px,860px)*0.27)]">
        <UnrollScroll
          open={open}
          restored={restored}
          onRequestOpen={handleOpen}
          topRodRef={topRod}
        />
      </div>
      <span role="status" className="sr-only">
        {open && !restored ? wedding.scroll.openedAnnouncement : ''}
      </span>
      {petals && <PetalShower origin={petals} onDone={() => setPetals(null)} />}
    </SectionCard>
  )
}
