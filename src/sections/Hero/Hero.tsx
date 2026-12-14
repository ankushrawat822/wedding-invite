import { useRef } from 'react'
import { SectionCard } from '../../components/ui/SectionCard'
import { Art } from '../../components/ui/Art'
import { useInView } from '../../hooks/useInView'
import { wedding } from '../../content/wedding'
import { HangingStrings } from './parts/HangingStrings'
import { HeroText } from './parts/HeroText'

/**
 * S1 · Ganesha invocation. Order top → bottom: mantra + shloka → Ganesha (floats).
 * Owner art (public/art/custom): the bg already contains the gold arch AND the bottom scene (domes, peacocks,
 * trees), so hero.frame / hero.palaceScene are not drawn.
 * Video slot removed by owner; parts/HeroVideo.tsx is kept for the /?art gallery.
 * Layers back→front: bg, hanging marigold strings + bells (sway), content.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref)
  return (
    <SectionCard
      name="hero"
      labelledBy="hero-title"
      className={`min-h-[calc(100svh-28px)]! ${inView ? '' : 'is-paused'}`}
      sectionRef={ref}
    >
      <Art
        name="hero.bg"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ aspectRatio: 'auto' }}
      />
      <HangingStrings />
      <div className="relative z-10 flex min-h-[inherit] flex-col items-center pb-[30svh]">
        <HeroText />
        <div className="flex flex-1 items-center">
          {/* width capped by screen height so short phones keep the bottom scene clear */}
          <div className="float mx-auto w-[min(64%,30svh)]">
            <Art name="hero.ganesha" alt={wedding.hero.ganeshaAlt} className="w-full" />
          </div>
        </div>
      </div>
    </SectionCard>
  )
}
