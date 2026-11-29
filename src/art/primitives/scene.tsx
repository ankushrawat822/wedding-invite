import type { ReactElement } from 'react'
import { PetalGradient, useUid } from './defs'
import { f, xf, type Pt } from './geometry'
import { Hatch } from './embroidery'
import { petalPath, type PetalSpec } from './petal'
import { rng } from './rng'

const G = { dark: '#6f8660', mid: '#8fa77c', light: '#b4c89d', pale: '#d2dfbd', ink: '#4a6140' }

/* ------------------------------------------------------------------ foliage */

/** Pinnate palm frond: arched rachis with fine paired leaflets. Local space: base (0,0), grows to +x then droops. */
export function PalmFrond({
  x,
  y,
  len,
  rotate = 0,
  seed = 1,
  droop = 0.28,
  shade = 0,
}: {
  x: number
  y: number
  len: number
  rotate?: number
  seed?: number | string
  droop?: number
  shade?: number
}) {
  const r = rng(seed)
  const P = (t: number): Pt => [
    len * t,
    -len * 0.22 * Math.sin(Math.PI * t * 0.9) + len * droop * t * t,
  ]
  const leaflets: ReactElement[] = []
  const n = 22
  for (let i = 1; i < n; i++) {
    const t = i / n
    const [px, py] = P(t)
    const [qx, qy] = P(t + 0.02)
    const a = Math.atan2(qy - py, qx - px)
    const ll =
      len *
      0.3 *
      Math.pow(Math.sin(Math.PI * Math.min(0.98, t * 0.92 + 0.08)), 0.75) *
      r.range(0.85, 1.1)
    for (const s of [-1, 1]) {
      const ang = a + s * (1.0 - 0.35 * t) + r.gauss() * 0.05
      const ex = px + Math.cos(ang) * ll
      const ey = py + Math.sin(ang) * ll + ll * 0.18
      leaflets.push(
        <path
          key={`${i}${s}`}
          d={`M${f(px)} ${f(py)}Q${f(px + Math.cos(ang) * ll * 0.55)} ${f(py + Math.sin(ang) * ll * 0.55)} ${f(ex)} ${f(ey)}`}
          stroke={(i + (s > 0 ? 1 : 0)) % 2 ? G.mid : G.light}
          strokeWidth={1.7}
          strokeLinecap="round"
          fill="none"
          opacity={0.92 - shade}
        />,
      )
    }
  }
  return (
    <g transform={xf(x, y, rotate)}>
      {leaflets}
      <path
        d={`M0 0Q${f(len * 0.5)} ${f(-len * 0.12)} ${f(len)} ${f(P(1)[1])}`}
        stroke={G.ink}
        strokeWidth={1.3}
        strokeLinecap="round"
        fill="none"
        opacity={0.7}
      />
    </g>
  )
}

export function PalmTree({
  x,
  y,
  height,
  seed = 1,
  lean = 0,
}: {
  x: number
  y: number
  height: number
  seed?: number | string
  lean?: number
}) {
  const r = rng(seed)
  const topX = x + lean
  const topY = y - height
  const fronds: ReactElement[] = []
  const angles = [-168, -140, -112, -86, -62, -36, -10]
  angles.forEach((a, i) => {
    const flip = Math.cos((a * Math.PI) / 180) < 0
    fronds.push(
      <PalmFrond
        key={i}
        x={topX}
        y={topY}
        len={height * r.range(0.42, 0.55)}
        rotate={flip ? a + 180 : a}
        seed={`${String(seed)}${i}`}
        droop={0.32}
        shade={i % 2 ? 0.05 : 0}
      />,
    )
  })
  // the left-pointing fronds are mirrored by scaling −1
  return (
    <g>
      <path
        d={`M${x} ${y}Q${f(x + lean * 0.2)} ${f(y - height * 0.5)} ${f(topX)} ${f(topY)}`}
        stroke="#8b7b5a"
        strokeWidth={4.2}
        strokeLinecap="round"
        fill="none"
      />
      <path
        d={`M${x - 1} ${y}Q${f(x + lean * 0.2 - 1)} ${f(y - height * 0.5)} ${f(topX - 1)} ${f(topY)}`}
        stroke="#b7a782"
        strokeWidth={1.2}
        strokeLinecap="round"
        fill="none"
        opacity={0.6}
      />
      {fronds.map((fr, i) =>
        i < 3 ? (
          <g key={i} transform={`translate(${f(2 * topX)} 0) scale(-1 1)`}>
            {fr}
          </g>
        ) : (
          fr
        ),
      )}
    </g>
  )
}

/** Large banana leaf: broad oblong blade, midrib, parallel veins, a couple of tears. */
export function BananaLeaf({
  x,
  y,
  len,
  width,
  rotate = 0,
  seed = 1,
  tone = 'mid',
}: {
  x: number
  y: number
  len: number
  width: number
  rotate?: number
  seed?: number | string
  tone?: 'mid' | 'dark' | 'light'
}) {
  const id = useUid('bn')
  const r = rng(seed)
  const spec: PetalSpec = {
    len,
    width,
    round: 0.45,
    tip: 0.55,
    ruffle: 0.4,
    asym: r.range(-0.08, 0.08),
    cup: r.range(-0.3, 0.3),
  }
  const c =
    tone === 'dark'
      ? [G.dark, '#6f8c58', G.mid]
      : tone === 'light'
        ? [G.mid, G.light, G.pale]
        : ['#7a9468', G.mid, G.light]
  return (
    <g transform={xf(x, y, rotate)}>
      <defs>
        <PetalGradient id={id} base={c[0]!} mid={c[1]!} tip={c[2]!} />
      </defs>
      <path
        d={petalPath(spec, r, 16)}
        fill={`url(#${id})`}
        stroke={G.ink}
        strokeWidth={0.8}
        strokeOpacity={0.45}
      />
      <Hatch
        spec={spec}
        count={11}
        color={G.ink}
        opacity={0.22}
        width={0.5}
        from={0.05}
        to={0.94}
      />
      <path
        d={`M0 0L0 ${f(-len * 0.97)}`}
        stroke={G.pale}
        strokeWidth={1.1}
        strokeOpacity={0.7}
        strokeLinecap="round"
      />
    </g>
  )
}

/* ------------------------------------------------------------------ architecture */

const STONE = { hi: '#F8F5E6', mid: '#EDE9D2', lo: '#D3D2B2', line: '#9EA487' }

/** Fluted onion dome with a drum band and a gold kalash finial. (x,y) = centre of the base line. */
export function Dome({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const id = useUid('dm')
  const ribs: ReactElement[] = []
  for (let k = -6; k <= 6; k++) {
    ribs.push(
      <path key={k} d={`M0 ${f(-h)}Q${f(k * w * 0.075)} ${f(-h * 0.55)} ${f(k * w * 0.083)} 0`} />,
    )
  }
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={STONE.lo} />
          <stop offset=".38" stopColor={STONE.hi} />
          <stop offset=".7" stopColor={STONE.mid} />
          <stop offset="1" stopColor={STONE.lo} />
        </linearGradient>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F6E2A8" />
          <stop offset=".6" stopColor="#D9AE4A" />
          <stop offset="1" stopColor="#8C6A22" />
        </linearGradient>
      </defs>
      <path
        d={`M${-w / 2} 0C${-w / 2} ${f(-h * 0.7)} ${f(-w * 0.12)} ${f(-h * 0.92)} 0 ${f(-h)}C${f(w * 0.12)} ${f(-h * 0.92)} ${f(w / 2)} ${f(-h * 0.7)} ${w / 2} 0Z`}
        fill={`url(#${id}s)`}
        stroke={STONE.line}
        strokeWidth={0.9}
      />
      <g fill="none" stroke={STONE.line} strokeWidth={0.6} strokeOpacity={0.55}>
        {ribs}
      </g>
      <rect
        x={-w * 0.56}
        y={-3}
        width={w * 1.12}
        height={7}
        rx={2}
        fill={`url(#${id}s)`}
        stroke={STONE.line}
        strokeWidth={0.8}
      />
      <path
        d={`M${-w * 0.5} -9H${w * 0.5}`}
        stroke={STONE.line}
        strokeWidth={0.7}
        strokeDasharray="1.2 2.2"
        opacity={0.7}
      />
      {/* kalash finial */}
      <rect x={-1.2} y={f(-h - 12)} width={2.4} height={13} fill={`url(#${id}g)`} />
      <ellipse cx={0} cy={f(-h - 6)} rx={4} ry={3} fill={`url(#${id}g)`} />
      <ellipse cx={0} cy={f(-h - 13)} rx={2.6} ry={3.4} fill={`url(#${id}g)`} />
      <path d={`M0 ${f(-h - 16)}l0 -7`} stroke="#C9A040" strokeWidth={1.2} strokeLinecap="round" />
    </g>
  )
}

/** Open chhatri pavilion: roof slab, columns, cusped arches, dome. (x,y) = base centre. */
export function Chhatri({
  x,
  y,
  w,
  h,
  domeH,
}: {
  x: number
  y: number
  w: number
  h: number
  domeH: number
}) {
  const id = useUid('ch')
  const cols = 4
  const gap = w / (cols - 1)
  const items: ReactElement[] = []
  for (let i = 0; i < cols; i++) {
    items.push(
      <rect
        key={`c${i}`}
        x={f(-w / 2 + i * gap - 3.5)}
        y={-h}
        width={7}
        height={h}
        fill={`url(#${id}c)`}
        stroke={STONE.line}
        strokeWidth={0.6}
      />,
    )
  }
  for (let i = 0; i < cols - 1; i++) {
    const x0 = -w / 2 + i * gap + 3.5
    const x1 = -w / 2 + (i + 1) * gap - 3.5
    const mid = (x0 + x1) / 2
    items.push(
      <path
        key={`a${i}`}
        d={`M${f(x0)} ${-h + 8}V${-h + 26}Q${f(x0)} ${-h + 40} ${f(mid)} ${-h + 46}Q${f(x1)} ${-h + 40} ${f(x1)} ${-h + 26}V${-h + 8}Z`}
        fill="#c9cdb0"
        fillOpacity={0.55}
        stroke={STONE.line}
        strokeWidth={0.8}
      />,
      <path
        key={`d${i}`}
        d={`M${f(x0 + 2)} ${-h + 10}Q${f(mid)} ${-h + 16} ${f(x1 - 2)} ${-h + 10}`}
        fill="none"
        stroke={STONE.line}
        strokeWidth={0.6}
        strokeOpacity={0.6}
      />,
    )
  }
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <linearGradient id={`${id}c`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={STONE.lo} />
          <stop offset=".5" stopColor={STONE.hi} />
          <stop offset="1" stopColor={STONE.lo} />
        </linearGradient>
      </defs>
      <rect
        x={-w / 2 - 8}
        y={-3}
        width={w + 16}
        height={7}
        rx={2}
        fill={`url(#${id}c)`}
        stroke={STONE.line}
        strokeWidth={0.8}
      />
      {items}
      <rect
        x={-w / 2 - 6}
        y={-h - 7}
        width={w + 12}
        height={9}
        rx={2}
        fill={`url(#${id}c)`}
        stroke={STONE.line}
        strokeWidth={0.8}
      />
      <Dome x={0} y={-h - 6} w={w * 0.86} h={domeH} />
    </g>
  )
}
