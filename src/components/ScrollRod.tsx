import type { Ref } from 'react'

export const ROD_H = 24

/**
 * Gold scroll rod built in CSS (no image): cylindrical gradient body + darker rounded end caps that
 * stick out slightly. `--roll` (0→1) gently shifts the highlight while the bottom rod unrolls.
 */
export function ScrollRod({
  rodRef,
  className = '',
}: {
  rodRef?: Ref<HTMLDivElement>
  className?: string
}) {
  const cap =
    'absolute top-0 h-6 w-4 rounded-[7px] bg-[linear-gradient(to_right,var(--color-rod-dark),#8a6428_55%,var(--color-rod-dark))] shadow-[inset_0_1px_1px_rgba(233,199,126,.5)]'
  return (
    <div
      ref={rodRef}
      aria-hidden
      className={`absolute inset-x-0 top-0 ${className}`}
      style={{ height: ROD_H }}
    >
      <div
        className="absolute inset-x-2 top-1 h-4 rounded-[3px] shadow-[0_3px_5px_-2px_rgba(60,40,10,.45)]"
        style={{
          backgroundImage:
            'linear-gradient(to bottom, var(--color-rod-dark) 0%, var(--color-rod-light) 30%, var(--color-rod-mid) 65%, var(--color-rod-dark) 100%)',
          backgroundSize: '100% 135%',
          backgroundPosition: '0 calc(var(--roll, 0) * 100%)',
        }}
      />
      <span className={`${cap} left-0`} />
      <span className={`${cap} right-0`} />
    </div>
  )
}
