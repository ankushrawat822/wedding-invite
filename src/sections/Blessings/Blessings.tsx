import { SectionCard } from '../../components/ui/SectionCard'
import { Art } from '../../components/ui/Art'
import { ItalicLead } from '../../components/ui/ItalicLead'
import { wedding } from '../../content/wedding'

/** M0 stub. Latkan sway + reveal arrive in M2. */
export function Blessings() {
  const { blessings } = wedding
  return (
    <SectionCard name="blessings" labelledBy="blessings-lead" className="min-h-[min(70svh,640px)]!">
      <Art name="decor.latkans" className="absolute right-[24%] top-0 h-[45%] w-auto!" />
      <Art name="florals.lotusRow" className="absolute inset-x-0 bottom-0 w-full" />
      <div className="relative z-10 flex min-h-[inherit] flex-col items-center justify-center px-7 pb-24 pt-40 text-center">
        <ItalicLead id="blessings-lead">{blessings.lead}</ItalicLead>
        <p className="mt-4 text-balance font-display text-[clamp(16px,5.2vw,22px)] leading-tight">
          {blessings.line1}
        </p>
        <p className="my-2 text-[9px] uppercase tracking-[0.3em] text-ink-muted">
          {blessings.connector}
        </p>
        <p className="text-balance font-display text-[clamp(16px,5.2vw,22px)] leading-tight">
          {blessings.line2}
        </p>
      </div>
    </SectionCard>
  )
}
