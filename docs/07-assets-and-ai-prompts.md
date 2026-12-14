# 07 · Assets & AI Image Prompts

> **UPDATE (milestone MA):** artwork is now **generated in this repo as original vector art** (see `docs/10-vector-art.md`,
> `.claude/skills/svg-illustrator/SKILL.md`). Filter-heavy pieces are pre-rendered by `npm run art:build` to the exact file names
> below in `public/art/` (committed); animated parts (bells, marigold strings, latkans, scroll rods, monogram) are inline SVG
> React components. **Asset keys, file names and sizes in the table below are unchanged and still the contract**, so any piece can be
> replaced later by a raster/AI image: drop the file in `public/art/` (or set `src` in `assets.ts`) and it wins over the generated one
> (`src` → built WebP → inline vector → placeholder). The AI prompts below remain valid as an optional route for replacements.

The reference site's illustrations belong to its designer and **must not be copied or traced**. We create our own
artwork in the same *genre* (hand-painted Indian wedding watercolour) with AI image tools. Claude Code can't
generate raster art. It builds the site with **placeholders** and wires real files in once they're dropped into
`public/art/` (`/swap-assets` command).

## How to produce the art
1. Generate each image with the prompts below (Midjourney v6+, ChatGPT image generation, Gemini/Imagen,
   Ideogram or Firefly). Generate 4 variations and pick the one closest in mood to the reference frames.
2. For transparent assets, generate on **pure white**, then remove the background (Photoshop "Remove background",
   remove.bg, Canva BG remover, or `rembg` CLI). Clean the edges and keep soft watercolour bleeds.
3. Export **PNG with transparency → convert to WebP** (quality 82–88). Keep each file under ~350KB
   (the hero bg can be ~450KB).
4. Name the files exactly as listed and drop them in `public/art/`. Then run `/swap-assets` in Claude Code.

**Shared style prefix** (prepend to every prompt):
> Hand-painted watercolour and gouache illustration for a luxury Indian wedding invitation, Indo-Mughal and Rajasthani
> miniature influence, delicate ink line detailing, slightly textured embroidered look on flower petals, soft muted palette
> of dusty rose, deep crimson, blush pink, sage and olive green, antique gold and warm cream, elegant, airy, lots of
> negative space, no text, no letters, no border, no watermark, high detail,

**Shared suffix for transparent assets:** `isolated on a pure white background, centered, full object visible`

## Asset list
| Key (`assets.ts`) | File | Size (px) | Transparent | Used in | Placement notes |
|---|---|---|---|---|---|
| hero.bg | `hero-bg.webp` | 1080×2340 | no | S1 | Full card background |
| hero.frame | `hero-arch-frame.webp` | 1080×2340 | yes | S1 | Thin cream scalloped arch frame inset |
| hero.marigold | `marigold-string.webp` | 160×900 | yes | S1 | Reused ×6 (3 per side), different heights; longest on the outer edge |
| hero.bell | `brass-bell.webp` | 220×420 | yes | S1 | Reused ×6, one hanging from the end of each marigold string; length varies via CSS |
> **Owner art source files** live in `art-src/gemini/` (git-ignored, local only, ~18 MB; not deployed). The site
> uses only the processed WebPs in `public/art/custom/`; the originals are needed only to re-run the build scripts.
>
> **Owner art (2026-12-14):** hero.bg and hero.ganesha use the owner's Gemini PNGs from `art-src/gemini/`, processed
> (Ganesha's watermark removed) by `node scripts/process-custom-art.mjs` into `public/art/custom/` and wired via `src` in
> `assets.ts`. The bg contains the gold arch and the whole bottom scene (domes, peacocks, trees), so hero.frame and
> hero.palaceScene are no longer drawn on the page.
> events.haldi is composed from the owner's sprite sheet `art-src/gemini/haldi art.png` by
> `node scripts/build-haldi-card.mjs` → `public/art/custom/event-haldi.webp` (text zone left clear).
> events.sangeet: night card from `sangeet_art.png` (`node scripts/build-sangeet-card.mjs`). events.shubhVivah: corner layout (banana tree, toran, kalash + lamp)
> lifted from the owner's mock-up `vivah_page.png` (`node scripts/build-vivah-card.mjs`, static).

| hero.ganesha | `ganesha-lotus.webp` | 900×900 | yes | S1 | Centre |
| hero.palaceScene | `palace-peacock-scene.webp` | 1080×700 | yes | S1 | Bottom, full width |
| florals.peonyTopLeft | `peony-cluster-a.webp` | 900×700 | yes | S2, S7 (mirrored in S8/S9 via CSS `scaleX(-1)`) | Top corner |
| florals.peonyBottomRight | `peony-cluster-b.webp` | 1000×1100 | yes | S2, S4 (scaled) | Bottom-right |
| florals.vineTopLeft | `blossom-vine-yellow.webp` | 600×1200 | yes | S4 | Top-left, trailing down |
| florals.peonyLeft | `peony-cluster-c.webp` | 700×1000 | yes | S9 | Left edge, lower half |
| florals.lotusRow | `lotus-row.webp` | 1080×520 | yes | S3, S8 | Bottom edge |
| florals.vineRight | `blossom-vine-laburnum.webp` | 520×1500 | yes | S10 | Right edge |
| decor.latkan | `bead-latkan.webp` | 120×1000 | yes | S3 (×2 at different scales) | Hangs from the top |
| decor.stillLife | `brass-still-life.webp` | 1080×700 | yes | S10 | Bottom |
| events.mehndi | `event-mehndi.webp` | 1080×1920 | no (cream bg) | S5 | Full card art with empty text area |
| events.sangeet | `event-sangeet.webp` | 1080×1920 | no | S5 | ″ |
| events.haldi | `event-haldi.webp` | 1080×1920 | no | S5 | ″ |
| events.shubhVivah | `event-shubh-vivah.webp` | 1080×1920 | no | S5 | ″ |
| og | `/og-image.jpg` | 1200×630 | no | meta | Generated: `npm run og:build` (dev page /?og: hero art + names/date from wedding.ts) |
| photos | `/photos/prewedding/*.jpg` | ~1600 long edge | no | S6 | Couple's real photos |
| audio | `/audio/theme.mp3` | 128kbps, 1–3 min loop | – | Music | Royalty-free (YouTube Audio Library, Pixabay Music, Uppbeat) |

## Prompts (append to the style prefix)
**hero-bg** — `soft sage and mint green watercolour wash background with a very faint, pale blush-pink floral damask pattern, subtle paper texture, gentle vignette, lighter in the centre, portrait 9:19.5, no objects`

**hero-arch-frame** — `a thin ornamental cream-white scalloped Mughal arch frame outline, delicate filigree, only the frame, empty inside, portrait` + suffix

**marigold-string** — `a single vertical hanging string of orange, yellow and red marigold flowers with small green leaves, festive Indian toran, straight vertical` + suffix

**brass-bell** — `a single antique brass Indian temple bell hanging from a short chain, warm gold patina, front view` + suffix

**ganesha-lotus** — `a gentle, auspicious depiction of Lord Ganesha seated in padmasana on a large blooming pink lotus, soft peach skin tone, ornate green and gold crown, green dhoti, four hands with modak and blessing gesture, serene expression, reverent and traditional` + suffix

**palace-peacock-scene** — `the bottom portion of a landscape: white Rajput marble chhatri domes with arches on the right, two Indian peacocks (one perched on a ledge, one on the ground) with blue-green plumage, lush banana leaves and palms across the full width, composition fades out softly at the top edge` + suffix

**peony-cluster-a** — `a corner cluster of large embroidered-texture pink and crimson peonies with golden yellow centres, one long green parrot-feather-like leaf, small gold fern sprigs, arranged to fill a top-left corner, flowing diagonally` + suffix

**peony-cluster-b** — `a cascading arrangement of pink peonies, a half-open lotus bud, olive leaves and golden sprigs, arranged to rise from a bottom-right corner` + suffix

**blossom-vine-yellow** — `a delicate trailing vine of small yellow blossoms, pink cherry flowers and thin green leaves hanging down vertically from the top` + suffix

**peony-cluster-c** — `a vertical side arrangement of soft pink peonies and rose buds with sage leaves, arranged along a left edge` + suffix

**lotus-row** — `three pink lotus flowers in full bloom on long straight stems standing in a row, the middle one largest, a few lotus buds, viewed from the side` + suffix

**blossom-vine-laburnum** — `a tall vertical vine of pink and white blossoms with drooping clusters of yellow laburnum (amaltas) flowers and green leaves, arranged along a right edge` + suffix

**bead-latkan** — `a single long thin vertical string of tiny gold and maroon beads ending in a small brass bell-shaped tassel (latkan), Indian decorative hanging` + suffix

**brass-still-life** — `a still-life row of carved dark wooden side stools, potted plants with pink and white flowers, a brass elephant figurine, a brass oil lamp (diya stand) and a brass urli with flowers, arranged horizontally as a ground-level vignette` + suffix

**event-mehndi** — `vertical invitation card art on a warm cream background (#FAF7E8): a pomegranate branch with ripe red pomegranates, roses and green leaves climbing up the entire right edge, small wildflowers at the bottom right; the left 60% of the card is completely empty cream space for text, portrait 9:16`

**event-sangeet** — `vertical invitation card art on a warm cream background: a vintage gramophone with a large cream flower-shaped horn sitting on a carved wooden side table at the bottom-left, surrounded by pomegranates, roses and pink blossoms, two thin strings of hanging beads at the top-left; the upper right 60% is empty cream space for text, portrait 9:16`

**event-haldi** — `vertical invitation card art on a warm cream background: yellow roses climbing down the top-right corner, a colourful embroidered Rajasthani umbrella (chhatri) with mirror work at the bottom-left, surrounded by marigolds, zinnias and yellow flowers along the bottom; the middle upper area is empty cream space for text, portrait 9:16`

**event-shubh-vivah** — `vertical invitation card art on a warm cream background: thin hanging strings of small brass bells at the top-left, along the bottom a still-life of carved wooden stools, potted pink and white flowers, a brass elephant, brass lamps and blue hydrangeas; the upper right 60% is empty cream space for text, portrait 9:16`

## Key aliases
This table's keys are the **source of truth**. Names used in `03-sections-spec.md` (bellsLeft/Right, latkans, peonyTopLeftAlt,
peonyTopRight, peonyTopRightSmall, peonyRight) are aliases resolved in `assets.ts`; see the alias table at the end of doc 03.

## Placeholders (until art arrives)
`<Art name="florals.lotusRow" />` reads `assets.ts`:
```
{ src?: string; placeholder: { shape: 'corner'|'edge'|'row'|'full'|'object'; tint: string[] } }
```
- If `src` is missing → render a soft, blurred blob composition in the tint colours, roughly the size and position
  of the real art (looks intentional, never broken). In **dev only**, overlay a 1px dashed outline and a tiny label with the key.
- Hero fallback: mint gradient + a simple inline-SVG Ganesha silhouette placeholder (a circle + lotus shape), labelled in dev.
- Event cards fallback: cream card + a tinted vertical botanical blob on the art side, in that event's colour theme.
