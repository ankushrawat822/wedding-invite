import type { Ref } from 'react'
import { useUid } from '../art/primitives/defs'
import { pal } from '../art/primitives/palette'

export const ROD_H = 24

/** End cap: chunky dark-brass block, inline SVG (16×24). The right cap is the left one mirrored. */
function Cap({ flip }: { flip?: boolean }) {
  const id = useUid('rc')
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 24"
      width={16}
      height={ROD_H}
      aria-hidden="true"
      className={`absolute top-0 ${flip ? 'right-0' : 'left-0'}`}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
    >
      <defs>
        <linearGradient id={`${id}-cap`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9a7432" />
          <stop offset=".3" stopColor="#8a6428" />
          <stop offset=".62" stopColor={pal.brassDark} />
          <stop offset="1" stopColor="#3f2c0e" />
        </linearGradient>
      </defs>
      <rect
        x="1"
        y="1"
        width="14.4"
        height="22"
        rx="6"
        fill={`url(#${id}-cap)`}
        stroke="#3f2c0e"
        strokeWidth=".5"
        strokeOpacity=".7"
      />
      <path
        d="M4.6 3.6h7.4"
        stroke="#e9c77e"
        strokeWidth="1.1"
        strokeOpacity=".5"
        strokeLinecap="round"
      />
      <path
        d="M3.4 7v10"
        stroke="#e9c77e"
        strokeWidth=".8"
        strokeOpacity=".28"
        strokeLinecap="round"
      />
    </svg>
  )
}

/**
 * Gold scroll rod: smooth brass body (CSS gradients) + SVG end caps. `--roll` (0→1) gently shifts the
 * highlight while the bottom rod unrolls. Inline, no filters.
 */
export function ScrollRod({
  rodRef,
  className = '',
}: {
  rodRef?: Ref<HTMLDivElement>
  className?: string
}) {
  return (
    <div
      ref={rodRef}
      aria-hidden
      className={`absolute inset-x-0 top-0 ${className}`}
      style={{ height: ROD_H }}
    >
      <div
        className="absolute inset-x-2 top-[3px] h-[18px] rounded-[3px] shadow-[0_4px_6px_-2px_rgba(60,40,10,.5)]"
        style={{
          backgroundImage: [
            'linear-gradient(to right, rgba(40,25,5,.4), transparent 9%, transparent 91%, rgba(40,25,5,.4))',
            'linear-gradient(to bottom, #4a3414 0%, #8a6428 9%, #dcb865 30%, #d2a94f 43%, #b8893e 62%, #7a5a22 84%, #4a3414 100%)',
          ].join(','),
          backgroundSize: '100% 100%, 100% 135%',
          backgroundPosition: '0 0, 0 calc(var(--roll, 0) * 100%)',
        }}
      >
        <div className="absolute inset-x-0 top-[28%] h-px bg-[#fff8dc]/45" />
      </div>
      <Cap />
      <Cap flip />
    </div>
  )
}
