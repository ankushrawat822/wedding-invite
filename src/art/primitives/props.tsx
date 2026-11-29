import type { ReactElement } from 'react'
import { BrassDefs, useUid } from './defs'
import { f, xf } from './geometry'
import { Leaf, Rose, type PeonyTone } from './flowers'
import { mix, pal } from './palette'
import { rng } from './rng'

const WOOD = { hi: '#A8582F', mid: '#7A3A22', lo: '#4E2314', line: '#3A1A0E' }

/** Carved dark-wood gradient defs (vertical + horizontal). */
function WoodDefs({ id }: { id: string }) {
  return (
    <>
      <linearGradient id={`${id}wv`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={WOOD.hi} />
        <stop offset=".5" stopColor={WOOD.mid} />
        <stop offset="1" stopColor={WOOD.lo} />
      </linearGradient>
      <linearGradient id={`${id}wh`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor={WOOD.lo} />
        <stop offset=".35" stopColor={WOOD.hi} />
        <stop offset=".7" stopColor={WOOD.mid} />
        <stop offset="1" stopColor={WOOD.lo} />
      </linearGradient>
    </>
  )
}

/* ------------------------------------------------------------------ furniture */

/** Carved wooden stool / side table. (x,y) = floor centre. */
export function Stool({
  x,
  y,
  w = 40,
  h = 46,
  top = 'flat',
}: {
  x: number
  y: number
  w?: number
  h?: number
  top?: 'flat' | 'tall'
}) {
  const id = useUid('st')
  const legs = [-w * 0.42, w * 0.42]
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <WoodDefs id={id} />
      </defs>
      {legs.map((lx, i) => (
        <path
          key={i}
          d={`M${f(lx * 0.8)} ${-h + 6}C${f(lx * 1.15)} ${-h * 0.55} ${f(lx * 0.9)} ${-h * 0.25} ${f(lx * 1.1)} 0`}
          stroke={`url(#${id}wv)`}
          strokeWidth={4.2}
          strokeLinecap="round"
          fill="none"
        />
      ))}
      {[0.3, 0.62].map((t, i) => (
        <ellipse
          key={i}
          cx={0}
          cy={-h * t}
          rx={w * 0.38}
          ry={2.2}
          fill="none"
          stroke={WOOD.line}
          strokeWidth={1.1}
          opacity={0.7}
        />
      ))}
      <path
        d={`M${-w * 0.36} ${-h * 0.46}H${w * 0.36}`}
        stroke={WOOD.mid}
        strokeWidth={3}
        strokeLinecap="round"
      />
      <rect
        x={-w / 2}
        y={-h - 2}
        width={w}
        height={top === 'tall' ? 8 : 6}
        rx={2.2}
        fill={`url(#${id}wh)`}
        stroke={WOOD.line}
        strokeWidth={0.8}
        strokeOpacity={0.7}
      />
      <rect
        x={-w / 2 + 3}
        y={-h + 3}
        width={w - 6}
        height={3.4}
        rx={1}
        fill={`url(#${id}wv)`}
        stroke={WOOD.line}
        strokeWidth={0.5}
        strokeOpacity={0.6}
      />
      <path
        d={`M${-w / 2 + 4} ${-h - 0.5}H${w / 2 - 4}`}
        stroke="#E0A070"
        strokeWidth={0.8}
        strokeOpacity={0.6}
      />
    </g>
  )
}

/** Carved side table for the gramophone: slab top with apron, turned legs. (x,y) = floor, width w. */
export function SideTable({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const id = useUid('sd')
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <WoodDefs id={id} />
      </defs>
      {[-w * 0.4, w * 0.4].map((lx, i) => (
        <g key={i}>
          <path
            d={`M${f(lx)} ${-h + 8}V0`}
            stroke={WOOD.mid}
            strokeWidth={6}
            strokeLinecap="round"
          />
          {[0.28, 0.5, 0.72].map((t) => (
            <ellipse
              key={t}
              cx={lx}
              cy={-h * t}
              rx={4.6}
              ry={2.2}
              fill={`url(#${id}wh)`}
              stroke={WOOD.line}
              strokeWidth={0.5}
              strokeOpacity={0.7}
            />
          ))}
        </g>
      ))}
      <rect
        x={-w / 2}
        y={-h - 4}
        width={w}
        height={14}
        rx={3}
        fill={`url(#${id}wh)`}
        stroke={WOOD.line}
        strokeWidth={0.9}
        strokeOpacity={0.75}
      />
      <path
        d={`M${-w / 2 + 6} ${-h + 2}H${w / 2 - 6}`}
        stroke={WOOD.line}
        strokeWidth={0.7}
        strokeDasharray="1.2 3"
        opacity={0.7}
      />
      <path
        d={`M${-w / 2 + 3} ${-h - 2}H${w / 2 - 3}`}
        stroke="#E0A070"
        strokeWidth={0.9}
        strokeOpacity={0.5}
      />
    </g>
  )
}

/* ------------------------------------------------------------------ brass */

/** Brass elephant figurine, side view facing right, caparison with dotted border. (x,y) = floor centre. */
export function BrassElephant({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const id = useUid('el')
  const dots: ReactElement[] = []
  for (let i = 0; i < 9; i++)
    dots.push(
      <circle
        key={i}
        cx={-14 + i * 3.6}
        cy={-27 + Math.sin((i / 8) * Math.PI) * 1.4}
        r={0.9}
        fill="#fff3c9"
        opacity={0.8}
      />,
    )
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <BrassDefs id={id} />
      </defs>
      {/* legs */}
      {[-14, -5, 6, 15].map((lx, i) => (
        <rect
          key={i}
          x={lx - 2.9}
          y={-17}
          width={5.8}
          height={17}
          rx={2.5}
          fill={pal.brassMid}
          stroke={pal.brassDark}
          strokeWidth={0.6}
          strokeOpacity={0.7}
        />
      ))}
      {/* body */}
      <path
        d="M-22 -22C-22 -36 -6 -40 8 -39C22 -38 26 -30 24 -20C22 -13 -16 -13 -22 -22Z"
        fill={`url(#${id}-bell)`}
        stroke={pal.brassDark}
        strokeWidth={0.8}
        strokeOpacity={0.8}
      />
      {/* head + trunk */}
      <path
        d="M20 -34C28 -42 38 -40 40 -30C42 -22 38 -14 40 -6C41 -2 37 -1 36 -5C34 -12 34 -20 30 -24C26 -22 22 -26 20 -34Z"
        fill={`url(#${id}-bell)`}
        stroke={pal.brassDark}
        strokeWidth={0.8}
        strokeOpacity={0.8}
        strokeLinejoin="round"
      />
      <path d="M36 -26l5 4" stroke="#fff3c9" strokeWidth={1.6} strokeLinecap="round" />
      <ellipse
        cx={22}
        cy={-33}
        rx={6}
        ry={8}
        transform="rotate(10 22 -33)"
        fill={`url(#${id}-cyl)`}
        stroke={pal.brassDark}
        strokeWidth={0.6}
        strokeOpacity={0.7}
      />
      <circle cx={32} cy={-33} r={1.1} fill="#2a1f0a" />
      {/* caparison */}
      <path
        d="M-16 -37C-8 -33 6 -33 16 -37L18 -24C6 -20 -8 -20 -18 -24Z"
        fill={pal.crimson}
        stroke={pal.brassDark}
        strokeWidth={0.8}
      />
      {dots}
      <path
        d="M-18 -24C-8 -20 6 -20 18 -24"
        fill="none"
        stroke={`url(#${id}-cyl)`}
        strokeWidth={2}
      />
      {/* tail */}
      <path
        d="M-22 -26C-28 -24 -28 -16 -26 -12"
        fill="none"
        stroke={pal.brassDark}
        strokeWidth={1.4}
        strokeLinecap="round"
      />
    </g>
  )
}

/** Tiered brass oil lamp (diya stand) with a small flame. (x,y) = floor centre. */
export function BrassLamp({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const id = useUid('lp')
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <BrassDefs id={id} />
      </defs>
      <ellipse
        cx={0}
        cy={-3}
        rx={14}
        ry={4}
        fill={`url(#${id}-cyl)`}
        stroke={pal.brassDark}
        strokeWidth={0.6}
      />
      <path
        d="M-4 -6C-6 -16 -3 -24 -5 -32H5C3 -24 6 -16 4 -6Z"
        fill={`url(#${id}-bell)`}
        stroke={pal.brassDark}
        strokeWidth={0.6}
      />
      <ellipse
        cx={0}
        cy={-18}
        rx={7}
        ry={2.4}
        fill={`url(#${id}-cyl)`}
        stroke={pal.brassDark}
        strokeWidth={0.5}
      />
      <ellipse
        cx={0}
        cy={-32}
        rx={13}
        ry={3.4}
        fill={`url(#${id}-cyl)`}
        stroke={pal.brassDark}
        strokeWidth={0.6}
      />
      <path
        d="M-11 -33C-10 -40 10 -40 11 -33Z"
        fill={`url(#${id}-bell)`}
        stroke={pal.brassDark}
        strokeWidth={0.6}
      />
      <path d="M0 -40C-3 -45 0 -48 1 -52C4 -47 3 -43 0 -40Z" fill="#F6B53A" />
      <path d="M0 -41C-1.4 -44 0.4 -46 0.6 -48C2 -45.4 1.6 -43 0 -41Z" fill="#FFF3B0" />
    </g>
  )
}

/** Shallow brass urli bowl brimming with floating blooms. (x,y) = floor centre. */
export function Urli({
  x,
  y,
  w = 46,
  seed = 1,
}: {
  x: number
  y: number
  w?: number
  seed?: number | string
}) {
  const id = useUid('ur')
  const r = rng(seed)
  const blooms: ReactElement[] = []
  for (let i = 0; i < 12; i++) {
    const bx = r.range(-w * 0.4, w * 0.4)
    const by = -w * 0.34 + r.range(-3, 3)
    const c = r.pick(['#C8324F', '#E0607F', '#F0A8B8', '#D9507A'])
    blooms.push(
      <circle
        key={i}
        cx={f(bx)}
        cy={f(by)}
        r={f(r.range(3.6, 5.4))}
        fill={c}
        stroke={mix(c, '#5a1630', 0.5)}
        strokeWidth={0.5}
      />,
    )
  }
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <BrassDefs id={id} />
      </defs>
      <ellipse cx={0} cy={-1} rx={w * 0.3} ry={2.4} fill={`url(#${id}-cyl)`} />
      <path
        d={`M${f(-w * 0.28)} -2C${f(-w * 0.26)} ${f(-w * 0.16)} ${f(-w * 0.5)} ${f(-w * 0.2)} ${f(-w * 0.52)} ${f(-w * 0.32)}H${f(w * 0.52)}C${f(w * 0.5)} ${f(-w * 0.2)} ${f(w * 0.26)} ${f(-w * 0.16)} ${f(w * 0.28)} -2Z`}
        fill={`url(#${id}-bell)`}
        stroke={pal.brassDark}
        strokeWidth={0.7}
        strokeOpacity={0.8}
      />
      <ellipse
        cx={0}
        cy={f(-w * 0.32)}
        rx={f(w * 0.52)}
        ry={4}
        fill={`url(#${id}-cyl)`}
        stroke={pal.brassDark}
        strokeWidth={0.6}
      />
      <ellipse cx={0} cy={f(-w * 0.33)} rx={f(w * 0.46)} ry={3} fill="#5a3a12" />
      {blooms}
    </g>
  )
}

/* ------------------------------------------------------------------ plants */

/** Round-bellied pot (brass or terracotta) with a tall arrangement of leaves + flowers. */
export function PottedPlant({
  x,
  y,
  s = 1,
  pot = 'brass',
  bloomTone = 'pink',
  seed = 1,
  tall = 70,
}: {
  x: number
  y: number
  s?: number
  pot?: 'brass' | 'terracotta'
  bloomTone?: PeonyTone
  seed?: number | string
  tall?: number
}) {
  const id = useUid('pp')
  const r = rng(seed)
  const leaves: ReactElement[] = []
  for (let i = 0; i < 11; i++) {
    const a = -78 + i * 15.6 + r.range(-5, 5)
    leaves.push(
      <Leaf
        key={`l${i}`}
        x={r.range(-4, 4)}
        y={-22}
        len={tall * r.range(0.6, 1)}
        width={tall * r.range(0.2, 0.3)}
        rotate={a}
        seed={`${String(seed)}l${i}`}
        fill={i % 2 ? '#6f8a4b' : '#86a05a'}
      />,
    )
  }
  const flowers: ReactElement[] = []
  for (let i = 0; i < 6; i++) {
    const fx = r.range(-22, 22)
    const fy = -22 - tall * r.range(0.5, 1)
    flowers.push(
      <Rose
        key={`f${i}`}
        x={f(fx)}
        y={f(fy)}
        size={f(r.range(6, 9))}
        seed={`${String(seed)}f${i}`}
        tone={bloomTone}
      />,
    )
  }
  const body =
    pot === 'brass' ? (
      <>
        <BrassDefs id={id} />
      </>
    ) : (
      <linearGradient id={`${id}-bell`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#8E4A2A" />
        <stop offset=".4" stopColor="#C97A4C" />
        <stop offset="1" stopColor="#7A3A22" />
      </linearGradient>
    )
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>{body}</defs>
      {leaves}
      {flowers}
      <path
        d="M-14 -22C-20 -14 -16 -2 -9 0H9C16 -2 20 -14 14 -22Z"
        fill={`url(#${id}-bell)`}
        stroke={pot === 'brass' ? pal.brassDark : '#5a2a14'}
        strokeWidth={0.7}
        strokeOpacity={0.8}
      />
      <ellipse
        cx={0}
        cy={-22}
        rx={15}
        ry={3.4}
        fill={pot === 'brass' ? `url(#${id}-cyl)` : '#B8683C'}
        stroke={pot === 'brass' ? pal.brassDark : '#5a2a14'}
        strokeWidth={0.6}
      />
      <path
        d="M-12 -12Q0 -8 12 -12"
        fill="none"
        stroke={pot === 'brass' ? pal.brassDark : '#5a2a14'}
        strokeWidth={0.6}
        opacity={0.6}
      />
    </g>
  )
}

/** Blue-lilac hydrangea mound made of many small four-petal florets. */
export function Hydrangea({
  x,
  y,
  w,
  h,
  seed = 1,
}: {
  x: number
  y: number
  w: number
  h: number
  seed?: number | string
}) {
  const r = rng(seed)
  const cols = ['#8FA2D8', '#A9B6E3', '#7E8FCB', '#BFC8EC', '#9AA6DA']
  const out: ReactElement[] = []
  for (let i = 0; i < Math.round(w * h * 0.012 + 40); i++) {
    const a = r.range(0, Math.PI)
    const rr = Math.sqrt(r.next())
    const fx = x + Math.cos(a) * rr * (w / 2)
    const fy = y - Math.sin(a) * rr * h + r.range(-2, 4)
    const c = r.pick(cols)
    const sz = r.range(3.4, 5.6)
    out.push(
      <g
        key={i}
        transform={`translate(${f(fx)} ${f(fy)}) rotate(${f(r.range(0, 90))})`}
        fill={c}
        stroke="#5a67a0"
        strokeWidth={0.25}
        strokeOpacity={0.5}
      >
        <ellipse cx={0} cy={-sz * 0.55} rx={sz * 0.5} ry={sz * 0.6} />
        <ellipse cx={0} cy={sz * 0.55} rx={sz * 0.5} ry={sz * 0.6} />
        <ellipse cx={-sz * 0.55} cy={0} rx={sz * 0.6} ry={sz * 0.5} />
        <ellipse cx={sz * 0.55} cy={0} rx={sz * 0.6} ry={sz * 0.5} />
        <circle r={sz * 0.22} fill="#F4F0D0" stroke="none" />
      </g>,
    )
  }
  return <g>{out}</g>
}

/* ------------------------------------------------------------------ pomegranate + gramophone + umbrella */

/** Ripe pomegranate with a crown calyx and a highlight. */
export function Pomegranate({
  x,
  y,
  r = 14,
  rotate = 0,
}: {
  x: number
  y: number
  r?: number
  rotate?: number
}) {
  const id = useUid('pg')
  return (
    <g transform={xf(x, y, rotate)}>
      <defs>
        <radialGradient id={id} cx=".35" cy=".3" r=".9">
          <stop offset="0" stopColor="#E86A5A" />
          <stop offset=".45" stopColor="#C42E3E" />
          <stop offset="1" stopColor="#7E1426" />
        </radialGradient>
      </defs>
      <path
        d={`M${-r * 0.3} ${-r * 0.95}L${-r * 0.5} ${-r * 1.35}L${-r * 0.15} ${-r * 1.1}L0 ${-r * 1.4}L${r * 0.15} ${-r * 1.1}L${r * 0.5} ${-r * 1.35}L${r * 0.3} ${-r * 0.95}Z`}
        fill="#A82C38"
        stroke="#6e1420"
        strokeWidth={0.6}
      />
      <circle r={r} fill={`url(#${id})`} stroke="#5e1020" strokeWidth={0.8} strokeOpacity={0.7} />
      <ellipse
        cx={-r * 0.35}
        cy={-r * 0.38}
        rx={r * 0.22}
        ry={r * 0.14}
        fill="#fff"
        opacity={0.38}
        transform="rotate(-30)"
      />
      <path
        d={`M${-r * 0.6} ${r * 0.4}Q0 ${r * 0.8} ${r * 0.6} ${r * 0.4}`}
        fill="none"
        stroke="#5e1020"
        strokeWidth={0.6}
        opacity={0.5}
      />
    </g>
  )
}

/**
 * Vintage gramophone: carved wooden box with dotted trim, turntable, tonearm and a large cream flower-shaped horn.
 * (x,y) = base-box bottom centre; horn flares up-left.
 */
export function Gramophone({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const id = useUid('gr')
  const dots: ReactElement[] = []
  for (let i = 0; i < 9; i++)
    dots.push(
      <circle
        key={i}
        cx={-30 + i * 7.6}
        cy={-12}
        r={2.2}
        fill="#E8C8A8"
        stroke="#7a4a2a"
        strokeWidth={0.4}
      />,
    )
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <WoodDefs id={id} />
        <linearGradient id={`${id}h`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF6DC" />
          <stop offset=".6" stopColor="#F0DCA8" />
          <stop offset="1" stopColor="#D8BC80" />
        </linearGradient>
      </defs>
      {/* horn: neck → flared bell with scalloped (flower) rim */}
      <path
        d="M-34 -50C-44 -56 -50 -62 -56 -70L-50 -88C-44 -84 -38 -66 -30 -56Z"
        fill={`url(#${id}wh)`}
        stroke={WOOD.line}
        strokeWidth={0.6}
      />
      <path
        d="M-56 -76C-60 -92 -78 -118 -96 -126C-110 -104 -112 -76 -102 -50C-86 -52 -70 -60 -56 -76Z"
        fill={`url(#${id}h)`}
        stroke="#B8985A"
        strokeWidth={0.9}
      />
      <path
        d="M-96 -126C-104 -128 -116 -118 -118 -104C-122 -96 -116 -84 -108 -80C-110 -72 -106 -62 -98 -56C-96 -52 -92 -50 -88 -50"
        fill="none"
        stroke="#B8985A"
        strokeWidth={1.2}
      />
      <path
        d="M-98 -118C-92 -100 -86 -80 -62 -72M-108 -100C-98 -88 -84 -78 -64 -72M-104 -78C-94 -72 -80 -68 -64 -72"
        fill="none"
        stroke="#C9A878"
        strokeWidth={0.8}
        strokeOpacity={0.7}
      />
      {/* box */}
      <path d="M-40 0V-28H40V0Z" fill={`url(#${id}wv)`} stroke={WOOD.line} strokeWidth={0.9} />
      <path
        d="M-44 -28L-30 -48H30L44 -28Z"
        fill={`url(#${id}wh)`}
        stroke={WOOD.line}
        strokeWidth={0.9}
      />
      <path d="M-36 -22H36" stroke={WOOD.line} strokeWidth={0.6} opacity={0.6} />
      {dots}
      {/* turntable + tonearm */}
      <ellipse cx={4} cy={-46} rx={24} ry={7} fill="#2c1a10" stroke="#5a3520" strokeWidth={0.8} />
      <ellipse cx={4} cy={-47} rx={17} ry={4.6} fill="#8a5a2a" />
      <ellipse cx={4} cy={-47} rx={4} ry={1.5} fill="#E0B050" />
      <path
        d="M24 -52C20 -64 6 -64 -8 -56"
        fill="none"
        stroke={pal.brassMid}
        strokeWidth={2}
        strokeLinecap="round"
      />
    </g>
  )
}

/**
 * Rajasthani embroidered umbrella (chhatri): gored canopy in warm saffron / teal / magenta panels with mirror-work dots,
 * scalloped rim, tassels, short handle. (x,y) = canopy apex; tilted by `rotate`.
 */
export function EmbroideredUmbrella({
  x,
  y,
  w = 130,
  h = 70,
  rotate = 0,
}: {
  x: number
  y: number
  w?: number
  h?: number
  rotate?: number
}) {
  const panels = 7
  const cols = ['#E8821E', '#C8324F', '#1F8A8A', '#E8821E', '#B8432E', '#E8821E', '#1F8A8A']
  const out: ReactElement[] = []
  const rimY = h
  const px = (i: number) => -w / 2 + (i * w) / panels
  for (let i = 0; i < panels; i++) {
    const x0 = px(i)
    const x1 = px(i + 1)
    out.push(
      <g key={i}>
        <path
          d={`M0 0Q${f(x0 * 0.7)} ${f(h * 0.45)} ${f(x0)} ${rimY}Q${f((x0 + x1) / 2)} ${f(rimY + 9)} ${f(x1)} ${rimY}Q${f(x1 * 0.7)} ${f(h * 0.45)} 0 0Z`}
          fill={cols[i]}
          stroke="#5a2a10"
          strokeWidth={0.7}
          strokeOpacity={0.7}
        />
        <path
          d={`M0 ${f(h * 0.12)}Q${f((x0 + x1) * 0.32)} ${f(h * 0.5)} ${f((x0 + x1) / 2)} ${f(rimY + 2)}`}
          fill="none"
          stroke="#FFE9B0"
          strokeWidth={0.9}
          strokeDasharray="1.4 2.6"
        />
        {[0.34, 0.56, 0.78].map((t) => (
          <g key={t}>
            <circle
              cx={f(((x0 + x1) / 2) * t)}
              cy={f(h * t * 0.98)}
              r={2.5}
              fill="#FFF2C8"
              stroke="#7a4a1a"
              strokeWidth={0.5}
            />
            <circle
              cx={f(((x0 + x1) / 2) * t)}
              cy={f(h * t * 0.98)}
              r={1}
              fill={cols[(i + 3) % 7]}
            />
          </g>
        ))}
        <circle
          cx={f((x0 + x1) / 2)}
          cy={rimY + 6}
          r={2}
          fill="#F6E2A8"
          stroke="#8C6A22"
          strokeWidth={0.5}
        />
      </g>,
    )
  }
  return (
    <g transform={xf(x, y, rotate)}>
      <path d={`M0 -4V${h + 40}`} stroke="#6b4a2a" strokeWidth={3} strokeLinecap="round" />
      {out}
      <path
        d={`M${-w / 2} ${rimY}Q0 ${rimY + 12} ${w / 2} ${rimY}`}
        fill="none"
        stroke="#F6E2A8"
        strokeWidth={1.4}
        strokeDasharray="2 2.4"
      />
      <circle cx={0} cy={-3} r={3} fill="#D9AE4A" stroke="#8C6A22" strokeWidth={0.6} />
    </g>
  )
}

/** Hanging strand of tiny gold + bronze beads ending in a small brass bell (latkan). Local: hook at (0,0), hangs down. */
export function BeadStrand({
  x,
  y,
  len,
  bell = true,
}: {
  x: number
  y: number
  len: number
  bell?: boolean
}) {
  const dots: ReactElement[] = []
  for (let yy = 4; yy < len - (bell ? 22 : 8); yy += 6.4) {
    const k = Math.round(yy / 6.4)
    dots.push(
      <circle
        key={yy}
        cx={0}
        cy={yy}
        r={k % 4 === 0 ? 2.6 : 1.9}
        fill={k % 4 === 0 ? '#E9D9A0' : '#B58A3A'}
        stroke="#6E4F1F"
        strokeWidth={0.4}
        strokeOpacity={0.6}
      />,
    )
  }
  return (
    <g transform={`translate(${x} ${y})`}>
      <line x1={0} y1={0} x2={0} y2={len} stroke="#7a5a22" strokeWidth={0.7} />
      {dots}
      {bell && (
        <g transform={`translate(0 ${len - 18})`}>
          <path
            d="M-7 14C-7 2 7 2 7 14L9 16H-9Z"
            fill="#8f7d45"
            stroke="#4f4120"
            strokeWidth={0.6}
          />
          <rect
            x={-9}
            y={15}
            width={18}
            height={3}
            rx={1.5}
            fill="#B8893E"
            stroke="#4f4120"
            strokeWidth={0.5}
          />
          <circle cx={0} cy={21} r={2} fill="#C9A040" />
        </g>
      )}
    </g>
  )
}
