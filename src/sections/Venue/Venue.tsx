import { MapPin } from 'lucide-react'
import { SectionCard } from '../../components/ui/SectionCard'
import { Art } from '../../components/ui/Art'
import { Eyebrow } from '../../components/ui/Eyebrow'
import { ItalicLead } from '../../components/ui/ItalicLead'
import { Pill } from '../../components/ui/Pill'
import { wedding } from '../../content/wedding'

/** M0 stub: the maps link itself is wired in M2 (lib/maps.ts). */
export function Venue() {
  const { venue } = wedding
  return (
    <SectionCard name="venue" labelledBy="venue-title">
      <Art name="florals.vineRight" className="absolute right-0 top-0 w-[28%]" />
      <Art name="decor.stillLife" className="absolute inset-x-0 bottom-0 w-full" />
      <div className="relative z-10 flex flex-col items-center px-7 pt-[24%] text-center">
        <Eyebrow>{venue.eyebrow}</Eyebrow>
        <h2
          id="venue-title"
          className="mt-3 text-balance font-display text-[clamp(23px,8.2vw,32px)] leading-[1.1] tracking-[0.02em]"
        >
          {venue.name[0]}
          <br />
          {venue.name[1]}
        </h2>
        <p className="mt-4 text-[14.5px] leading-[1.45]">
          {venue.address[0]}
          <br />
          {venue.address[1]}
        </p>
        <ItalicLead className="mt-3">
          {venue.note[0]}
          <br />
          {venue.note[1]}
        </ItalicLead>
        <Pill className="mt-5" icon={<MapPin size={14} strokeWidth={1.25} />}>
          {venue.button}
        </Pill>
      </div>
    </SectionCard>
  )
}
