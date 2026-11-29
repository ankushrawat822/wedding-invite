import {
  Leaf,
  ParrotFeather,
  PeonyBud,
  PeonySide,
  Sprig,
  WatercolorDefs,
  useUid,
} from '../primitives'

export const PEONY_A = { w: 450, h: 350 } // × 2 = 900×700

/**
 * Top-left corner cluster (S2 scroll card, S7 wishes): two large side-view peonies bleeding off the
 * corner, a long parrot-feather plume and gold-olive sprigs flowing diagonally down-right.
 */
export function PeonyClusterA() {
  const id = useUid('pa')
  const { w, h } = PEONY_A
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${w} ${h}`} width={w} height={h}>
      <defs>
        <WatercolorDefs id={id} width={w} height={h} scale={2.8} freq={0.045} seed={5} />
      </defs>
      <g filter={`url(#${id}-edge)`}>
        {/* gold sprigs flowing down-right, rooted under the peonies */}
        <Sprig x={120} y={118} len={136} rotate={128} seed={1} />
        <Sprig x={96} y={140} len={112} rotate={154} seed={2} />
        <Sprig x={176} y={92} len={96} rotate={106} seed={3} />
        <Sprig x={80} y={160} len={84} rotate={188} seed={4} />
        {/* leaves tucked behind the blooms */}
        <Leaf x={70} y={118} len={96} width={36} rotate={198} seed={5} />
        <Leaf x={190} y={70} len={84} width={32} rotate={126} seed={6} />
        <Leaf x={30} y={168} len={78} width={30} rotate={170} seed={7} fill="#6f8a4b" />
        <Leaf x={150} y={110} len={64} width={26} rotate={150} seed={8} fill="#6f8a4b" />
        <PeonyBud x={104} y={150} size={19} rotate={152} seed={4} />
        {/* peonies */}
        <PeonySide x={26} y={30} size={132} rotate={126} seed={3} tone="mauve" />
        <PeonySide x={204} y={-4} size={104} rotate={158} seed={7} tone="mauve" />
        {/* hanging parrot-feather plume, rooted at the second bloom */}
        <ParrotFeather x={312} y={40} len={176} rotate={172} curve={0.16} seed={9} />
      </g>
    </svg>
  )
}
