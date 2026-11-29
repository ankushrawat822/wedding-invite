import { Eyebrow } from '../../components/ui/Eyebrow'
import { SectionTitle } from '../../components/ui/SectionTitle'
import { ItalicLead } from '../../components/ui/ItalicLead'
import { wedding } from '../../content/wedding'

/** M0 stub: header only, directly on the page background. Carousel arrives in M3. */
export function Celebrations() {
  const { celebrations: c } = wedding
  return (
    <section
      data-section="celebrations"
      aria-labelledby="celebrations-title"
      className="px-0 pb-6 pt-10"
    >
      <Eyebrow>{c.eyebrow}</Eyebrow>
      <SectionTitle id="celebrations-title">{c.title}</SectionTitle>
      <ItalicLead className="mt-2.5">{c.lead}</ItalicLead>
    </section>
  )
}
