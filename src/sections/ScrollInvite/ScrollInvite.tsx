import { SectionCard } from '../../components/ui/SectionCard'
import { Art } from '../../components/ui/Art'
import { Eyebrow } from '../../components/ui/Eyebrow'
import { SectionTitle } from '../../components/ui/SectionTitle'
import { wedding } from '../../content/wedding'

/** M0 stub. The scroll, monogram, rods, petals and calendar arrive in M1. */
export function ScrollInvite() {
  const { scroll, couple } = wedding
  return (
    <SectionCard name="scroll-invite" labelledBy="scroll-title">
      <Art name="florals.peonyTopLeft" className="absolute -left-2 -top-1 w-[55%]" />
      <Art name="florals.peonyBottomRight" className="absolute -bottom-2 -right-3 w-[70%]" />
      <div className="relative z-10 flex card-min-h flex-col items-center justify-center px-7 text-center">
        <Eyebrow>{scroll.eyebrow}</Eyebrow>
        <SectionTitle id="scroll-title">
          {couple.groom.first} {scroll.connector.toLowerCase()} {couple.bride.first}
        </SectionTitle>
      </div>
    </SectionCard>
  )
}
