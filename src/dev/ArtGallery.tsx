import type { CSSProperties, ReactNode } from 'react'
import { Art } from '../components/ui/Art'
import { ScrollRod } from '../components/ScrollRod'
import {
  Bud,
  Leaf,
  Lotus,
  Marigold,
  Peony,
  PeonyBud,
  PeonySide,
  Rose,
  Sprig,
  WatercolorDefs,
  useUid,
} from '../art/primitives'
import { BrassBell } from '../art/pieces/BrassBell'
import { MarigoldString } from '../art/pieces/MarigoldString'
import { BeadLatkan } from '../art/pieces/BeadLatkan'
import { HeroVideo } from '../sections/Hero/parts/HeroVideo'
import { EventCard } from '../sections/Celebrations/parts/EventCard'
import { wedding } from '../content/wedding'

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

/** The hero bloom on its own, large, in all three tones (with the watercolour edge filter). */
function PeonySolo() {
  const id = useUid('solo')
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 660 300" width={660} height={300}>
      <defs>
        <WatercolorDefs id={id} width={660} height={300} scale={2.6} />
      </defs>
      <g filter={`url(#${id}-edge)`}>
        <PeonySide x={105} y={270} size={120} seed={3} tone="mauve" rotate={-6} />
        <PeonySide x={330} y={270} size={120} seed={5} tone="crimson" rotate={4} />
        <PeonySide x={545} y={270} size={100} seed={8} tone="blush" rotate={8} />
        <PeonyBud x={625} y={120} size={18} seed={2} tone="mauve" />
      </g>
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
        id="event-cards"
        title="The 4 event cards · art + live HTML text (WebP 1080×1920 each)"
        notes="Mehndi greens · Sangeet jewel tones · Haldi yellow & white · Shubh Vivah royal pastels. Text is real HTML from wedding.ts over the art's empty zone (never baked in)."
        ours={
          <div className="grid grid-cols-4 gap-3">
            {wedding.celebrations.events.map((ev) => (
              <EventCard key={ev.id} event={ev} className="w-[178px]" />
            ))}
          </div>
        }
      >
        <div className="grid grid-cols-4 gap-3">
          <RefCrop
            frame="15-celebrations-mehndi-active"
            x={166}
            y={0}
            w={418}
            h={742}
            width={178}
          />
          <RefCrop
            frame="16-celebrations-sangeet-active"
            x={190}
            y={0}
            w={418}
            h={742}
            width={178}
          />
          <RefCrop
            frame="17-celebrations-haldi-shubhvivah"
            x={76}
            y={0}
            w={412}
            h={742}
            width={178}
          />
          <RefCrop
            frame="18-celebrations-shubhvivah-active"
            x={218}
            y={0}
            w={418}
            h={742}
            width={178}
          />
        </div>
      </Item>

      <Item
        id="still-life"
        title="Brass still life (WebP 1080×700) — Venue + Shubh Vivah card"
        notes="Carved wooden stools, potted plants, brass elephant, lamp, urli, hydrangeas."
        ours={<Art name="decor.stillLife" className="w-[420px]" />}
      >
        <RefCrop
          frame="18-celebrations-shubhvivah-active"
          x={218}
          y={470}
          w={418}
          h={272}
          width={420}
        />
      </Item>

      <Item
        id="og-image"
        title="og-image (1200×630 JPG) — WhatsApp / social link preview"
        notes="Built by npm run og:build from the dev page /?og (live text from wedding.ts + hero art)."
        ours={
          <img
            src="/og-image.jpg"
            alt="og-image"
            width={520}
            height={273}
            className="rounded-md shadow"
          />
        }
      >
        <p className="max-w-[200px] text-[12px] italic text-ink-soft">
          No reference frame: composed from the hero art (Ganesha, peonies) per the brief.
        </p>
      </Item>

      <Item
        id="video-frame"
        title="Hero video frame · rounded vs soft Mughal arch (placeholder poster)"
        notes="Cream mat, thin antique-gold border, soft shadow; gold play circle + italic caption. Config: wedding.hero.video.frame = 'rounded' | 'arch'."
        ours={
          <div className="flex flex-wrap items-start gap-6">
            <div>
              <p className="mb-1 text-[10px] uppercase tracking-[0.25em] text-gold">
                rounded (default)
              </p>
              <HeroVideo shape="rounded" className="w-[300px]" />
            </div>
            <div>
              <p className="mb-1 text-[10px] uppercase tracking-[0.25em] text-gold">arch</p>
              <HeroVideo shape="arch" className="w-[300px]" />
            </div>
          </div>
        }
      >
        <p className="max-w-[200px] text-[12px] italic text-ink-soft">
          New element (not in the reference video): sits between Ganesha and the palace scene on the
          hero.
        </p>
      </Item>

      <Item
        id="hero-palace"
        title="Palace + peacocks + banana/palm scene (WebP 1080×700)"
        notes="Ivory chhatri domes with gilded finials, perched + ground peacock, palms and banana leaves across the full width, fading at the top."
        ours={<Art name="hero.palaceScene" className="w-[420px]" />}
      >
        <RefCrop frame="03-hero-shloka-complete" x={62} y={670} w={596} h={395} width={420} />
      </Item>

      <Item
        id="hero-bg-frame"
        title="Hero background wash + arch frame (WebP 1080×2340, opaque + overlay)"
        notes="Mint/sage watercolour wash with faint blush damask; thin cream scalloped Mughal arch with filigree in the top corners."
        ours={
          <div className="relative h-[560px] w-[258px] overflow-hidden rounded-[10px]">
            <Art
              name="hero.bg"
              className="absolute inset-0 h-full w-full"
              style={{ aspectRatio: 'auto' }}
            />
            <Art
              name="hero.frame"
              className="absolute inset-0 h-full w-full"
              style={{ aspectRatio: 'auto' }}
            />
          </div>
        }
      >
        <RefCrop frame="03-hero-shloka-complete" x={62} y={12} w={596} h={1050} width={300} />
      </Item>

      <Item
        id="ganesha"
        title="Ganesha on a pink lotus (WebP 900×900) — hero"
        notes="Four arms (goad, noose, abhaya blessing palm, modak), tiered jewelled crown, green prabhavali, serene downcast eyes, trunk curling to his left, Ekadanta (his right tusk — viewer left — broken) + whole left tusk, sacred thread, dhoti, padmasana on a lotus."
        ours={
          <Art name="hero.ganesha" alt="Lord Ganesha seated on a lotus" className="w-[420px]" />
        }
      >
        <RefCrop frame="01-hero-ganesha-initial" x={205} y={305} w={310} h={385} width={330} />
      </Item>

      <Item
        id="peony-solo"
        title="Peony · side-view frilled, embroidered (hero bloom)"
        notes="Calyx → back fan → mid petals → open cup with ochre stamens → front frilled petals; dark rim, dotted stitch line, radiating satin-stitch veins."
        ours={<PeonySolo />}
      >
        <RefCrop frame="06-scroll-tap-ripple" x={60} y={55} w={330} h={175} width={330} />
      </Item>

      <Item
        id="peony-cluster-a"
        title="Peony cluster A · top-left corner (WebP 900×700)"
        notes="Two side-view peonies bleeding off the corner, parrot-feather plume, gold-olive sprigs flowing down-right."
        ours={<Art name="florals.peonyTopLeft" className="w-[420px]" />}
      >
        <RefCrop frame="09-scroll-open-settled" x={62} y={55} w={330} h={175} width={420} />
      </Item>

      <Item
        id="peony-cluster-b"
        title="Peony cluster B · bottom-right corner (WebP 1000×1100)"
        notes="Big low bloom, second bloom + bud rising up the right edge, sprigs fanning left."
        ours={<Art name="florals.peonyBottomRight" className="w-[330px]" />}
      >
        <RefCrop frame="09-scroll-open-settled" x={300} y={740} w={360} h={390} width={330} />
      </Item>

      <Item
        id="peony-cluster-c"
        title="Peony cluster C · left edge (WebP 700×1000)"
        notes="Soft blush + mauve peonies, rose and bud with sage leaves."
        ours={<Art name="florals.peonyLeft" className="w-[240px]" />}
      >
        <RefCrop frame="30-venue" x={60} y={740} w={330} h={380} width={240} />
      </Item>

      <Item
        id="vine-yellow"
        title="Blossom vine · top-left (WebP 600×1200)"
        notes="Slender branch, thin leaves, pink/coral cherry blossoms, drooping yellow racemes."
        ours={<Art name="florals.vineTopLeft" className="w-[230px]" />}
      >
        <RefCrop frame="13-family-invitation" x={62} y={385} w={230} h={420} width={230} />
      </Item>

      <Item
        id="vine-laburnum"
        title="Laburnum vine · right edge (WebP 520×1500)"
        notes="Willowy leaves, pink/white blossoms, long yellow racemes at different heights."
        ours={<Art name="florals.vineRight" className="w-[200px]" />}
      >
        <RefCrop frame="30-venue" x={455} y={55} w={205} h={470} width={200} />
      </Item>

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
