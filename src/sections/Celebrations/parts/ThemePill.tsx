import { wedding, type EventTheme } from '../../../content/wedding'

/**
 * "COLOUR THEME" pill: three overlapping 16px swatches (−5px overlap, 1.5px paper ring; the white one has a
 * hairline border) + two stacked lines — gold micro-label and the italic theme name (frames 15–18).
 */
export function ThemePill({ theme, className = '' }: { theme: EventTheme; className?: string }) {
  return (
    <div
      className={`inline-flex items-center gap-2.5 rounded-full bg-[rgba(250,246,230,.6)] py-[7px] pl-[11px] pr-[16px] shadow-[0_2px_8px_rgba(60,45,20,.07)] ${className}`}
    >
      <span aria-hidden className="flex">
        {theme.swatches.map((c, i) => (
          <span
            key={c + i}
            className="block size-4 rounded-full"
            style={{
              background: c,
              marginLeft: i ? -6 : 0,
              boxShadow: `0 0 0 1.5px var(--color-paper)${c.toUpperCase() === '#FFFFFF' ? ', inset 0 0 0 1px #d9cfae' : ''}`,
            }}
          />
        ))}
      </span>
      <span className="flex flex-col text-left leading-none">
        <span className="text-[8px] font-medium uppercase tracking-[0.25em] text-gold">
          {wedding.celebrations.colourThemeLabel}
        </span>
        <span className="mt-[3px] text-[13px] font-normal italic text-ink">{theme.label}</span>
      </span>
    </div>
  )
}
