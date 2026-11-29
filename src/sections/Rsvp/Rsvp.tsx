import { SectionCard } from '../../components/ui/SectionCard'
import { Art } from '../../components/ui/Art'
import { ItalicLead } from '../../components/ui/ItalicLead'
import { wedding } from '../../content/wedding'

/** M0 stub. Reveal animation arrives in M2. */
export function Rsvp() {
  const { rsvp } = wedding
  return (
    <SectionCard name="rsvp" labelledBy="rsvp-title">
      <Art name="florals.peonyTopRightSmall" className="absolute -top-1 right-0 w-[55%]" />
      <Art name="florals.peonyLeft" className="absolute -left-8 bottom-16 w-[30%] opacity-40" />
      <div className="relative z-10 flex card-min-h flex-col items-center justify-center px-7 pt-[30%] text-center">
        {rsvp.leadPairs.map((pair) => (
          <ItalicLead key={pair[0]} className="mb-1.5 text-[15px]">
            {pair[0]}
            <br />
            {pair[1]}
          </ItalicLead>
        ))}
        <h2 id="rsvp-title" className="my-3 font-display text-[clamp(32px,10vw,40px)] leading-none">
          {rsvp.title}
        </h2>
        <ul className="text-[14.5px] leading-[1.45]">
          {rsvp.contacts.map((c) => (
            <li key={c.tel}>
              {c.name}:{' '}
              <a
                href={`tel:${c.tel}`}
                className="hover:underline hover:decoration-dotted focus-visible:underline focus-visible:decoration-dotted"
              >
                {c.display}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </SectionCard>
  )
}
