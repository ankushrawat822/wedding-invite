import { Raceme, VineBranch, WatercolorDefs, useUid } from '../primitives'

export const VINE_RIGHT = { w: 260, h: 750 } // × 2 = 520×1500

/**
 * Right-edge vine (S10 venue): a tall stem with olive leaf pairs, tight clusters of pink / white /
 * coral blossoms and long, full pale-yellow laburnum racemes at different heights.
 */
export function LaburnumVine() {
  const id = useUid('lv')
  const { w, h } = VINE_RIGHT
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${w} ${h}`} width={w} height={h}>
      <defs>
        <WatercolorDefs id={id} width={w} height={h} scale={2.6} freq={0.05} seed={19} />
      </defs>
      <g filter={`url(#${id}-edge)`}>
        <Raceme x={176} y={86} length={168} seed={11} scale={2.4} sway={8} />
        <Raceme x={150} y={300} length={190} seed={12} scale={2.6} sway={9} />
        <Raceme x={196} y={480} length={130} seed={13} scale={2.2} sway={6} />
        <VineBranch
          path={[
            [258, -6],
            [196, 170],
            [264, 380],
            [200, 590],
          ]}
          seed={41}
          nodes={15}
          leaf={{ len: 66, width: 22 }}
          blossom={{ size: 15 }}
          stem={{ width: 3 }}
        />
        <VineBranch
          path={[
            [200, 590],
            [186, 640],
            [232, 676],
            [224, 712],
          ]}
          seed={42}
          nodes={5}
          leaf={{ len: 60, width: 20 }}
          blossom={{ size: 14 }}
          stem={{ width: 2.6 }}
        />
        <VineBranch
          path={[
            [238, 70],
            [200, 96],
            [180, 90],
            [150, 70],
          ]}
          seed={43}
          nodes={4}
          leaf={{ len: 48, width: 17 }}
          blossom={{ size: 12 }}
          stem={{ width: 2 }}
        />
        <VineBranch
          path={[
            [232, 290],
            [196, 306],
            [168, 304],
            [146, 296],
          ]}
          seed={44}
          nodes={4}
          leaf={{ len: 48, width: 17 }}
          blossom={{ size: 12 }}
          stem={{ width: 2 }}
        />
      </g>
    </svg>
  )
}
