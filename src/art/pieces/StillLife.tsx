import { WatercolorDefs, useUid } from '../primitives/defs'
import { Leaf, Marigold, Rose } from '../primitives/flowers'
import { Blossom } from '../primitives/blossoms'
import { BrassElephant, BrassLamp, Hydrangea, PottedPlant, Stool, Urli } from '../primitives/props'
import { BananaLeaf } from '../primitives/scene'

export const STILL_LIFE = { w: 540, h: 350 } // × 2 = 1080×700

/**
 * The brass still-life vignette (design box 540×350, ground at y≈346): potted plants, carved wooden stools,
 * a brass elephant on a tall stool, a brass lamp, an urli of roses and blue hydrangeas. Shared by the
 * Venue section (full width) and the Shubh Vivah card (scaled), so it is a plain <g>.
 */
export function StillLifeGroup() {
  return (
    <g>
      {/* lush back foliage + flowers rising behind everything */}
      <BananaLeaf x={70} y={300} len={230} width={60} rotate={-22} seed={1} tone="dark" />
      <BananaLeaf x={120} y={300} len={250} width={62} rotate={2} seed={2} tone="mid" />
      <BananaLeaf x={176} y={300} len={220} width={56} rotate={24} seed={3} tone="light" />
      <BananaLeaf x={420} y={300} len={190} width={52} rotate={-14} seed={4} tone="mid" />
      <BananaLeaf x={470} y={300} len={170} width={48} rotate={16} seed={5} tone="dark" />
      {[
        [40, 150],
        [90, 110],
        [150, 90],
        [210, 130],
        [20, 220],
        [236, 210],
      ].map(([fx, fy], i) => (
        <Blossom
          key={i}
          x={fx as number}
          y={fy as number}
          size={13 + (i % 3) * 3}
          seed={20 + i}
          tone={i % 2 ? 'pink' : 'white'}
        />
      ))}
      <Leaf x={30} y={300} len={120} width={34} rotate={-40} seed={14} fill="#7a9468" />
      <Leaf x={226} y={300} len={110} width={32} rotate={44} seed={15} fill="#7a9468" />
      {/* big brass-pot plant on a low carved stool (left) */}
      <Stool x={122} y={340} w={66} h={46} />
      <PottedPlant x={122} y={292} s={2.1} pot="brass" bloomTone="pink" seed={4} tall={86} />
      {/* tall carved stool + brass elephant (centre) */}
      <Stool x={268} y={346} w={58} h={132} top="tall" />
      <BrassElephant x={268} y={212} s={2.3} />
      {/* urli of roses on a small stool */}
      <Stool x={372} y={346} w={54} h={56} />
      <Urli x={372} y={290} w={78} seed={5} />
      {/* terracotta vase with pink blooms (right) + tall brass lamp */}
      <PottedPlant x={444} y={346} s={1.7} pot="terracotta" bloomTone="blush" seed={6} tall={70} />
      <BrassLamp x={502} y={346} s={2} />
      {/* ground: dense hydrangea mounds + roses + marigolds */}
      <Hydrangea x={74} y={348} w={250} h={78} seed={7} />
      <Hydrangea x={330} y={350} w={200} h={46} seed={8} />
      <Rose x={196} y={330} size={26} seed={9} tone="pink" />
      <Rose x={338} y={338} size={18} seed={16} tone="crimson" />
      <Marigold x={410} y={340} size={16} seed={10} color="#F2A51F" />
      <Blossom x={228} y={344} size={12} seed={11} tone="white" />
      <Blossom x={160} y={346} size={11} seed={12} tone="pink" />
    </g>
  )
}

/** Pre-rendered still life for the Venue section (decor.stillLife). Transparent, fades softly at the top. */
export function StillLife() {
  const id = useUid('sl')
  const { w, h } = STILL_LIFE
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${w} ${h}`} width={w} height={h}>
      <defs>
        <WatercolorDefs id={id} width={w} height={h} scale={2.2} freq={0.05} seed={43} />
        <linearGradient id={`${id}fade`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".1" stopColor="#fff" stopOpacity="1" />
          <stop offset=".9" stopColor="#fff" stopOpacity="1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={`${id}m`}>
          <rect width={w} height={h} fill={`url(#${id}fade)`} />
        </mask>
      </defs>
      <g mask={`url(#${id}m)`}>
        <g filter={`url(#${id}-edge)`}>
          <StillLifeGroup />
        </g>
      </g>
    </svg>
  )
}
