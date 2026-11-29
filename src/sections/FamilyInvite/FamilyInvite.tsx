import { SectionCard } from '../../components/ui/SectionCard'
import { Art } from '../../components/ui/Art'
import { ItalicLead } from '../../components/ui/ItalicLead'
import { wedding } from '../../content/wedding'

const name =
  'text-balance font-display text-[clamp(19px,6.4vw,27px)] leading-[1.1] tracking-[0.02em]'

/** M0 stub. Reveal animation arrives in M2. */
export function FamilyInvite() {
  const { family } = wedding
  return (
    <SectionCard name="family-invite">
      <Art name="florals.vineTopLeft" className="absolute -left-1 top-0 w-[40%]" />
      <Art name="florals.peonyRight" className="absolute -right-6 bottom-8 w-[40%]" />
      <div className="relative z-10 flex card-min-h flex-col items-center justify-center px-7 pt-[18%] text-center">
        <ItalicLead className="text-[14px]">
          {family.lead[0]}
          <br />
          {family.lead[1]}
        </ItalicLead>
        <p className={`mt-5 ${name}`}>{family.nameA}</p>
        <p className="my-2 text-[9px] uppercase tracking-[0.3em] text-ink-muted">
          {family.connector}
        </p>
        <p className={name}>{family.nameB}</p>
        <ItalicLead className="mt-4 text-[14px]">
          {family.trailing[0]}
          <br />
          {family.trailing[1]}
        </ItalicLead>
      </div>
    </SectionCard>
  )
}
