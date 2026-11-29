import { Raceme, Sprig, VineBranch, WatercolorDefs, useUid } from '../primitives'

export const VINE_YELLOW = { w: 300, h: 600 } // × 2 = 600×1200

/**
 * Top-left trailing vine (S4 family): dense olive leaves, clustered pink / coral / white cherry
 * blossoms and fat pale-yellow laburnum racemes hanging from the branch ends.
 */
export function BlossomVineYellow() {
  const id = useUid('vy')
  const { w, h } = VINE_YELLOW
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${w} ${h}`} width={w} height={h}>
      <defs>
        <WatercolorDefs id={id} width={w} height={h} scale={2.6} freq={0.05} seed={17} />
      </defs>
      <g filter={`url(#${id}-edge)`}>
        {/* racemes first so the foliage overlaps their tops */}
        <Raceme x={176} y={30} length={176} seed={11} scale={2.5} sway={7} />
        <Raceme x={132} y={330} length={150} seed={12} scale={2.2} sway={6} />
        <Raceme x={100} y={96} length={104} seed={13} scale={2} sway={5} />
        <VineBranch
          path={[
            [-4, -6],
            [58, 120],
            [-6, 340],
            [48, 580],
          ]}
          seed={31}
          nodes={13}
          leaf={{ len: 62, width: 24 }}
          blossom={{ size: 15 }}
          stem={{ width: 3 }}
        />
        <VineBranch
          path={[
            [18, 40],
            [90, 84],
            [150, 66],
            [178, 26],
          ]}
          seed={32}
          nodes={6}
          leaf={{ len: 52, width: 20 }}
          blossom={{ size: 13 }}
          stem={{ width: 2.2 }}
        />
        <VineBranch
          path={[
            [34, 196],
            [86, 220],
            [104, 276],
            [132, 332],
          ]}
          seed={33}
          nodes={5}
          leaf={{ len: 48, width: 18 }}
          blossom={{ size: 12 }}
          stem={{ width: 2 }}
        />
        <Sprig x={28} y={430} len={70} rotate={104} seed={34} />
      </g>
    </svg>
  )
}
