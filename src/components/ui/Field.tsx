import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react'

const base =
  'block w-full rounded-md border border-paper-line bg-field px-3 py-2.5 text-[15px] font-medium text-ink shadow-[inset_0_1px_0_#fff] placeholder:italic placeholder:font-normal placeholder:text-ink-muted focus:border-gold-bright focus:outline-none focus:ring-2 focus:ring-gold-bright/20'

export function Field({ className = '', ...rest }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={`${base} h-10 ${className}`} {...rest} />
}

export function TextArea({ className = '', ...rest }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={`${base} min-h-[76px] resize-none ${className}`} {...rest} />
}
