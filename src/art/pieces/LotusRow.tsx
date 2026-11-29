import { Lotus } from '../primitives/flowers'
import { WatercolorDefs, useUid } from '../primitives/defs'
import { pal } from '../primitives/palette'

export const LOTUS_ROW_VIEWBOX = { w: 540, h: 260 } // × 2 = 1080×520

interface Stem {
  x: number
  y: number
  bend: number
  w: number
}

function stemPath({ x, y, bend }: Stem): string {
  return `M${x} ${y}C${x + bend} ${y + 40} ${x - bend * 0.6} ${y + 90} ${x + bend * 0.3} 266`
}

/**
 * Three lotuses on long stems (middle largest) + two buds, bleeding off the bottom edge.
 * Pre-rendered to public/art/lotus-row.webp (watercolour edge filter is too heavy to run live).
 */
export function LotusRow() {
  const id = useUid('lr')
  const { w, h } = LOTUS_ROW_VIEWBOX
  const stems: Stem[] = [
    { x: 113, y: 230, bend: 5, w: 5.6 },
    { x: 270, y: 222, bend: -4, w: 7 },
    { x: 448, y: 232, bend: 4, w: 4.8 },
  ]
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${w} ${h}`} width={w} height={h}>
      <defs>
        <WatercolorDefs id={id} width={w} height={h} scale={3.2} freq={0.045} seed={11} />
        <linearGradient id={`${id}-stem`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={pal.stem} />
          <stop offset=".45" stopColor={pal.stemLight} />
          <stop offset="1" stopColor="#33271a" />
        </linearGradient>
      </defs>
      {stems.map((s, i) => (
        <g key={i} fill="none" strokeLinecap="round">
          <path d={stemPath(s)} stroke={`url(#${id}-stem)`} strokeWidth={s.w} />
          <path
            d={stemPath({ ...s, x: s.x - s.w * 0.2 })}
            stroke="#a58a5e"
            strokeWidth={s.w * 0.18}
            opacity={0.5}
          />
        </g>
      ))}
      <g filter={`url(#${id}-edge)`}>
        <Lotus x={113} y={230} size={88} rotate={-3} seed={21} />
        <Lotus x={448} y={232} size={60} rotate={4} seed={22} />
      </g>
      <g filter={`url(#${id}-edge)`}>
        <Lotus x={270} y={222} size={122} seed={23} />
      </g>
    </svg>
  )
}
