import { wedding } from '../content/wedding'

/**
 * Two display-font capitals overlapped and kerned tight (the second letter's top-left serif touches the
 * first), a gold leaf sprig at the top-right of the second letter and a red tilak teardrop at the
 * bottom-left of the first (reference frame 09).
 */
export function Monogram({ className = '' }: { className?: string }) {
  const [a, b] = wedding.couple.monogram
  return (
    <svg
      viewBox="0 0 124 84"
      role="img"
      aria-label={`${a} and ${b} monogram`}
      className={className}
      style={{ height: 78, width: 'auto' }}
    >
      <g fill="var(--color-ink)" fontFamily="var(--font-display)" fontSize="66" fontWeight="400">
        <text x="12" y="62">
          {a}
        </text>
        <text x="46" y="62">
          {b}
        </text>
      </g>
      {/* gold leaf sprig, top-right of the second letter */}
      <g fill="var(--color-gold-bright)">
        <path d="M99 14c6-7 14-7 20-4-5 6-13 8-20 4z" />
        <path d="M104 6c2-5 7-7 11-6-1 5-6 8-11 6z" opacity=".85" />
      </g>
      {/* red tilak teardrop, bottom-left of the first letter */}
      <g>
        <circle cx="10" cy="71" r="3.4" fill="var(--color-tilak)" />
        <path d="M13 75c2 1 3 4 1 7-3-1-4-4-1-7z" fill="var(--color-gold-bright)" />
      </g>
    </svg>
  )
}
