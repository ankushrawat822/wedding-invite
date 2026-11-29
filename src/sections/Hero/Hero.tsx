import { useRef } from 'react'
import { SectionCard } from '../../components/ui/SectionCard'
import { Art } from '../../components/ui/Art'
import { useInView } from '../../hooks/useInView'
import { wedding } from '../../content/wedding'
import { HangingStrings } from './parts/HangingStrings'
import { HeroText } from './parts/HeroText'
import { HeroVideo } from './parts/HeroVideo'

/**
 * S1 · Ganesha invocation. Order top → bottom: mantra + shloka → Ganesha (floats) → video slot →
 * palace/peacock scene (sits partly behind/below the video). Layers back→front: bg, arch frame,
 * palace scene, hanging marigold strings + bells (sway), content.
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
      <Art name="hero.palaceScene" className="absolute -left-[9%] bottom-0 w-[118%] max-w-none" />
      <HangingStrings />
      <div className="relative z-10 flex min-h-[inherit] flex-col items-center pb-7">
        <HeroText />
        <div className="float mt-1.5 w-[66%]">
          <Art name="hero.ganesha" alt={wedding.hero.ganeshaAlt} className="w-full" />
        </div>
        <HeroVideo className="mt-0.5 w-[70%] min-[360px]:w-[78%]" />
      </div>
    </SectionCard>
  )
}
