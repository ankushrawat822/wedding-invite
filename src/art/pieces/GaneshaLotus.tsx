import { PetalGradient, WatercolorDefs, useUid } from '../primitives/defs'
import { ring } from '../primitives/flowers'
import { rng } from '../primitives/rng'
import {
  Arms,
  Crown,
  Ears,
  Face,
  GaneshaDefs,
  Halo,
  Jewelry,
  Lap,
  Torso,
  Trunk,
} from './ganesha/parts'

export const GANESHA = { w: 450, h: 450 } // × 2 = 900×900

/**
 * Lord Ganesha seated in padmasana on a pink lotus — gentle and reverent, traditional iconography:
 * four arms (goad, noose, abhaya blessing palm, modak), jewelled tiered crown, green prabhavali halo,
 * large ears, trunk curling to his left, whole + broken tusk, sacred thread, dhoti.
 * Pre-rendered to public/art/ganesha-lotus.webp (original art; not traced from the reference).
 */
export function GaneshaLotus() {
  const id = useUid('gn')
  const { w, h } = GANESHA
  const r = rng(77)
  const rim = '#8E2A66'
  const hatch = { color: '#8E2A66', count: 7, opacity: 0.32 }
  const lotus = (len: number, width: number) => ({
    len,
    width,
    round: 0.35,
    tip: 0.8,
    ruffle: 0.2,
    cup: 0.12,
  })
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${w} ${h}`} width={w} height={h}>
      <defs>
        <WatercolorDefs id={id} width={w} height={h} scale={1.8} freq={0.05} seed={21} />
        <GaneshaDefs id={id} />
        <PetalGradient id={`${id}back`} base="#7A1F58" mid="#B8428C" tip="#DE72AE" />
        <PetalGradient id={`${id}mid`} base="#A02A78" mid="#D2559F" tip="#EE8FC0" />
        <PetalGradient id={`${id}front`} base="#B8337F" mid="#E066AC" tip="#F6AACF" />
      </defs>
      <g filter={`url(#${id}-edge)`}>
        {/* big layered lotus behind + beside him */}
        <g transform="translate(225 410)">
          {ring({
            r,
            count: 2,
            startDeg: 0,
            angles: [-93, 93],
            n: 14,
            jitterDeg: 3,
            spec: lotus(92, 54),
            fill: `url(#${id}back)`,
            rim,
            rimOpacity: 0.6,
            hatch,
          })}
          {ring({
            r,
            count: 10,
            startDeg: 0,
            angles: [-86, -66, -46, -26, -8, 8, 26, 46, 66, 86],
            n: 14,
            jitterDeg: 3,
            spec: lotus(150, 66),
            fill: `url(#${id}back)`,
            rim,
            rimOpacity: 0.6,
            hatch,
          })}
          {ring({
            r,
            count: 7,
            startDeg: 0,
            angles: [-70, -47, -23, 0, 23, 47, 70],
            n: 14,
            jitterDeg: 3,
            spec: lotus(126, 66),
            fill: `url(#${id}mid)`,
            rim,
            rimOpacity: 0.6,
            hatch,
          })}
        </g>
        {/* Ganesha, seated smaller on top */}
        <g transform="translate(225 372) scale(.84) translate(-225 -372)">
          <Halo id={id} />
          <Ears id={id} />
          <Arms id={id} />
          <Torso id={id} />
          <Lap id={id} />
          <Jewelry id={id} />
          <Face id={id} />
          <Trunk id={id} />
          <Crown id={id} />
        </g>
        {/* front petals so he sits *in* the flower */}
        <g transform="translate(225 410)">
          {ring({
            r,
            count: 5,
            startDeg: 0,
            angles: [-52, -26, 0, 26, 52],
            n: 14,
            jitterDeg: 2,
            spec: lotus(100, 66),
            fill: `url(#${id}front)`,
            rim,
            rimOpacity: 0.6,
            hatch,
          })}
        </g>
      </g>
    </svg>
  )
}
