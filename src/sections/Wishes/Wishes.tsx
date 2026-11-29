import { Send } from 'lucide-react'
import { SectionCard } from '../../components/ui/SectionCard'
import { Art } from '../../components/ui/Art'
import { Eyebrow } from '../../components/ui/Eyebrow'
import { SectionTitle } from '../../components/ui/SectionTitle'
import { Field, TextArea } from '../../components/ui/Field'
import { Pill } from '../../components/ui/Pill'
import { wedding } from '../../content/wedding'

/** M0 stub: static (non-functional) form. Behaviour arrives in M5. */
export function Wishes() {
  const { wishes } = wedding
  return (
    <SectionCard name="wishes" labelledBy="wishes-title">
      <Art name="florals.peonyTopLeftAlt" className="absolute -left-2 -top-1 w-[55%]" />
      <div className="relative z-10 flex flex-col gap-3 px-7 pt-[24%]">
        <div>
          <Eyebrow>{wishes.eyebrow}</Eyebrow>
          <SectionTitle id="wishes-title">{wishes.title}</SectionTitle>
        </div>
        <Field placeholder={wishes.namePlaceholder} aria-label={wishes.namePlaceholder} readOnly />
        <TextArea
          placeholder={wishes.messagePlaceholder}
          aria-label={wishes.messagePlaceholder}
          rows={3}
          readOnly
        />
        <div className="flex justify-center">
          <Pill icon={<Send size={13} strokeWidth={1.25} />}>{wishes.button}</Pill>
        </div>
      </div>
    </SectionCard>
  )
}
