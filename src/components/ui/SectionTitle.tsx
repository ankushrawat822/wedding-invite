import type { ElementType, ReactNode } from 'react'

interface Props {
  id?: string
  as?: ElementType
  children: ReactNode
  className?: string
}

/** Cinzel section title. Fluid size so long titles wrap instead of overflowing at 320px. */
export function SectionTitle({ id, as: Tag = 'h2', children, className = '' }: Props) {
  return (
    <Tag
      id={id}
      className={`text-balance text-center font-display text-[clamp(21px,6.4vw,26px)] font-normal leading-[1.1] tracking-[0.02em] text-ink ${className}`}
    >
      {children}
    </Tag>
  )
}
