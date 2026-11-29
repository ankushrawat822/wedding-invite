import { PaperGrain, WatercolorDefs, useUid } from '../primitives/defs'
import { Leaf, Rose } from '../primitives/flowers'
import { PeonySide } from '../primitives/peonySide'

export const HERO_BG = { w: 540, h: 1170 } // × 2 = 1080×2340

/**
 * Hero background: a mint / sage watercolour wash, lighter in the centre and deeper at the edges, with a
 * very faint blush-pink floral damask, mottled pigment and paper grain. Opaque; pre-rendered (~heavy filters).
 */
export function HeroBg() {
  const id = useUid('hb')
  const { w, h } = HERO_BG
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${w} ${h}`} width={w} height={h}>
      <defs>
        <WatercolorDefs id={id} width={w} height={h} scale={5} freq={0.012} seed={29} />
        <linearGradient id={`${id}base`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E6EFDC" />
          <stop offset=".45" stopColor="#EEF1DD" />
          <stop offset="1" stopColor="#E9EEDA" />
        </linearGradient>
        <radialGradient id={`${id}glow`} cx=".5" cy=".4" r=".62">
          <stop offset="0" stopColor="#FBF8E8" stopOpacity=".95" />
          <stop offset=".6" stopColor="#F6F4E2" stopOpacity=".45" />
          <stop offset="1" stopColor="#F6F4E2" stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}blur`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="30" />
        </filter>
        <filter id={`${id}faint`} x="0" y="0" width={w} height={h} filterUnits="userSpaceOnUse">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
        {/* mottled pigment: low-frequency noise tinted sage */}
        <filter id={`${id}mottle`} x="0" y="0" width={w} height={h} filterUnits="userSpaceOnUse">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.006 0.01"
            numOctaves={4}
            seed={8}
            result="n"
          />
          <feColorMatrix in="n" values="0 0 0 0 .56  0 0 0 0 .70  0 0 0 0 .50  0 0 0 .55 -.12" />
        </filter>
      </defs>
      <rect width={w} height={h} fill={`url(#${id}base)`} />
      {/* deeper sage / mint washes at the edges and corners */}
      <g filter={`url(#${id}blur)`}>
        <circle cx={-10} cy={260} r={190} fill="#B5CFA6" opacity={0.95} />
        <circle cx={560} cy={470} r={210} fill="#BFD6B0" opacity={0.95} />
        <circle cx={40} cy={900} r={170} fill="#C2D9B4" opacity={0.85} />
        <circle cx={520} cy={1040} r={200} fill="#B8D1A9" opacity={0.85} />
        <circle cx={300} cy={-40} r={200} fill="#D9E8D0" opacity={0.8} />
        <circle cx={120} cy={560} r={120} fill="#F1DDE0" opacity={0.55} />
        <circle cx={430} cy={760} r={130} fill="#F3E2E2" opacity={0.5} />
      </g>
      <rect width={w} height={h} filter={`url(#${id}mottle)`} opacity={0.9} />
      {/* watercolour blotches: lighter + deeper pigment pools with ragged edges */}
      <g filter={`url(#${id}-edge)`}>
        {[
          [90, 150, 70, 46, '#E8EBD8'],
          [440, 130, 80, 50, '#C9D9B5'],
          [250, 300, 90, 56, '#E8EBD8'],
          [60, 470, 60, 80, '#C9D9B5'],
          [480, 560, 70, 90, '#E8EBD8'],
          [210, 640, 80, 60, '#C9D9B5'],
          [420, 840, 90, 60, '#E8EBD8'],
          [90, 940, 80, 70, '#C9D9B5'],
          [300, 1040, 100, 60, '#E8EBD8'],
          [500, 1100, 60, 70, '#C9D9B5'],
        ].map(([cx, cy, rx, ry, c], i) => (
          <ellipse
            key={i}
            cx={cx as number}
            cy={cy as number}
            rx={rx as number}
            ry={ry as number}
            fill={c as string}
            opacity={0.5}
          />
        ))}
      </g>
      {/* faint blush-pink floral damask: soft blooms + leaves */}
      <g filter={`url(#${id}faint)`} opacity={0.5}>
        <PeonySide x={96} y={330} size={74} rotate={-18} seed={5} tone="blush" />
        <PeonySide x={460} y={250} size={64} rotate={22} seed={6} tone="blush" />
        <PeonySide x={430} y={620} size={80} rotate={14} seed={7} tone="blush" />
        <PeonySide x={70} y={720} size={68} rotate={-10} seed={8} tone="blush" />
        <PeonySide x={270} y={470} size={56} rotate={4} seed={9} tone="blush" />
        <Rose x={190} y={180} size={30} seed={10} tone="blush" />
        <Rose x={380} y={880} size={34} seed={11} tone="blush" />
        <Leaf x={150} y={420} len={90} width={34} rotate={-40} seed={12} fill="#9DB98A" />
        <Leaf x={330} y={380} len={96} width={36} rotate={52} seed={13} fill="#9DB98A" />
        <Leaf x={500} y={440} len={84} width={30} rotate={-28} seed={14} fill="#9DB98A" />
        <Leaf x={40} y={560} len={92} width={34} rotate={30} seed={15} fill="#9DB98A" />
        <Leaf x={260} y={760} len={100} width={36} rotate={-64} seed={16} fill="#9DB98A" />
        <Leaf x={150} y={960} len={96} width={34} rotate={40} seed={17} fill="#9DB98A" />
      </g>
      {/* lighter centre */}
      <rect width={w} height={h} fill={`url(#${id}glow)`} />
      <PaperGrain id={id} width={w} height={h} opacity={0.07} />
    </svg>
  )
}
