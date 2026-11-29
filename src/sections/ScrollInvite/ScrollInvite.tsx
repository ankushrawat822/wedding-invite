import { useCallback, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { SectionCard } from '../../components/ui/SectionCard'
import { Art } from '../../components/ui/Art'
import { PetalShower } from '../../components/PetalShower'
import type { Origin } from '../../lib/petals'
import { wedding } from '../../content/wedding'
import { UnrollScroll } from './parts/UnrollScroll'

const STORAGE_KEY = 'invite.scrollOpen'

function wasOpened(): boolean {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

/** S2 · Scroll invitation: tap the closed scroll → unroll + petal shower. Stays open for the session. */
export function ScrollInvite() {
  const reduce = useReducedMotion()
  const [restored] = useState(wasOpened)
  const [open, setOpen] = useState(restored)
  const [petals, setPetals] = useState<Origin | null>(null)
  const topRod = useRef<HTMLDivElement>(null)

  const handleOpen = useCallback(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, '1')
    } catch {
      /* private mode: just stay open for this page view */
    }
    setOpen(true)
    if (!reduce && topRod.current) {
      const r = topRod.current.getBoundingClientRect()
      setPetals({ x: r.left, y: r.top + r.height / 2, w: r.width })
    }
  }, [reduce])

  return (
    <SectionCard name="scroll-invite">
      <Art name="florals.peonyTopLeft" className="absolute -left-2 -top-1 w-[55%]" />
      <Art name="florals.peonyBottomRight" className="absolute -bottom-2 -right-3 w-[70%]" />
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
