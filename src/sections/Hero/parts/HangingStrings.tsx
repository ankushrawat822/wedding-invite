import type { CSSProperties } from 'react'
import { Art } from '../../../components/ui/Art'
import { BELL_H, BELL_W, MARIGOLD_W, hangingStrings } from '../Hero.art'

/** 6 marigold strings, each ending in a brass bell, swaying gently around the top hook (M2). */
export function HangingStrings() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-[5]" aria-hidden>
      {hangingStrings.map((s, i) => (
        <div
          key={i}
          className="absolute top-0"
          style={{ left: `${s.left}%`, width: BELL_W, marginLeft: -BELL_W / 2 }}
        >
          <div
            className="sway flex flex-col items-center"
            style={{ '--sway-d': `${s.period}s`, '--sway-delay': `${s.delay}s` } as CSSProperties}
          >
            <Art
              name="hero.marigold"
              style={{ width: MARIGOLD_W, height: s.len - BELL_H, aspectRatio: 'auto' }}
            />
            <Art name="hero.bell" style={{ width: BELL_W, height: BELL_H, aspectRatio: 'auto' }} />
          </div>
        </div>
      ))}
    </div>
  )
}
