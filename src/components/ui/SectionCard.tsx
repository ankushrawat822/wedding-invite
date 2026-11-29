import type { ReactNode, Ref } from 'react'

interface Props {
  name: string
  labelledBy?: string
  children: ReactNode
  className?: string
  sectionRef?: Ref<HTMLElement>
}

/** Cream card section (S1–4, S7–10). Decoration goes first (absolute), content in a `relative z-10` layer. */
export function SectionCard({ name, labelledBy, children, className = '', sectionRef }: Props) {
  return (
    <section
      ref={sectionRef}
      data-section={name}
      aria-labelledby={labelledBy}
      className={`paper card-min-h ${className}`}
    >
      {children}
    </section>
  )
}
