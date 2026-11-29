import { Eyebrow } from '../../components/ui/Eyebrow'
import { SectionTitle } from '../../components/ui/SectionTitle'
import { ItalicLead } from '../../components/ui/ItalicLead'
import { wedding } from '../../content/wedding'

/** M0 stub: header only, directly on the page background. Carousel + lightbox arrive in M4. */
export function PreWedding() {
  const { preWedding: p } = wedding
  return (
    <section
      data-section="pre-wedding"
      aria-labelledby="prewedding-title"
      className="px-0 pb-6 pt-10"
    >
      <Eyebrow>{p.eyebrow}</Eyebrow>
      <SectionTitle id="prewedding-title">{p.title}</SectionTitle>
      <ItalicLead className="mt-2.5">{p.lead}</ItalicLead>
    </section>
  )
}
