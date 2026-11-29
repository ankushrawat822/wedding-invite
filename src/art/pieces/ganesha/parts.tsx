import type { ReactElement } from 'react'
import { f, xf } from '../../primitives/geometry'

/** Original traditional-iconography Ganesha parts (design canvas 450×450, centre x = 225). */
export const C = {
  skin: '#F4B596',
  skinHi: '#FCD9C2',
  skinLo: '#DB8F6C',
  skinEdge: '#B8704C',
  earEdge: '#9C3F72',
  gold: '#D9AE4A',
  goldDark: '#8C6A22',
  goldHi: '#F6E2A8',
  green: '#5E8A42',
  greenDark: '#3E6630',
  greenLight: '#86B061',
  red: '#C8324F',
  ivory: '#FAF3DF',
  ink: '#4a2a1c',
}

export function GaneshaDefs({ id }: { id: string }) {
  return (
    <>
      <radialGradient id={`${id}skin`} cx=".4" cy=".32" r=".85">
        <stop offset="0" stopColor={C.skinHi} />
        <stop offset=".5" stopColor={C.skin} />
        <stop offset="1" stopColor={C.skinLo} />
      </radialGradient>
      <linearGradient id={`${id}ear`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#F4A0C6" />
        <stop offset="1" stopColor="#DC639F" />
      </linearGradient>
      <linearGradient id={`${id}gold`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={C.goldHi} />
        <stop offset=".5" stopColor={C.gold} />
        <stop offset="1" stopColor={C.goldDark} />
      </linearGradient>
      <linearGradient id={`${id}green`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={C.greenLight} />
        <stop offset=".55" stopColor={C.green} />
        <stop offset="1" stopColor={C.greenDark} />
      </linearGradient>
      <radialGradient id={`${id}halo`} cx=".5" cy=".5" r=".5">
        <stop offset="0" stopColor="#D4E2B0" />
        <stop offset=".7" stopColor="#ABC088" />
        <stop offset="1" stopColor="#7E9A5A" />
      </radialGradient>
      <linearGradient id={`${id}modak`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#F6C25A" />
        <stop offset="1" stopColor="#D9822A" />
      </linearGradient>
    </>
  )
}

const mirror = (children: ReactElement | ReactElement[]) => (
  <g transform="translate(450 0) scale(-1 1)">{children}</g>
)

/** Green prabhavali (halo) with a gold rim and embroidered dotted rings behind head + crown. */
export function Halo({ id }: { id: string }) {
  return (
    <g>
      <circle cx={225} cy={86} r={92} fill={`url(#${id}halo)`} opacity={0.92} />
      <circle cx={225} cy={86} r={92} fill="none" stroke={`url(#${id}gold)`} strokeWidth={2.8} />
      <circle
        cx={225}
        cy={86}
        r={83}
        fill="none"
        stroke={C.gold}
        strokeWidth={2.2}
        strokeDasharray="0.01 5.4"
        strokeLinecap="round"
      />
      <circle
        cx={225}
        cy={86}
        r={74}
        fill="none"
        stroke={C.goldDark}
        strokeWidth={0.8}
        strokeOpacity={0.5}
      />
    </g>
  )
}

const earPath = 'M193 84C160 38 98 62 102 122C105 166 152 176 190 134Z'
const earInner = 'M188 90C162 56 120 72 122 118C124 150 156 156 184 126Z'

export function Ears({ id }: { id: string }) {
  const one = (
    <g transform="translate(193 92) scale(.82) translate(-193 -92)">
      <path
        d={earPath}
        fill={`url(#${id}ear)`}
        stroke={C.earEdge}
        strokeWidth={1.6}
        strokeOpacity={0.85}
        strokeLinejoin="round"
      />
      <path d={earInner} fill="#B8407F" opacity={0.55} />
      <path
        d="M186 96C160 70 130 84 130 116M184 112C164 98 144 108 142 128M180 124C168 118 156 124 154 134"
        fill="none"
        stroke="#7e2a58"
        strokeWidth={0.9}
        strokeOpacity={0.55}
        strokeLinecap="round"
      />
      <path
        d={earPath}
        fill="none"
        stroke={C.gold}
        strokeWidth={1.8}
        strokeDasharray="0.01 4"
        strokeLinecap="round"
        transform="translate(2 1) scale(.985)"
      />
    </g>
  )
  return (
    <g>
      {one}
      {mirror(one)}
    </g>
  )
}

/** Tall tiered crown (mukut): jewelled band, green dome with gold stripes, upper tier, finial, pearl strands. */
export function Crown({ id }: { id: string }) {
  const jewels = [196, 207, 218, 225, 232, 243, 254].map((x, i) => (
    <circle
      key={x}
      cx={x}
      cy={f(66 - Math.abs(x - 225) * 0.06)}
      r={i === 3 ? 3.2 : 2.3}
      fill={i % 2 ? C.red : '#2F8F6A'}
      stroke={C.goldDark}
      strokeWidth={0.5}
    />
  ))
  return (
    <g transform="translate(225 72) scale(1.22) translate(-225 -72)">
      <path
        d="M190 62C186 26 264 26 260 62Z"
        fill={`url(#${id}green)`}
        stroke={C.goldDark}
        strokeWidth={0.9}
      />
      <path
        d="M200 58C198 38 202 30 208 28M212 58C211 38 214 28 218 26M225 58C225 38 225 28 225 25M238 58C239 38 236 28 232 26M250 58C252 38 248 30 242 28"
        fill="none"
        stroke={C.gold}
        strokeWidth={1.6}
        strokeLinecap="round"
        opacity={0.9}
      />
      <path
        d="M205 34C203 12 247 12 245 34Z"
        fill={`url(#${id}gold)`}
        stroke={C.goldDark}
        strokeWidth={0.8}
      />
      <path d="M225 14V4" stroke={C.goldDark} strokeWidth={1.4} strokeLinecap="round" />
      <circle cx={225} cy={4} r={3.6} fill={C.red} stroke={C.goldDark} strokeWidth={0.8} />
      <path
        d="M185 70Q225 54 265 70L263 80Q225 66 187 80Z"
        fill={`url(#${id}gold)`}
        stroke={C.goldDark}
        strokeWidth={0.9}
      />
      {jewels}
      <path
        d="M186 80Q178 98 182 120M264 80Q272 98 268 120"
        fill="none"
        stroke="#F4EEDC"
        strokeWidth={2.2}
        strokeDasharray="0.01 5"
        strokeLinecap="round"
      />
    </g>
  )
}

/** Serene downcast eyes, brows, ash lines + kumkum tilak, soft cheeks. */
export function Face({ id }: { id: string }) {
  return (
    <g>
      <ellipse
        cx={225}
        cy={98}
        rx={47}
        ry={44}
        fill={`url(#${id}skin)`}
        stroke={C.skinEdge}
        strokeWidth={1}
        strokeOpacity={0.5}
      />
      <ellipse cx={196} cy={113} rx={11} ry={7} fill="#F08F86" opacity={0.3} />
      <ellipse cx={254} cy={113} rx={11} ry={7} fill="#F08F86" opacity={0.3} />
      <path
        d="M210 70H240M211 75H239M213 80H237"
        stroke="#FFF6E2"
        strokeWidth={1.8}
        strokeLinecap="round"
        opacity={0.95}
      />
      <circle cx={225} cy={86} r={3.5} fill={C.red} />
      <path
        d="M195 90Q206 82 217 89M233 89Q244 82 255 90"
        fill="none"
        stroke={C.ink}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
      <path
        d="M197 95Q207 103 217 95"
        fill="none"
        stroke={C.ink}
        strokeWidth={2.1}
        strokeLinecap="round"
      />
      <path
        d="M233 95Q243 103 253 95"
        fill="none"
        stroke={C.ink}
        strokeWidth={2.1}
        strokeLinecap="round"
      />
      <path
        d="M199 98l-2 3M205 100l-1 3M212 100l1 3M215 98l2 3M235 98l-2 3M241 100l-1 3M248 100l1 3M253 98l2 3"
        stroke={C.ink}
        strokeWidth={0.8}
        strokeLinecap="round"
        opacity={0.7}
      />
    </g>
  )
}

/** Slim trunk curling softly to the viewer's right, with ridges; plus the whole and broken tusks. */
export function Trunk({ id }: { id: string }) {
  const ridges = [
    'M213 122Q223 126 234 121',
    'M211 138Q221 142 232 137',
    'M211 153Q221 157 231 152',
    'M216 167Q226 172 236 166',
    'M228 179Q238 184 248 178',
    'M244 186Q252 187 258 182',
  ]
  return (
    <g>
      <path
        d="M205 120C198 125 195 131 197 137L200 134L202 140L205 133L208 138C210 132 211 127 214 124Z"
        fill={C.ivory}
        stroke="#C8B890"
        strokeWidth={0.8}
      />
      <path
        d="M245 120C254 126 259 138 256 153C252 140 247 131 240 126Z"
        fill={C.ivory}
        stroke="#C8B890"
        strokeWidth={0.8}
      />
      <path
        d="M214 106C208 132 208 156 222 174C236 192 258 190 262 172C263 166 258 163 253 166C252 176 242 178 236 170C226 158 230 132 236 106Z"
        fill={`url(#${id}skin)`}
        stroke={C.skinEdge}
        strokeWidth={1.2}
        strokeOpacity={0.7}
        strokeLinejoin="round"
      />
      <g
        fill="none"
        stroke={C.skinEdge}
        strokeWidth={0.9}
        strokeOpacity={0.55}
        strokeLinecap="round"
      >
        {ridges.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <path
        d="M217 112C212 138 213 160 226 176"
        fill="none"
        stroke={C.skinHi}
        strokeWidth={2.2}
        strokeOpacity={0.5}
        strokeLinecap="round"
      />
    </g>
  )
}

/** Thin armlet / bracelet band: a short dash along the arm path with butt caps. */
const band = (d: string, at: number, id: string) => (
  <path
    d={d}
    fill="none"
    stroke={`url(#${id}gold)`}
    strokeWidth={25}
    strokeDasharray="4.5 400"
    strokeDashoffset={-at}
    strokeLinecap="butt"
  />
)

const armD = {
  upper: 'M184 172C150 182 120 160 104 124',
  lower: 'M178 208C146 216 124 234 114 262',
}

function Arm({ d, id, bands }: { d: string; id: string; bands: number[] }) {
  return (
    <g strokeLinecap="round" fill="none">
      <path d={d} stroke={C.skinEdge} strokeWidth={27} strokeOpacity={0.85} />
      <path d={d} stroke={`url(#${id}skin)`} strokeWidth={24} />
      {bands.map((b) => (
        <g key={b}>{band(d, b, id)}</g>
      ))}
    </g>
  )
}

function Fist({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  return (
    <g transform={xf(x, y, rot, 1.2)}>
      <ellipse
        rx={13}
        ry={12}
        fill={C.skin}
        stroke={C.skinEdge}
        strokeWidth={1}
        strokeOpacity={0.7}
      />
      <path
        d="M-9 -2Q0 3 9 -2M-9 3Q0 8 9 3"
        fill="none"
        stroke={C.skinEdge}
        strokeWidth={0.9}
        strokeOpacity={0.6}
        strokeLinecap="round"
      />
      <ellipse
        cx={-9}
        cy={-4}
        rx={4}
        ry={6}
        fill={C.skin}
        stroke={C.skinEdge}
        strokeWidth={0.8}
        strokeOpacity={0.6}
      />
    </g>
  )
}

/** Abhaya mudra — raised palm facing the viewer, fingers up, red palm mark. */
function BlessingHand({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  const fingers: [number, number, number][] = [
    [-11, 25, -8],
    [-4, 29, -2],
    [3, 27, 3],
    [10, 21, 9],
  ]
  return (
    <g transform={xf(x, y, rot, 1.2)}>
      {fingers.map(([fx, h, a]) => (
        <rect
          key={fx}
          x={fx - 3.4}
          y={-h - 8}
          width={6.8}
          height={h + 4}
          rx={3.4}
          fill={C.skin}
          stroke={C.skinEdge}
          strokeWidth={0.8}
          strokeOpacity={0.7}
          transform={`rotate(${a} ${fx} -8)`}
        />
      ))}
      <ellipse
        rx={15}
        ry={17}
        fill={C.skin}
        stroke={C.skinEdge}
        strokeWidth={1}
        strokeOpacity={0.7}
      />
      <rect
        x={-20}
        y={-6}
        width={8}
        height={20}
        rx={4}
        fill={C.skin}
        stroke={C.skinEdge}
        strokeWidth={0.8}
        strokeOpacity={0.7}
        transform="rotate(-38 -16 4)"
      />
      <circle r={5} cy={1} fill="none" stroke={C.red} strokeWidth={1.4} />
      <circle r={2} cy={1} fill={C.red} />
    </g>
  )
}

function Modak({ x, y, id }: { x: number; y: number; id: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(1.15)`}>
      <path
        d="M0 -26C4 -20 4 -14 9 -10C16 -4 14 8 0 10C-14 8 -16 -4 -9 -10C-4 -14 -4 -20 0 -26Z"
        fill={`url(#${id}modak)`}
        stroke="#9A5A18"
        strokeWidth={1}
        strokeOpacity={0.7}
      />
      <path
        d="M-8 -8Q0 -4 8 -8M-10 0Q0 5 10 0M-6 -16Q0 -12 6 -16"
        fill="none"
        stroke="#9A5A18"
        strokeWidth={0.8}
        strokeOpacity={0.6}
      />
      <circle cx={0} cy={-27} r={2} fill="#E8B04A" />
    </g>
  )
}

/** Four arms: upper goad + noose, lower blessing palm + modak. Drawn before the torso so the shoulders overlap. */
export function Arms({ id }: { id: string }) {
  const left = (
    <g>
      <Arm d={armD.upper} id={id} bands={[40, 8]} />
      <Arm d={armD.lower} id={id} bands={[46, 8]} />
    </g>
  )
  return (
    <g>
      {left}
      {mirror(left)}
      {/* upper-left: goad (ankusha) */}
      <g>
        <path d="M100 152V66" stroke="#C9A040" strokeWidth={3.8} strokeLinecap="round" />
        <path
          d="M100 74Q124 66 118 44Q107 56 100 62Z"
          fill={`url(#${id}gold)`}
          stroke={C.goldDark}
          strokeWidth={0.8}
        />
        <Fist x={104} y={124} rot={-14} />
      </g>
      {/* upper-right: noose (pasha) */}
      <g>
        <ellipse cx={346} cy={90} rx={12} ry={17} fill="none" stroke="#8a5a2a" strokeWidth={2.6} />
        <ellipse
          cx={346}
          cy={90}
          rx={12}
          ry={17}
          fill="none"
          stroke="#C8A56A"
          strokeWidth={0.9}
          strokeDasharray="2 2.4"
        />
        <path d="M346 106V120" stroke="#8a5a2a" strokeWidth={2.6} strokeLinecap="round" />
        <Fist x={346} y={124} rot={14} />
      </g>
      <BlessingHand x={114} y={258} rot={-6} />
      {/* lower-right: open palm offering a modak */}
      <g>
        <ellipse
          cx={336}
          cy={268}
          rx={22}
          ry={10}
          fill={C.skin}
          stroke={C.skinEdge}
          strokeWidth={1}
          strokeOpacity={0.7}
        />
        <Modak x={336} y={262} id={id} />
        {[-13, -4, 5, 14].map((fx) => (
          <ellipse
            key={fx}
            cx={336 + fx}
            cy={275}
            rx={4.4}
            ry={7}
            fill={C.skin}
            stroke={C.skinEdge}
            strokeWidth={0.8}
            strokeOpacity={0.7}
          />
        ))}
      </g>
    </g>
  )
}

export function Torso({ id }: { id: string }) {
  return (
    <g>
      <path
        d="M168 152C190 138 260 138 282 152L294 204C302 252 282 304 225 312C168 304 148 252 156 204Z"
        fill={`url(#${id}skin)`}
        stroke={C.skinEdge}
        strokeWidth={1.2}
        strokeOpacity={0.7}
      />
      <ellipse
        cx={225}
        cy={240}
        rx={64}
        ry={66}
        fill="none"
        stroke={C.skinLo}
        strokeWidth={1}
        strokeOpacity={0.4}
      />
      <path
        d="M219 244Q225 250 231 244"
        fill="none"
        stroke={C.skinEdge}
        strokeWidth={1.2}
        strokeLinecap="round"
      />
    </g>
  )
}

/** Green dhoti with gold border + dot pattern, knees, and one foot sole forward (padmasana). */
export function Lap({ id }: { id: string }) {
  const dots: ReactElement[] = []
  for (let r = 0; r < 4; r++)
    for (let c = 0; c < 13; c++) {
      const x = 130 + c * 15 + (r % 2) * 7
      const y = 296 + r * 17
      if (x > 120 && x < 330)
        dots.push(<circle key={`${r}${c}`} cx={x} cy={y} r={1.5} fill={C.gold} opacity={0.75} />)
    }
  return (
    <g>
      <path
        d="M144 294C168 270 282 270 306 294L342 346C300 384 150 384 108 346Z"
        fill={`url(#${id}green)`}
        stroke={C.greenDark}
        strokeWidth={1.2}
      />
      {dots}
      <path
        d="M150 318C190 340 260 340 300 318M138 334C190 358 260 358 312 334"
        fill="none"
        stroke={C.greenDark}
        strokeWidth={1}
        strokeOpacity={0.5}
      />
      <path
        d="M108 346C150 384 300 384 342 346"
        fill="none"
        stroke={`url(#${id}gold)`}
        strokeWidth={5}
        strokeLinecap="round"
      />
      <path
        d="M108 346C150 384 300 384 342 346"
        fill="none"
        stroke={C.goldDark}
        strokeWidth={1}
        strokeDasharray="3 3"
      />
      <ellipse
        cx={118}
        cy={340}
        rx={36}
        ry={24}
        transform="rotate(-14 118 340)"
        fill={`url(#${id}skin)`}
        stroke={C.skinEdge}
        strokeWidth={1.2}
        strokeOpacity={0.7}
      />
      <ellipse
        cx={332}
        cy={340}
        rx={36}
        ry={24}
        transform="rotate(14 332 340)"
        fill={`url(#${id}skin)`}
        stroke={C.skinEdge}
        strokeWidth={1.2}
        strokeOpacity={0.7}
      />
      <ellipse
        cx={225}
        cy={362}
        rx={30}
        ry={18}
        fill={`url(#${id}skin)`}
        stroke={C.skinEdge}
        strokeWidth={1.2}
        strokeOpacity={0.7}
      />
      <ellipse cx={225} cy={364} rx={19} ry={9} fill="#E8745E" opacity={0.5} />
      {[-20, -10, 0, 10, 20].map((dx) => (
        <circle
          key={dx}
          cx={225 + dx}
          cy={345 + Math.abs(dx) * 0.12}
          r={5.2}
          fill={C.skin}
          stroke={C.skinEdge}
          strokeWidth={0.8}
          strokeOpacity={0.7}
        />
      ))}
    </g>
  )
}

/** Sacred thread, necklaces, belly band, earrings. */
export function Jewelry({ id }: { id: string }) {
  const beads = (d: string, w: number, dash: string, col: string) => (
    <path
      d={d}
      fill="none"
      stroke={col}
      strokeWidth={w}
      strokeDasharray={dash}
      strokeLinecap="round"
    />
  )
  return (
    <g>
      <path
        d="M186 150C214 196 250 246 288 270"
        fill="none"
        stroke={`url(#${id}gold)`}
        strokeWidth={3.4}
        strokeLinecap="round"
      />
      {beads('M186 150C214 196 250 246 288 270', 1.6, '0.01 7', '#fff3c9')}
      <path
        d="M178 156Q225 206 272 156"
        fill="none"
        stroke={`url(#${id}gold)`}
        strokeWidth={4}
        strokeLinecap="round"
      />
      {beads('M178 156Q225 206 272 156', 2.6, '0.01 8', C.red)}
      <path
        d="M190 154Q225 188 260 154"
        fill="none"
        stroke="#F4EEDC"
        strokeWidth={3}
        strokeDasharray="0.01 5.4"
        strokeLinecap="round"
      />
      <circle
        cx={225}
        cy={196}
        r={8}
        fill={`url(#${id}gold)`}
        stroke={C.goldDark}
        strokeWidth={0.8}
      />
      <circle cx={225} cy={196} r={4} fill={C.red} />
      <path
        d="M156 280Q225 310 294 280"
        fill="none"
        stroke={`url(#${id}gold)`}
        strokeWidth={8}
        strokeLinecap="round"
      />
      {beads('M156 280Q225 310 294 280', 3, '0.01 9', C.red)}
      <circle cx={187} cy={128} r={4} fill={`url(#${id}gold)`} />
      <circle cx={263} cy={128} r={4} fill={`url(#${id}gold)`} />
    </g>
  )
}
