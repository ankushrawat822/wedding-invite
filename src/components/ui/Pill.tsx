import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: ReactNode
}

export function Pill({ icon, children, className = '', type = 'button', ...rest }: Props) {
  return (
    <button
      type={type}
      className={`pressable inline-flex min-h-9 cursor-pointer items-center justify-center gap-2 rounded-full border border-paper-line bg-paper-2 px-5 text-[14px] font-medium text-ink shadow-[inset_0_1px_0_#fff] enabled:active:bg-[#efe9d2] disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
      {...rest}
    >
      {icon && <span className="text-gold">{icon}</span>}
      {children}
    </button>
  )
}
