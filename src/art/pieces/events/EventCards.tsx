import { Blossom, Leaf, Marigold, Rose, Sprig, VineBranch } from '../../primitives'
import {
  BeadStrand,
  EmbroideredUmbrella,
  Gramophone,
  Pomegranate,
  SideTable,
} from '../../primitives/props'
import { BananaLeaf } from '../../primitives/scene'
import { StillLifeGroup } from '../StillLife'
import { EventCardSvg } from './shared'

/*
 * Text-safe zones (design box 540×960), kept EMPTY of art — live HTML text goes here (docs/03 S5):
 *  Mehndi      x 24–340,  y 200–640   (art climbs the right edge + wildflowers bottom-right)
 *  Sangeet     x 200–516, y 190–620   (beads top-left, gramophone bottom-left)
 *  Haldi       x 40–400,  y 180–620   (roses top-right, umbrella + marigolds bottom)
 *  Shubh Vivah x 200–516, y 190–600   (bells top-left, still life across the bottom)
 */

export function EventMehndi({ layer }: { layer?: 'all' | 'bg' | 'art' } = {}) {
  return (
    <EventCardSvg
      seed={51}
      layer={layer}
      washes={[
        { cx: 500, cy: 380, r: 190, color: '#BFD9A0', opacity: 0.45 },
        { cx: 470, cy: 840, r: 170, color: '#D6E6A8', opacity: 0.4 },
      ]}
    >
      {() => (
        <>
          {/* pomegranate branch climbing the right edge */}
          <VineBranch
            path={[
              [470, 972],
              [530, 760],
              [420, 420],
              [486, 30],
            ]}
            seed={61}
            nodes={13}
            leaf={{ len: 62, width: 24 }}
            stem={{ width: 3.2, color: '#5a5a30' }}
          />
          <VineBranch
            path={[
              [480, 700],
              [420, 640],
              [396, 560],
              [418, 500],
            ]}
            seed={62}
            nodes={4}
            leaf={{ len: 48, width: 18 }}
            stem={{ width: 2.2, color: '#5a5a30' }}
          />
          <Sprig x={452} y={140} len={64} rotate={-8} seed={63} color="#9DB08A" />
          <Pomegranate x={462} y={248} r={34} rotate={-8} />
          <Pomegranate x={426} y={560} r={24} rotate={12} />
          <Pomegranate x={494} y={598} r={20} rotate={-20} />
          <Pomegranate x={410} y={470} r={11} rotate={6} />
          <Rose x={528} y={338} size={20} seed={64} tone="crimson" />
          <Rose x={462} y={690} size={40} seed={65} tone="blush" />
          <Rose x={496} y={790} size={52} seed={66} tone="pink" />
          {/* rosebuds at the very top */}
          <Blossom x={452} y={72} size={13} seed={67} tone="coral" />
          <Blossom x={500} y={110} size={11} seed={68} tone="pink" />
          {/* wildflowers + leaves bottom right */}
          <BananaLeaf x={350} y={966} len={120} width={44} rotate={-34} seed={69} tone="mid" />
          <Leaf x={380} y={940} len={80} width={26} rotate={-70} seed={70} fill="#7a9468" />
          <Blossom x={380} y={900} size={14} seed={71} tone="white" />
          <Blossom x={412} y={860} size={12} seed={72} tone="pink" />
          <Blossom x={330} y={930} size={13} seed={73} tone="coral" />
          {[
            [300, 900],
            [350, 870],
            [440, 880],
            [480, 850],
            [320, 960],
            [400, 940],
          ].map(([bx, by], i) => (
            <Blossom
              key={i}
              x={bx as number}
              y={by as number}
              size={12}
              seed={140 + i}
              tone={i % 2 ? 'pink' : 'white'}
            />
          ))}
          <Rose x={440} y={928} size={26} seed={74} tone="yellow" />
        </>
      )}
    </EventCardSvg>
  )
}

export function EventSangeet() {
  return (
    <EventCardSvg
      seed={52}
      washes={[
        { cx: 90, cy: 760, r: 190, color: '#B9B4E6', opacity: 0.4 },
        { cx: 60, cy: 120, r: 160, color: '#E6C7E8', opacity: 0.35 },
        { cx: 200, cy: 930, r: 150, color: '#EAD27A', opacity: 0.35 },
      ]}
    >
      {() => (
        <>
          {/* blossom vine down the left edge */}
          <VineBranch
            path={[
              [-6, -6],
              [60, 200],
              [-10, 460],
              [40, 700],
            ]}
            seed={81}
            nodes={11}
            leaf={{ len: 52, width: 20 }}
            blossom={{ size: 14 }}
            stem={{ width: 2.6 }}
          />
          {/* hanging bead strands */}
          <BeadStrand x={128} y={-4} len={250} />
          <BeadStrand x={186} y={-4} len={168} />
          {/* gramophone on a carved side table */}
          <SideTable x={230} y={948} w={250} h={134} />
          <Gramophone x={238} y={810} s={1.75} />
          {/* flowers around the table */}
          <Leaf x={40} y={930} len={90} width={30} rotate={-26} seed={82} />
          <Leaf x={300} y={940} len={80} width={26} rotate={36} seed={83} fill="#6f8a4b" />
          <Rose x={64} y={880} size={26} seed={84} tone="crimson" />
          <Blossom x={96} y={920} size={14} seed={85} tone="pink" />
          <Blossom x={30} y={840} size={13} seed={86} tone="coral" />
          <Blossom x={296} y={906} size={13} seed={87} tone="pink" />
          <Blossom x={326} y={934} size={11} seed={88} tone="white" />
          <Marigold x={254} y={950} size={13} seed={89} color="#E8B820" />
        </>
      )}
    </EventCardSvg>
  )
}

export function EventHaldi() {
  return (
    <EventCardSvg
      seed={53}
      washes={[
        { cx: 450, cy: 130, r: 180, color: '#F6E08A', opacity: 0.27 },
        { cx: 250, cy: 900, r: 200, color: '#F9E9A0', opacity: 0.24 },
      ]}
    >
      {() => (
        <>
          {/* yellow roses climbing down the top-right */}
          <VineBranch
            path={[
              [470, -8],
              [540, 140],
              [420, 260],
              [492, 420],
            ]}
            seed={91}
            nodes={9}
            leaf={{ len: 54, width: 22 }}
            stem={{ width: 2.8 }}
          />
          <Rose x={452} y={56} size={38} seed={92} tone="yellow" />
          <Rose x={500} y={196} size={34} seed={93} tone="yellow" />
          <Rose x={420} y={286} size={30} seed={94} tone="yellow" />
          <Rose x={496} y={392} size={26} seed={95} tone="yellow" />
          <Blossom x={374} y={146} size={9} seed={96} tone="white" />
          {/* embroidered umbrella + flowers along the bottom */}
          <BananaLeaf x={80} y={966} len={120} width={44} rotate={-24} seed={97} tone="mid" />
          <BananaLeaf x={300} y={968} len={130} width={46} rotate={22} seed={98} tone="light" />
          <EmbroideredUmbrella x={196} y={650} w={310} h={166} rotate={-20} />
          {[
            [60, 900, '#F2A51F'],
            [130, 930, '#E8821E'],
            [210, 905, '#F6C23E'],
            [290, 935, '#D4541E'],
            [360, 900, '#F2A51F'],
            [430, 930, '#F6C23E'],
            [490, 892, '#E8821E'],
            [100, 870, '#F6C23E'],
            [250, 880, '#E8821E'],
            [400, 868, '#F2A51F'],
          ].map(([mx, my, c], i) => (
            <Marigold
              key={i}
              x={mx as number}
              y={my as number}
              size={22 + (i % 3) * 4}
              seed={100 + i}
              color={c as string}
            />
          ))}
          <Blossom x={470} y={820} size={14} seed={120} tone="pink" />
          <Blossom x={500} y={780} size={12} seed={121} tone="pink" />
          <Blossom x={452} y={760} size={11} seed={122} tone="white" />
        </>
      )}
    </EventCardSvg>
  )
}

export function EventShubhVivah() {
  return (
    <EventCardSvg
      seed={54}
      washes={[
        { cx: 90, cy: 200, r: 180, color: '#F2C4CE', opacity: 0.4 },
        { cx: 150, cy: 820, r: 190, color: '#BFE3D6', opacity: 0.4 },
        { cx: 420, cy: 860, r: 170, color: '#EAD9B8', opacity: 0.45 },
      ]}
    >
      {() => (
        <>
          {/* big sage leaves + red blooms top-left */}
          <BananaLeaf x={-10} y={150} len={190} width={60} rotate={32} seed={131} tone="light" />
          <Leaf x={10} y={230} len={120} width={34} rotate={72} seed={132} fill="#7a9468" />
          <Rose x={36} y={200} size={26} seed={133} tone="crimson" />
          <Rose x={20} y={290} size={22} seed={134} tone="crimson" />
          <Blossom x={64} y={340} size={14} seed={135} tone="pink" />
          <Blossom x={30} y={420} size={12} seed={136} tone="coral" />
          {/* hanging brass bell strands */}
          <BeadStrand x={136} y={-4} len={270} />
          <BeadStrand x={196} y={-4} len={172} />
          {/* the shared brass still life across the bottom */}
          <g transform="translate(-60 541) scale(1.2)">
            <StillLifeGroup />
          </g>
        </>
      )}
    </EventCardSvg>
  )
}
