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
