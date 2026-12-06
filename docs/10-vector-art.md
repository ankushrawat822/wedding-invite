# 10 · MA — Vector Artwork (in-repo, original)

**Status:** MA is the current milestone. M1 is built and committed (`c3b08f8`) but paused/unapproved until MA is approved.
All artwork is now **generated in this repo as original vector art** in the genre of the reference (hand-painted Indian wedding /
Indo-Mughal botanical; embroidered-texture peonies; watercolour washes; antique gold). The reference frames are used for style,
palette, scale and placement only; nothing is traced or copied. Conventions: `.claude/skills/svg-illustrator/SKILL.md`.

## System
| Layer | Where | What |
|---|---|---|
| Primitives | `src/art/primitives/` | seeded RNG, palette, smooth-path geometry, parametric petal/leaf/peony/rose/lotus/bud/marigold, brass gradients, watercolour filters + washes, embroidered hatch |
| Pieces | `src/art/pieces/` | one composition per asset (complete `<svg>`) |
| Registry | `src/art/registry.tsx` | `vectorPieces` = inline React (animated parts) · `rasterPieces` = pre-rendered to WebP |
| Build | `npm run art:build` → `scripts/art-build.tsx` | React → static SVG → svgo → resvg (2×) → sharp WebP → `public/art/<docs/07 name>` + `src/art/built.json` |
| Swap | `src/content/assets.ts` | keys never change. `src` precedence: manual `src` → built WebP → inline vector → soft placeholder. Dropping a raster in `public/art/` + `/swap-assets` replaces any piece |
| Review | `/?art` (dev only) | each piece beside its reference crop; screenshots in `qa/shots/art-*.png`; fidelity-reviewer judges style |

Design canvas = docs/07 size ÷ 2 (hero bg 540×1170 → 1080×2340). Inline (animated) pieces: bells, marigold strings, latkans,
scroll rods, monogram. Everything filter-heavy is pre-rendered (SVG filters are slow on phones).

## Batches (stop for owner review after each)
| Batch | Pieces | Reference crops |
|---|---|---|
| **A** | primitives (all) · brass bell · marigold string · bead latkan · lotus row · scroll rods polish · pipeline + gallery | frame 01 (bells/strings), 12 (latkans), 13/27 (lotus row), 09 (rods) |
| B | peony clusters A/B/C · yellow blossom vine · laburnum vine · peony right/left variants | 05, 06, 13, 23, 27, 30 |
| C | Ganesha on lotus · hero bg wash · arch frame · palace/peacock/banana scene | 01, 03, 04 |
| D | 4 event cards (Mehndi, Sangeet, Haldi, Shubh Vivah) · brass still life · og-image | 14–18, 30, 31 |

## Acceptance per piece
Rated **close match in style** by the fidelity-reviewer: palette, richness of detail, line quality, scale, placement (not exact
likeness); no console errors; raster ≤ ~350KB; inline pieces ≤ ~250 elements, no filters, animate via transform only.

## Polish backlog (handle in M7 unless noted)
Items the fidelity-reviewer still rated "needs work" after batch B. The owner approved batch B as-is; do **not** fix these before M7.
| Item | Detail |
|---|---|
| Solo peony glossiness | Petal fills still use smooth gradients (pale centre glow) and read vector-glossy; target 3–4 flat thread bands per petal and a lower centre highlight (~0.25). |
| Cluster C rose | The rose is a plain concentric disc beside the peonies; give it the frilled/stitched treatment and fix the hard crop at the left canvas edge. |
| Yellow vine saturation / density | Racemes are too dense and saturated (lemon) and the blossoms too bright/uniform; aim for a softer painterly yellow (~#d9c84a) and muted roses. |
| Laburnum even spacing | Reads as a ladder of evenly spaced blossom + leaf pairs; vary spacing (~90–160 units) with ±8° rotation and clumping. |
| Family / RSVP placement → **M2** | Layouts for S4 and S9 are still M0 stubs (family cluster B scale/crop, RSVP cluster A/C placement and opacity); handled when those sections are built in M2. Also fix the "UMAID BHAWAN" title overlapping the venue vine (smaller clamp / wrap). |

### Added after batch C (reviewer "needs work", deferred to M7)
| Item | Detail |
|---|---|
| Hero background wash | Still a smooth gradient with soft blobs; raise damask/blotch opacity (~0.10 → ~0.18) and add 4–6% paper grain for a denser textured floral-leaf damask. |
| Arch frame | Thin and low-contrast; stroke ~2.5px in ~#CDBB86, ornate cartouche corners, and carry the arch across the full top. |
| Peacocks | Flat vector shapes next to the reference's painterly birds; add feather detail, barring and shading. |
| Hero at 320 | Video frame still covers most of the dome/peacock scene; narrow to ~62% and raise the scene ~40px so the domes clear the frame. |
| Video frame border | Gradient border slightly glossier than the rest of the art; flatten a little. |

## Batch D notes (event cards, still life, og-image)
- **Event cards** (`src/art/pieces/events/EventCards.tsx`) are opaque 540×960 art with **no text baked in**; live text is `src/sections/Celebrations/parts/EventCard.tsx`
  (reused by the M3 carousel), sized in container-query units so it scales with the card. Text zones (art stays empty there): Mehndi left 5–65% / top 22%; Sangeet right 36–96% / top 15%;
  Haldi left 6–74% / top 17%; Shubh Vivah right 33–98% / top 14%. A Playwright test checks the text fits at 192px (320px phones) and 240px (390px phones).
- **Brass still life** (`StillLifeGroup`) is shared: pre-rendered as `brass-still-life.webp` for the Venue section and embedded (scaled 1.2×) in the Shubh Vivah card.
- **og-image:** `npm run og:build` screenshots the dev page `/?og` (live text from `wedding.ts`) into `public/og-image.jpg` (1200×630). Re-run it after changing names/dates.
  `index.html` meta (og/twitter) is filled by the `og-meta` Vite plugin from `wedding.ts` + **`VITE_SITE_URL`** (must be an absolute https URL in Vercel, or previews won't show the image).

### Added after batch D (reviewer "needs work", deferred to M7)
| Item | Detail |
|---|---|
| Mehndi card | Right-edge vine is thin and uniform; widen the band toward the bottom (~30% → ~40% of card width), add 6–8 leaf/bud clusters and one large peony near 85% height. |
| Sangeet card | Gramophone horn and table read small/pale; scale up ~1.4×, deepen the cream horn, and thicken the left-edge blossom spray (dense pink clusters down the whole left side). |
| Brass still life | Elephant and stool legs still look crude (barrel-like); needs sculpted legs. Left/right edges are now feathered (done); consider also a soft bottom ground shadow. |
| Haldi / Shubh Vivah | Rated close match. Optional: Shubh Vivah bottom scene a touch flat and bead chains thin. |

### M2 reviewer notes (not actioned)
- Blessings rated "needs work" (whitespace above the text, latkan beads brighter than the reference's dark bronze): layout kept because in frame 12 the text sits directly under the latkan tassels, as ours does; the bead colour can be toned toward bronze in M7.
- Family vine was enlarged (w 40% → 56%) after review. RSVP and Venue rated close match.
