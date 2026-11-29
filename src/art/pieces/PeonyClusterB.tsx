import { Leaf, PeonyBud, PeonySide, Sprig, WatercolorDefs, useUid } from '../primitives'

export const PEONY_B = { w: 500, h: 550 } // × 2 = 1000×1100

/**
 * Bottom-right cluster (S2 scroll card, S4 family): a big peony low in the corner, a second bloom
 * and a bud rising on a leafy stem up the right edge, gold sprigs fanning to the left.
 */
export function PeonyClusterB() {
  const id = useUid('pb')
  const { w, h } = PEONY_B
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${w} ${h}`} width={w} height={h}>
      <defs>
        <WatercolorDefs id={id} width={w} height={h} scale={2.8} freq={0.045} seed={9} />
      </defs>
      {/* tall stem on the right edge */}
      <path
        d="M470 556C478 470 458 400 462 330C464 290 470 262 474 222"
        fill="none"
        stroke="#4a5a30"
        strokeWidth={3.4}
        strokeLinecap="round"
      />
      <g filter={`url(#${id}-edge)`}>
        <Sprig x={292} y={500} len={150} rotate={-38} seed={11} />
        <Sprig x={316} y={522} len={116} rotate={-14} seed={12} />
        <Sprig x={250} y={540} len={104} rotate={-62} seed={13} />
        <Sprig x={360} y={470} len={90} rotate={-4} seed={14} />
        {/* leaves along the stem + around the big bloom */}
        <Leaf x={468} y={470} len={92} width={32} rotate={-52} seed={15} fill="#6f8a62" />
        <Leaf x={466} y={398} len={84} width={30} rotate={48} seed={16} fill="#6f8a62" />
        <Leaf x={464} y={330} len={78} width={28} rotate={-44} seed={17} fill="#6f8a62" />
        <Leaf x={196} y={520} len={96} width={34} rotate={-78} seed={18} fill="#6f8a62" />
        <Leaf x={380} y={520} len={90} width={34} rotate={64} seed={19} fill="#7b9470" />
        <PeonyBud x={474} y={226} size={20} rotate={4} seed={21} />
        <PeonySide x={456} y={344} size={86} rotate={8} seed={5} tone="mauve" />
        <PeonySide x={318} y={562} size={128} rotate={-6} seed={8} tone="mauve" />
      </g>
    </svg>
  )
}
