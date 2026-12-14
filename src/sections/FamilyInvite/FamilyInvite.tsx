import { SectionCard } from '../../components/ui/SectionCard'
import { ArtReveal, Reveal, RevealItem } from '../../components/Reveal'
import { wedding } from '../../content/wedding'

const name =
  'text-balance font-display text-[clamp(19px,6.4vw,27px)] leading-[1.1] tracking-[0.02em]'
const italic =
  'text-balance text-[clamp(12.5px,3.7vw,14.5px)] font-normal italic leading-[1.45] text-ink-soft'

/**
 * S4 · Family invitation (frame 13). The yellow-blossom vine trails down the top-left, a small peony bud peeks
 * from the bottom-right corner, and the text block sits in the lower half (owner: raised a little from the frame's 48–87%; vine 46% wide, was 56%).
 */
export function FamilyInvite() {
  const { family } = wedding
  return (
    <SectionCard name="family-invite" labelledBy="family-names">
      <Reveal className="relative flex min-h-[inherit] flex-col justify-end">
        <ArtReveal name="florals.vineTopLeft" className="absolute -left-3 top-0 z-0 w-[46%]" />
        <ArtReveal
          name="florals.peonyBottomRight"
          className="absolute -bottom-3 -right-4 z-0 w-[34%]"
        />
        <div className="relative z-10 flex flex-col items-center px-7 pb-[26%] text-center">
          <RevealItem>
            <p className={italic}>
              {family.lead[0]}
              <br />
              {family.lead[1]}
            </p>
          </RevealItem>
          <div id="family-names">
            <RevealItem className="mt-5">
              <h2 className={name}>{family.nameA}</h2>
            </RevealItem>
            <RevealItem className="my-2">
              <p className="text-[9px] font-medium uppercase tracking-[0.3em] text-ink-muted">
                {family.connector}
              </p>
            </RevealItem>
            <RevealItem>
              <h2 className={name}>{family.nameB}</h2>
            </RevealItem>
          </div>
          <RevealItem className="mt-4">
            <p className={italic}>
              {family.trailing[0]}
              <br />
              {family.trailing[1]}
            </p>
          </RevealItem>
        </div>
      </Reveal>
    </SectionCard>
  )
}
