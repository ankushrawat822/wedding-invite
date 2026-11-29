import type { ReactNode } from 'react'

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={`mb-1.5 text-center text-[10.5px] font-medium uppercase tracking-[0.3em] text-gold ${className}`}
    >
      {children}
    </p>
  )
}
