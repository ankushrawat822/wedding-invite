import { MapPin } from 'lucide-react'
import { SectionCard } from '../../components/ui/SectionCard'
import { PillLink } from '../../components/ui/Pill'
import { ArtReveal, Reveal, RevealItem } from '../../components/Reveal'
import { mapsUrl } from '../../lib/maps'
import { wedding } from '../../content/wedding'

/**
 * S10 · The venue (frames 30, 31). Laburnum vine down the top-right, the brass still life along the bottom,
 * centred name / address / note and an outline "Open in Google Maps" pill (a real link; hands off to the Maps app).
 */
export function Venue() {
  const { venue } = wedding
  return (
    <SectionCard name="venue" labelledBy="venue-title">
      <Reveal className="relative flex min-h-[inherit] flex-col">
        <ArtReveal name="florals.vineRight" className="absolute right-0 top-0 z-0 w-[30%]" />
        <ArtReveal name="decor.stillLife" className="absolute inset-x-0 bottom-0 z-0" />
        <div className="relative z-10 flex flex-col items-center px-7 pt-[24%] text-center">
          <RevealItem>
            <p className="text-[10.5px] font-medium uppercase tracking-[0.3em] text-gold">
              {venue.eyebrow}
            </p>
          </RevealItem>
          <RevealItem className="mt-3">
            <h2
              id="venue-title"
              className="font-display text-[clamp(18px,6.7vw,26px)] leading-[1.12] tracking-[0.02em]"
            >
              {venue.name[0]}
              <br />
              {venue.name[1]}
            </h2>
          </RevealItem>
          <RevealItem className="mt-4">
            <p className="text-[clamp(13.5px,3.9vw,14.5px)] font-medium leading-[1.45]">
              {venue.address[0]}
              <br />
              {venue.address[1]}
            </p>
          </RevealItem>
          <RevealItem className="mt-3">
            <p className="text-[clamp(14px,4vw,15.5px)] font-normal italic leading-[1.45] text-ink-soft">
              {venue.note[0]}
              <br />
              {venue.note[1]}
            </p>
          </RevealItem>
          <RevealItem className="mt-5">
            <PillLink
              href={mapsUrl(venue.mapsQuery)}
              target="_blank"
              rel="noopener noreferrer"
              icon={<MapPin size={14} strokeWidth={1.25} />}
            >
              {venue.button}
            </PillLink>
          </RevealItem>
        </div>
      </Reveal>
    </SectionCard>
  )
}
