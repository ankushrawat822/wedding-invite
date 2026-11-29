import { SectionCard } from '../../components/ui/SectionCard'
import { Art } from '../../components/ui/Art'
import { wedding } from '../../content/wedding'

/** M0 stub: placeholder background + mantra. Full layered hero arrives in M1. */
export function Hero() {
  const { hero } = wedding
  return (
    <SectionCard name="hero" labelledBy="hero-title" className="min-h-[calc(100svh-28px)]!">
      <Art name="hero.bg" className="absolute inset-0 aspect-auto! h-full w-full" />
      <div className="relative z-10 px-7 pt-14 text-center">
        <h1 id="hero-title" lang="hi" className="font-deva text-[17px] text-ink">
          {hero.mantra}
        </h1>
        <p lang="hi" className="mt-4 font-deva text-[14px] leading-[1.6] text-ink">
          {hero.shloka[0]}
          <br />
          {hero.shloka[1]}
        </p>
      </div>
      <Art
        name="hero.ganesha"
        alt={hero.ganeshaAlt}
        className="absolute left-1/2 top-[26%] w-[58%] -translate-x-1/2"
      />
      <Art name="hero.palaceScene" className="absolute inset-x-0 bottom-0 w-full" />
    </SectionCard>
  )
}
