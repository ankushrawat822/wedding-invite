import type { ReactElement } from 'react'
import { useUid } from './defs'
import { f, type Pt } from './geometry'
import { rng } from './rng'

/**
 * Indian peafowl (peacock). Local space: body centre (0,0), faces LEFT; `tailAngle` (deg, 0 = +x) sets where the
 * train sweeps. Teardrop body with a bulging teal breast, S-curved neck, small crested head, folded bronze wing,
 * and a long train of eyed feathers fanning from the rump.
 */
export function Peacock({
  x,
  y,
  s = 1,
  flip = false,
  tailAngle = 20,
  tailLen = 120,
  legs = true,
  seed = 1,
}: {
  x: number
  y: number
  s?: number
  flip?: boolean
  tailAngle?: number
  tailLen?: number
  legs?: boolean
  seed?: number | string
}) {
  const id = useUid('pk')
  const r = rng(seed)
  const feathers: ReactElement[] = []
  const eyes: ReactElement[] = []
  const rim: Pt[] = []
  const N = 17
  for (let k = 0; k < N; k++) {
    const t = k / (N - 1)
    const ang = ((tailAngle + (t - 0.5) * 84) * Math.PI) / 180
    const L = tailLen * (0.8 + 0.2 * Math.sin(Math.PI * t) + r.range(-0.04, 0.04))
    const ex = 30 + Math.cos(ang) * L
    const ey = 4 + Math.sin(ang) * L
    const cx = 30 + Math.cos(ang) * L * 0.5
    const cy = 4 + Math.sin(ang) * L * 0.5 - 7
    rim.push([ex, ey])
    feathers.push(
      <path
        key={`f${k}`}
        d={`M30 4Q${f(cx)} ${f(cy)} ${f(ex)} ${f(ey)}`}
        stroke={k % 2 ? '#5f8a3e' : '#86a644'}
        strokeWidth={1.2}
        fill="none"
        opacity={0.95}
      />,
      <path
        key={`h${k}`}
        d={`M30 4Q${f(cx)} ${f(cy)} ${f(ex)} ${f(ey)}`}
        stroke="#b7cf7a"
        strokeWidth={4.5}
        fill="none"
        opacity={0.18}
      />,
      <path
        key={`t${k}`}
        d={`M30 4Q${f(cx)} ${f(cy)} ${f(ex)} ${f(ey)}`}
        stroke="#14606E"
        strokeWidth={0.8}
        fill="none"
        opacity={0.55}
        transform="translate(1.8 1.2)"
      />,
      <path
        key={`g${k}`}
        d={`M30 4Q${f(cx)} ${f(cy)} ${f(ex)} ${f(ey)}`}
        stroke="#C9A040"
        strokeWidth={0.7}
        fill="none"
        opacity={0.6}
        transform="translate(-1.8 -1)"
      />,
    )
    const deg = (ang * 180) / Math.PI + 90
    eyes.push(
      <g key={`e${k}`} transform={`translate(${f(ex)} ${f(ey)}) rotate(${f(deg)})`}>
        <ellipse rx={6.4} ry={8.8} fill="#C9A040" />
        <ellipse rx={5.2} ry={7.3} fill="#2E6FA6" />
        <ellipse rx={3.6} ry={5.2} fill="#3AA7A0" />
        <ellipse rx={2.2} ry={3.2} fill="#E0B44A" />
        <ellipse rx={1.1} ry={1.7} fill="#1F3F7A" />
      </g>,
    )
  }
  const fan = `M30 4${rim.map((p) => `L${f(p[0])} ${f(p[1])}`).join('')}Z`
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <defs>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3AB6BE" />
          <stop offset=".5" stopColor="#1B8A9A" />
          <stop offset="1" stopColor="#14606E" />
        </linearGradient>
        <linearGradient id={`${id}w`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#B89A44" />
          <stop offset=".5" stopColor="#7E8F3A" />
          <stop offset="1" stopColor="#3E6F4A" />
        </linearGradient>
      </defs>
      <path d={fan} fill="#6fa56b" opacity={0.2} />
      {feathers}
      {eyes}
      {legs && (
        <path
          d="M-2 16L-4 38M7 15L8 38M-4 38l-6 3M8 38l6 3"
          stroke="#6b4a2a"
          strokeWidth={1.6}
          strokeLinecap="round"
          fill="none"
        />
      )}
      {/* teardrop body: full breast at the front, tapering to the rump */}
      <path
        d="M-27 -10C-37 4 -28 20 -6 20C14 20 28 11 36 3C22 -9 -6 -19 -27 -10Z"
        fill={`url(#${id}b)`}
        stroke="#0f4752"
        strokeWidth={0.9}
        strokeOpacity={0.6}
        strokeLinejoin="round"
      />
      <path
        d="M-26 -2C-30 8 -22 16 -8 17"
        fill="none"
        stroke="#7fe0dc"
        strokeWidth={2}
        strokeLinecap="round"
        opacity={0.45}
      />
      {/* folded wing: pointed leaf along the back, barred + green-edged */}
      <path
        d="M-14 -9C-2 -17 18 -13 34 3C18 7 0 6 -14 -9Z"
        fill={`url(#${id}w)`}
        stroke="#4a5a22"
        strokeWidth={0.8}
        strokeOpacity={0.7}
        strokeLinejoin="round"
      />
      <path
        d="M-8 -9Q6 -12 20 -6M-4 -5Q10 -7 24 -1M0 -1Q12 -2 28 2"
        stroke="#3a3a14"
        strokeWidth={0.7}
        fill="none"
        opacity={0.5}
      />
      {/* S-curved neck */}
      <path
        d="M-24 -6C-34 -14 -30 -26 -35 -34C-38 -40 -36 -44 -34 -47"
        stroke={`url(#${id}b)`}
        strokeWidth={9}
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M-24 -6C-34 -14 -30 -26 -35 -34"
        stroke="#7fe0dc"
        strokeWidth={1.8}
        strokeLinecap="round"
        fill="none"
        opacity={0.4}
        transform="translate(2.6 0)"
      />
      {/* head */}
      <circle cx={-35} cy={-49} r={5.6} fill="#1B8A9A" stroke="#0f4752" strokeWidth={0.6} />
      <ellipse cx={-37} cy={-48} rx={2.3} ry={3.2} fill="#F4F0E0" />
      <circle cx={-37.5} cy={-49.5} r={1} fill="#1a1a1a" />
      <path d="M-40.5 -48.5L-47 -46L-40.5 -44.5Z" fill="#9a7a42" />
      <g stroke="#2a7a60" strokeWidth={0.9} fill="none" strokeLinecap="round">
        <path d="M-33 -54Q-34 -60 -36 -64M-31 -54Q-30 -61 -29 -65M-35 -54Q-39 -58 -41 -61" />
      </g>
      <g fill="#2E8F9A">
        <circle cx={-36} cy={-64.5} r={1.5} />
        <circle cx={-29} cy={-65.5} r={1.5} />
        <circle cx={-41} cy={-61.5} r={1.4} />
      </g>
    </g>
  )
}
