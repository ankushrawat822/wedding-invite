import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

const base =
  'pressable inline-flex min-h-9 cursor-pointer items-center justify-center gap-2 rounded-full border border-paper-line bg-paper-2 px-5 text-[14px] font-medium text-ink shadow-[inset_0_1px_0_#fff]'

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: ReactNode
}

export function Pill({ icon, children, className = '', type = 'button', ...rest }: Props) {
  return (
    <button
      type={type}
      className={`${base} enabled:active:bg-[#efe9d2] disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
      {...rest}
    >
      {icon && <span className="text-gold">{icon}</span>}
      {children}
    </button>
  )
}

interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  icon?: ReactNode
}

/** The same pill, but a real link (e.g. "Open in Google Maps"). */
export function PillLink({ icon, children, className = '', ...rest }: LinkProps) {
  return (
    <a className={`${base} active:bg-[#efe9d2] ${className}`} {...rest}>
      {icon && <span className="text-gold">{icon}</span>}
      {children}
    </a>
  )
}
