import type { CSSProperties } from 'react'
import { SectionCard } from '../../components/ui/SectionCard'
import { Art } from '../../components/ui/Art'
import { ItalicLead } from '../../components/ui/ItalicLead'
import { wedding } from '../../content/wedding'

/** M0 stub. Latkan sway + reveal arrive in M2. */
export function Blessings() {
  const { blessings } = wedding
  return (
    <SectionCard name="blessings" labelledBy="blessings-lead" className="min-h-[min(70svh,640px)]!">
      {/* two hanging latkans: x ≈ 73% / 85% of card width (frame 12); long one ~45% of card height */}
      {[
        { left: '73.5%', length: 330, period: 3.9, delay: -0.8 },
        { left: '85%', length: 205, period: 3.3, delay: -2.1 },
      ].map((l) => (
        <div
          key={l.left}
          aria-hidden
          className="sway absolute top-0"
          style={
            {
              left: l.left,
              '--sway-a': '2deg',
              '--sway-d': `${l.period}s`,
              '--sway-delay': `${l.delay}s`,
            } as CSSProperties
          }
        >
          <Art
            name="decor.latkans"
            pieceProps={{ length: l.length }}
            style={{ width: 16, height: l.length }}
          />
        </div>
      ))}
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
