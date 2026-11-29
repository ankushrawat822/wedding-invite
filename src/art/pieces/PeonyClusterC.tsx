import { Leaf, PeonyBud, PeonySide, Rose, Sprig, WatercolorDefs, useUid } from '../primitives'

export const PEONY_C = { w: 350, h: 500 } // × 2 = 700×1000

/** Left-edge vertical arrangement (S9 RSVP): soft blush peonies, rose and bud with sage leaves. */
export function PeonyClusterC() {
  const id = useUid('pc')
  const { w, h } = PEONY_C
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${w} ${h}`} width={w} height={h}>
      <defs>
        <WatercolorDefs id={id} width={w} height={h} scale={2.8} freq={0.045} seed={13} />
      </defs>
      <path
        d="M26 44C34 120 4 260 30 380C40 430 30 470 24 504"
        fill="none"
        stroke="#5c6e3e"
        strokeWidth={3.4}
        strokeLinecap="round"
      />
      <g filter={`url(#${id}-edge)`}>
        <Sprig x={34} y={130} len={110} rotate={74} seed={21} />
        <Sprig x={30} y={330} len={96} rotate={104} seed={22} />
        <Leaf x={14} y={80} len={86} width={30} rotate={92} seed={23} fill="#8aa56a" />
        <Leaf x={22} y={250} len={96} width={34} rotate={66} seed={24} fill="#7f9b60" />
        <Leaf x={26} y={330} len={88} width={30} rotate={118} seed={25} fill="#8aa56a" />
        <Leaf x={22} y={448} len={84} width={30} rotate={98} seed={26} fill="#7f9b60" />
        <PeonyBud x={30} y={66} size={21} rotate={96} seed={27} tone="blush" />
        <Rose x={118} y={296} size={30} seed={28} tone="pink" rotate={20} />
        <PeonySide x={6} y={196} size={104} rotate={84} seed={31} tone="blush" />
        <PeonySide x={10} y={392} size={112} rotate={96} seed={32} tone="mauve" />
      </g>
    </svg>
  )
}
