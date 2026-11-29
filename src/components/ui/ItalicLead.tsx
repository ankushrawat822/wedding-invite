import type { ReactNode } from 'react'

export function ItalicLead({
  id,
  children,
  className = '',
}: {
  id?: string
  children: ReactNode
  className?: string
}) {
  return (
    <p
      id={id}
      className={`mx-auto text-center text-[15.5px] font-normal italic leading-[1.45] text-ink-soft ${className}`}
    >
      {children}
    </p>
  )
}
