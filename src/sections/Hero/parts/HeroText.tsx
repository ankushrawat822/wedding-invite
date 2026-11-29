import { useMemo, type CSSProperties } from 'react'
import { useReducedMotion } from 'motion/react'
import { splitGraphemes } from '../../../lib/graphemes'
import { wedding } from '../../../content/wedding'

const START_MS = 400
const MANTRA_STEP_MS = 90
const PAUSE_MS = 250
const SHLOKA_STEP_MS = 45

interface Cluster {
  text: string
  delay: number
}

/** Build per-cluster fade-in delays: mantra (90ms/cluster) → 250ms pause → shloka lines (45ms/cluster). */
function schedule(
  mantra: string,
  shloka: readonly string[],
): { mantra: Cluster[]; lines: Cluster[][] } {
  let t = START_MS
  const place = (text: string, step: number): Cluster[] =>
    splitGraphemes(text).map((g) => {
      const c = { text: g, delay: t }
      if (g.trim()) t += step
      return c
    })
  const m = place(mantra, MANTRA_STEP_MS)
  t += PAUSE_MS
  return { mantra: m, lines: shloka.map((l) => place(l, SHLOKA_STEP_MS)) }
}

function Line({ clusters, animate }: { clusters: Cluster[]; animate: boolean }) {
  return (
    <span className="block">
      {clusters.map((c, i) => (
        <span
          key={i}
          aria-hidden
          className={animate ? 'cluster-in whitespace-pre' : 'whitespace-pre'}
          style={animate ? ({ animationDelay: `${c.delay}ms` } as CSSProperties) : undefined}
        >
          {c.text}
        </span>
      ))}
    </span>
  )
}

/**
 * Mantra + shloka. Every cluster is in the DOM from the first paint (opacity 0 until its turn),
 * so the block reserves its final height and nothing shifts. Reduced motion shows everything at once.
 */
export function HeroText() {
  const { hero } = wedding
  const reduce = useReducedMotion()
  const s = useMemo(() => schedule(hero.mantra, hero.shloka), [hero.mantra, hero.shloka])
  const animate = !reduce
  return (
    <div className="relative z-10 px-7 pt-[63px] text-center" lang="hi">
      <h1
        id="hero-title"
        aria-label={hero.mantra}
        className="font-deva text-[17px] font-normal text-ink"
      >
        <Line clusters={s.mantra} animate={animate} />
      </h1>
      <p
        aria-label={hero.shloka.join(' ')}
        className="mt-4 font-deva text-[14px] leading-[1.6] text-ink"
      >
        {s.lines.map((l, i) => (
          <Line key={i} clusters={l} animate={animate} />
        ))}
      </p>
    </div>
  )
}
