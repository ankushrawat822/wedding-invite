import { WatercolorDefs, useUid } from '../primitives/defs'
import { BananaLeaf, Chhatri, Dome, PalmFrond, PalmTree } from '../primitives/scene'
import { Peacock } from '../primitives/peacock'

export const PALACE = { w: 540, h: 350 } // × 2 = 1080×700

/**
 * Bottom scene of the hero: ivory chhatri domes on the right (finials gilded), a perched peacock on the dome
 * shoulder, a second peacock on the ground in the lower centre, palms + banana leaves across the full width.
 * Pre-rendered (watercolour edge filter), transparent, fading softly at the top.
 */
export function PalaceScene() {
  const id = useUid('ps')
  const { w, h } = PALACE
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${w} ${h}`} width={w} height={h}>
      <defs>
        <WatercolorDefs id={id} width={w} height={h} scale={2.4} freq={0.05} seed={37} />
        <linearGradient id={`${id}fade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".1" stopColor="#fff" stopOpacity="1" />
        </linearGradient>
        <mask id={`${id}m`}>
          <rect width={w} height={h} fill={`url(#${id}fade)`} />
        </mask>
      </defs>
      <g mask={`url(#${id}m)`} filter={`url(#${id}-edge)`}>
        {/* back foliage */}
        <PalmTree x={520} y={300} height={220} seed={3} lean={-8} />
        <PalmTree x={58} y={330} height={170} seed={4} lean={6} />
        <PalmTree x={156} y={340} height={196} seed={5} lean={-4} />
        <PalmTree x={236} y={336} height={128} seed={6} lean={4} />
        {/* architecture */}
        <Chhatri x={478} y={196} w={96} h={86} domeH={74} />
        <Dome x={336} y={246} w={150} h={96} />
        <path d="M262 246H410V312H262Z" fill="#E9E5CE" stroke="#9EA487" strokeWidth={0.9} />
        <path
          d="M262 258H410M262 300H410"
          stroke="#9EA487"
          strokeWidth={0.8}
          strokeDasharray="1.4 2.4"
          opacity={0.7}
        />
        <path
          d="M268 252Q286 262 304 252Q322 262 340 252Q358 262 376 252Q394 262 408 252"
          fill="none"
          stroke="#9EA487"
          strokeWidth={0.8}
          opacity={0.7}
        />
        <path
          d="M322 312V282Q322 268 336 262Q350 268 350 282V312"
          fill="#bfc4a6"
          fillOpacity={0.55}
          stroke="#9EA487"
          strokeWidth={0.8}
        />
        <path
          d="M280 312V272Q280 256 298 252Q316 256 316 272V312M300 312V280"
          fill="#c9cdb0"
          fillOpacity={0.6}
          stroke="#9EA487"
          strokeWidth={0.8}
        />
        <path
          d="M356 312V272Q356 256 374 252Q392 256 392 272V312"
          fill="#c9cdb0"
          fillOpacity={0.6}
          stroke="#9EA487"
          strokeWidth={0.8}
        />
        {/* mid foliage */}
        <BananaLeaf x={34} y={350} len={150} width={64} rotate={-26} seed={11} tone="light" />
        <BananaLeaf x={462} y={352} len={140} width={60} rotate={30} seed={12} tone="mid" />
        <BananaLeaf x={500} y={352} len={120} width={52} rotate={8} seed={13} tone="dark" />
        {/* peacocks */}
        <Peacock
          x={290}
          y={196}
          s={0.92}
          flip
          tailAngle={104}
          tailLen={92}
          legs={false}
          seed={21}
        />
        <Peacock x={404} y={296} s={1.06} flip tailAngle={162} tailLen={150} seed={22} />
        {/* front foliage along the bottom */}
        <BananaLeaf x={176} y={352} len={130} width={58} rotate={-14} seed={14} tone="dark" />
        <BananaLeaf x={236} y={354} len={112} width={50} rotate={22} seed={15} tone="mid" />
        <BananaLeaf x={96} y={354} len={118} width={52} rotate={-40} seed={16} tone="mid" />
        <PalmFrond x={0} y={340} len={96} rotate={-52} seed={31} />
        <PalmFrond x={300} y={350} len={90} rotate={-150} seed={32} />
        <PalmFrond x={380} y={352} len={86} rotate={-30} seed={33} />
        <PalmFrond x={540} y={344} len={96} rotate={-130} seed={34} />

        {/* dense bottom edge: leaves + fronds across the full width */}
        {[8, 70, 128, 196, 262, 330, 398, 456, 520].map((bx, k) => (
          <BananaLeaf
            key={`bb${k}`}
            x={bx}
            y={356}
            len={70 + (k % 3) * 18}
            width={34 + (k % 2) * 10}
            rotate={-34 + k * 9}
            seed={60 + k}
            tone={k % 3 === 0 ? 'dark' : k % 3 === 1 ? 'mid' : 'light'}
          />
        ))}
        {[30, 110, 220, 340, 440, 510].map((fx, k) => (
          <PalmFrond
            key={`ff${k}`}
            x={fx}
            y={352}
            len={64 + (k % 3) * 14}
            rotate={-100 + k * 28}
            seed={80 + k}
          />
        ))}
      </g>
    </svg>
  )
}
