import { SectionCard } from '../../components/ui/SectionCard'
import { ArtReveal, Reveal, RevealItem } from '../../components/Reveal'
import { wedding } from '../../content/wedding'

const italic = 'text-[clamp(13.5px,4vw,15.5px)] font-normal italic leading-[1.45] text-ink-soft'

/**
 * S9 · RSVP (frame 29). A faint peony at the top-right and a subtle one on the left edge (lower half), then the
 * two italic pairs, "RSVP" and three `tel:` contact lines (plain text; dotted underline on hover/focus only).
 */
export function Rsvp() {
  const { rsvp } = wedding
  return (
    <SectionCard name="rsvp" labelledBy="rsvp-title">
      <Reveal className="relative flex min-h-[inherit] flex-col justify-center">
        <ArtReveal
          name="florals.peonyTopRight"
          className="absolute -right-1 -top-1 z-0 w-[44%]"
          opacity={0.42}
        />
        <ArtReveal
          name="florals.peonyLeft"
          className="absolute -left-2 bottom-[10%] z-0 w-[24%]"
          opacity={0.4}
        />
        <div className="relative z-10 flex flex-col items-center px-7 pt-[30%] text-center">
          {rsvp.leadPairs.map((pair) => (
            <RevealItem key={pair[0]} className="mb-1.5">
              <p className={italic}>
                {pair[0]}
                <br />
                {pair[1]}
              </p>
            </RevealItem>
          ))}
          <RevealItem>
            <h2
              id="rsvp-title"
              className="my-3 font-display text-[clamp(32px,10vw,40px)] leading-none"
            >
              {rsvp.title}
            </h2>
          </RevealItem>
          <RevealItem>
            <ul className="text-[clamp(13px,3.8vw,14.5px)] font-medium leading-[1.5]">
              {rsvp.contacts.map((c) => (
                <li key={c.tel}>
                  {c.name}:{' '}
                  <a
                    href={`tel:${c.tel}`}
                    className="whitespace-nowrap underline-offset-4 hover:underline hover:decoration-dotted focus-visible:underline focus-visible:decoration-dotted"
                  >
                    {c.display}
                  </a>
                </li>
              ))}
            </ul>
          </RevealItem>
        </div>
      </Reveal>
    </SectionCard>
  )
}
