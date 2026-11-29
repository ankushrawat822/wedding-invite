import type { CSSProperties, ReactNode } from 'react'
import { Art } from '../components/ui/Art'
import { ScrollRod } from '../components/ScrollRod'
import {
  Bud,
  Leaf,
  Lotus,
  Marigold,
  Peony,
  Rose,
  Sprig,
  WatercolorDefs,
  useUid,
} from '../art/primitives'
import { BrassBell } from '../art/pieces/BrassBell'
import { MarigoldString } from '../art/pieces/MarigoldString'
import { BeadLatkan } from '../art/pieces/BeadLatkan'

/** Dev-only /?art — every art piece beside the reference-frame crop it should match in style. */
const frames = import.meta.glob('../../reference/frames/*.jpg', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

function RefCrop({
  frame,
  x,
  y,
  w,
  h,
  width = 260,
}: {
  frame: string
  x: number
  y: number
  w: number
  h: number
  width?: number
}) {
  const url = frames[`../../reference/frames/${frame}.jpg`]
  const k = width / w
  const style: CSSProperties = {
    width,
    height: h * k,
    backgroundImage: url ? `url(${url})` : undefined,
    backgroundSize: `${720 * k}px auto`,
    backgroundPosition: `${-x * k}px ${-y * k}px`,
    borderRadius: 6,
    boxShadow: '0 1px 3px rgba(60,45,20,.25)',
  }
  return <div style={style} role="img" aria-label={`reference ${frame}`} />
}

function Item({
  id,
  title,
  notes,
  ours,
  children,
}: {
  id: string
  title: string
  notes?: string
  ours: ReactNode
  children: ReactNode
}) {
  return (
    <section data-gallery-item={id} className="paper mb-6 p-4">
      <h2 className="mb-1 font-display text-[18px] text-ink">{title}</h2>
      {notes && <p className="mb-3 text-[12px] italic text-ink-soft">{notes}</p>}
      <div className="flex flex-wrap items-start gap-6">
        <div>
          <p className="mb-1 text-[10px] uppercase tracking-[0.25em] text-gold">Ours</p>
          <div className="rounded-md bg-paper p-3 ring-1 ring-paper-line">{ours}</div>
        </div>
        <div>
          <p className="mb-1 text-[10px] uppercase tracking-[0.25em] text-gold">
            Reference (style only)
          </p>
          {children}
        </div>
      </div>
    </section>
  )
}

/** All generators on one canvas, with and without the watercolour edge filter. */
function PrimitivesSheet() {
  const id = useUid('sheet')
  const content = (
    <>
      <Peony x={70} y={80} size={52} seed={3} tone="pink" />
      <Peony x={190} y={80} size={52} seed={4} tone="crimson" />
      <Peony x={310} y={80} size={52} seed={5} tone="blush" />
      <Rose x={430} y={80} size={40} seed={6} />
      <Lotus x={80} y={250} size={60} seed={7} />
      <Bud x={190} y={250} size={42} seed={8} />
      <Leaf x={250} y={260} len={70} width={30} rotate={-25} seed={9} />
      <Leaf x={300} y={265} len={60} width={24} rotate={20} seed={10} fill="#6f8a4b" />
      <Marigold x={390} y={225} size={26} seed={11} />
      <Marigold x={440} y={250} size={22} seed={12} />
      <Marigold x={480} y={215} size={18} seed={13} />
      <Sprig x={350} y={290} len={60} rotate={-10} seed={14} />
      <Sprig x={500} y={290} len={46} rotate={14} seed={15} />
    </>
  )
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 300" width={520} height={300}>
      <defs>
        <WatercolorDefs id={id} width={520} height={300} scale={2.6} />
      </defs>
      <g filter={`url(#${id}-edge)`}>{content}</g>
    </svg>
  )
}

export function ArtGallery() {
  return (
    <main className="mx-auto max-w-[900px] px-4 py-6">
      <h1 className="mb-1 text-center text-[11px] uppercase tracking-[0.3em] text-gold">
        Art gallery · dev only
      </h1>
      <p className="mb-5 text-center text-[13px] italic text-ink-soft">
        Original vector art beside reference crops (style, palette, scale, placement — not exact
        likeness).{' '}
        <a className="underline" href="/">
          full page
        </a>{' '}
        ·{' '}
        <a className="underline" href="/?outlines">
          placeholder outlines
        </a>
      </p>

      <Item
        id="primitives"
        title="Primitives · peony / rose / lotus / bud / leaf / marigold"
        notes="Seeded generators with embroidered hatch + watercolour edge filter (pre-render only)."
        ours={<PrimitivesSheet />}
      >
        <RefCrop frame="06-scroll-tap-ripple" x={60} y={55} w={330} h={175} width={330} />
      </Item>

      <Item
        id="bells-strings"
        title="Hanging marigold strings + brass bells (inline, animated)"
        notes="Longest on the OUTER edge; bell swings slightly out of phase with its string."
        ours={
          <div className="flex items-start gap-5">
            {[138, 113, 80].map((len, i) => (
              <div
                key={len}
                className="sway flex flex-col items-center"
                style={{ '--sway-d': `${3.4 + i * 0.5}s` } as CSSProperties}
              >
                <Art
                  name="hero.marigold"
                  pieceProps={{ length: len - 35, seed: 11 + i * 7 }}
                  style={{ width: 14, height: len - 35 }}
                />
                <Art name="hero.bell" style={{ width: 30, height: 36 }} />
              </div>
            ))}
            <div className="ml-4 flex items-end gap-4">
              <BrassBell style={{ width: 60, height: 72 }} />
              <BrassBell style={{ width: 120, height: 144 }} />
            </div>
            <MarigoldString length={130} seed={5} style={{ width: 28, height: 130 }} />
          </div>
        }
      >
        <RefCrop frame="01-hero-ganesha-initial" x={55} y={28} w={210} h={240} width={260} />
      </Item>

      <Item
        id="latkans"
        title="Bead latkans (inline, animated)"
        notes="Gold + maroon beads, amber accents, bronze bell tassel with fringe."
        ours={
          <div className="flex items-start gap-8">
            <BeadLatkan length={330} style={{ width: 16, height: 330 }} />
            <BeadLatkan length={205} style={{ width: 16, height: 205 }} />
            <BeadLatkan length={205} style={{ width: 48, height: 615 }} />
          </div>
        }
      >
        <RefCrop frame="12-blessings-section" x={440} y={448} w={200} h={420} width={160} />
      </Item>

      <Item
        id="lotus-row"
        title="Lotus row (pre-rendered WebP 1080×520)"
        notes="Middle lotus largest; stems bleed off the bottom edge."
        ours={<Art name="florals.lotusRow" alt="lotus row" className="w-[380px]" />}
      >
        <RefCrop frame="13-family-invitation" x={62} y={200} w={596} h={160} width={380} />
      </Item>

      <Item
        id="rods"
        title="Scroll rods (inline SVG caps + reeded brass body)"
        ours={
          <div className="relative h-[24px] w-[300px]">
            <ScrollRod />
          </div>
        }
      >
        <RefCrop frame="09-scroll-open-settled" x={130} y={318} w={470} h={60} width={300} />
      </Item>
    </main>
  )
}
