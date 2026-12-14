import type { CSSProperties } from 'react'
import { SectionCard } from '../../components/ui/SectionCard'
import { Art } from '../../components/ui/Art'
import { ArtReveal, Reveal, RevealItem } from '../../components/Reveal'
import { useInView } from '../../hooks/useInView'
import { wedding } from '../../content/wedding'
import { useRef } from 'react'

/**
 * Two hanging latkans: x ≈ 73% / 85% of the card (frame 12). Owner decision: shortened (was 330/205) so the
 * names can sit nearer the vertical centre of the card, above the lotus row.
 */
const latkans = [
  { left: '73.5%', length: 200, period: 3.9, delay: -0.8 },
  { left: '85%', length: 130, period: 3.3, delay: -2.1 },
]

const name =
  'text-balance font-display text-[clamp(16px,5.2vw,22px)] leading-tight tracking-[0.02em]'

/**
 * S3 · Blessings (frame 12). Cream card ~70% of the screen: beaded latkans sway from the top edge right of centre,
 * the blessing names sit beneath them, and a row of lotuses bleeds off the bottom edge.
 */
export function Blessings() {
  const { blessings } = wedding
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref)
  return (
    <SectionCard
      name="blessings"
      labelledBy="blessings-lead"
      className={`min-h-[max(min(70svh,640px),600px)]! ${inView ? '' : 'is-paused'}`}
      sectionRef={ref}
    >
      <Reveal className="relative flex min-h-[inherit] flex-col">
        {latkans.map((l) => (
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
        <ArtReveal name="florals.lotusRow" className="absolute inset-x-0 bottom-0 z-0" />
        <div className="relative z-10 flex flex-col items-center px-7 pt-[232px] text-center">
          <RevealItem>
            <p
              id="blessings-lead"
              className="text-[15px] font-normal italic leading-[1.45] text-ink-soft"
            >
              {blessings.lead}
            </p>
          </RevealItem>
          <RevealItem className="mt-4">
            <p className={name}>{blessings.line1}</p>
          </RevealItem>
          <RevealItem className="my-2">
            <p className="text-[9px] font-medium uppercase tracking-[0.3em] text-ink-muted">
              {blessings.connector}
            </p>
          </RevealItem>
          <RevealItem>
            <p className={name}>{blessings.line2}</p>
          </RevealItem>
        </div>
      </Reveal>
    </SectionCard>
  )
}
