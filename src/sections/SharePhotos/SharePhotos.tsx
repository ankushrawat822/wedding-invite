import { Camera } from 'lucide-react'
import { SectionCard } from '../../components/ui/SectionCard'
import { Art } from '../../components/ui/Art'
import { Eyebrow } from '../../components/ui/Eyebrow'
import { SectionTitle } from '../../components/ui/SectionTitle'
import { ItalicLead } from '../../components/ui/ItalicLead'
import { wedding } from '../../content/wedding'

/** M0 stub: static dropzone. Upload behaviour arrives in M5. */
export function SharePhotos() {
  const { sharePhotos: s } = wedding
  return (
    <SectionCard name="share-photos" labelledBy="share-title">
      <Art name="florals.peonyTopRight" className="absolute -top-1 right-0 w-[55%]" />
      <Art name="florals.lotusRow" className="absolute inset-x-0 bottom-0 w-full" />
      <div className="relative z-10 flex flex-col gap-3 px-7 pt-[24%]">
        <div>
          <Eyebrow>{s.eyebrow}</Eyebrow>
          <SectionTitle id="share-title">{s.title}</SectionTitle>
        </div>
        <ItalicLead>
          {s.lead[0]}
          <br />
          {s.lead[1]}
        </ItalicLead>
        <div className="grid h-24 place-items-center rounded-lg border border-dashed border-dot bg-field text-center">
          <div>
            <Camera size={16} strokeWidth={1.25} className="mx-auto mb-1 text-gold" />
            <p className="text-[14px]">{s.dropzone}</p>
            <p className="text-[10.5px] font-normal italic text-ink-muted">{s.dropzoneMicro}</p>
          </div>
        </div>
      </div>
    </SectionCard>
  )
}
