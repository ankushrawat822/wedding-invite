import type { CSSProperties } from 'react'
import { Art } from '../../../components/ui/Art'
import { BELL_H, BELL_W, MARIGOLD_W, hangingStrings } from '../Hero.art'

const vars = (v: Record<string, string>) => v as CSSProperties

/**
 * 6 marigold strings, each ending in a brass bell. The string sways around the top hook (M2) and the
 * bell adds a smaller, slightly out-of-phase swing around its own ring. Both are inline vector SVG.
 */
export function HangingStrings() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-[5]" aria-hidden>
      {hangingStrings.map((s, i) => {
        const stringLen = s.len - BELL_H + 1
        return (
          <div
            key={i}
            className="absolute top-0"
            style={{ left: `${s.left}%`, width: BELL_W, marginLeft: -BELL_W / 2 }}
          >
            <div
              className="sway flex flex-col items-center"
              style={vars({ '--sway-d': `${s.period}s`, '--sway-delay': `${s.delay}s` })}
            >
              <Art
                name="hero.marigold"
                pieceProps={{ length: stringLen, seed: 11 + i * 7 }}
                style={{ width: MARIGOLD_W, height: stringLen }}
              />
              <div
                className="sway"
                style={vars({
                  '--sway-a': '2.4deg',
                  '--sway-d': `${(s.period * 0.78).toFixed(2)}s`,
                  '--sway-delay': `${s.delay - 0.7}s`,
                })}
              >
                <Art name="hero.bell" style={{ width: BELL_W, height: BELL_H }} />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
