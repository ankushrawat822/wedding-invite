import { useRef } from 'react'
import { SectionCard } from '../../components/ui/SectionCard'
import { Art } from '../../components/ui/Art'
import { useInView } from '../../hooks/useInView'
import { wedding } from '../../content/wedding'
import { HangingStrings } from './parts/HangingStrings'
import { HeroText } from './parts/HeroText'

/**
 * S1 · Ganesha invocation. Layers back→front: bg, arch frame, ganesha (floats), palace scene,
 * hanging marigold strings + bells (sway), mantra/shloka text.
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
        className="absolute inset-0 h-full w-full"
        style={{ aspectRatio: 'auto' }}
      />
      <Art
        name="hero.frame"
        className="absolute inset-0 h-full w-full"
        style={{ aspectRatio: 'auto' }}
      />
      <Art name="hero.palaceScene" className="absolute inset-x-0 bottom-0 w-full" />
      <div className="float absolute left-1/2 top-[31%] w-[56%] -translate-x-1/2">
        <Art name="hero.ganesha" alt={wedding.hero.ganeshaAlt} className="w-full" />
      </div>
      <HangingStrings />
      <HeroText />
    </SectionCard>
  )
}
