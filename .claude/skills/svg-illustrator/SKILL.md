---
name: svg-illustrator
description: Art conventions for the in-repo vector artwork (src/art/). Use whenever creating or changing any illustration, primitive, piece or the art build pipeline for the wedding invitation.
---
# SVG illustrator — our art conventions

We draw ORIGINAL vector art in the genre of hand-painted Indian wedding / Indo-Mughal botanical illustration
(embroidered-texture peonies, watercolour washes, antique gold). The reference frames are for **style, palette,
scale and placement only** — never trace or copy the original artist's drawings.

## Workflow for every piece
1. Look at the reference frame crop(s) listed in `docs/10-vector-art.md` for that piece. Write 3 facts to match
   (palette, scale relative to the card, placement/bleed).
2. Compose it from `src/art/primitives/` (never hand-place 200 paths). Seeds make it look hand-made but deterministic.
3. Register it in `src/art/registry.tsx` (`vectorPieces` for inline/animated, `rasterPieces` for pre-rendered).
4. `npm run art:build` (raster pieces) → check `/?art` gallery → `npm run shots` → fidelity-reviewer.
5. Iterate until "close match" in style (palette, richness, line quality, scale, placement — not exact likeness).

## Palette (literal hex only — resvg has no CSS variables)
Use `src/art/primitives/palette.ts`; it extends docs/02 tokens. Never invent off-palette colours.
- Petal pinks: deep `#B8325A`, mid `#D9607F`, light `#F0A8B8`, blush `#F8D4DA`. Lotus: base `#C2559A`, mid `#E39AC6`, tip `#F6CCE4`.
- Foliage: dark `#35482B`, mid `#4F6B3E`, light `#7E9A5A`, pale `#A9BE86`.
- Antique gold / brass: `#6E4F1F` dark, `#B8893E` mid, `#E9C77E` light, `#F6E2A8` highlight.
- Marigold: `#E8821E`, `#F2A51F`, `#F6C23E`, `#D4541E`. Cream paper `#FAF7E8`.

## Layer order (back → front)
wash/background → stems & branches → back leaves → back petals → mid petals → front petals → centres/stamens →
highlights/veins → rim strokes → specular glints. Shadows are translucent darker washes UNDER the form, never black.

## Stroke weights (in design units, 1 unit = 1 CSS px at 390 wide)
Rim 0.6–0.9 (colour = darker tone of the fill, 40–60% opacity) · veins/hatch 0.35–0.5 (30–45% opacity) ·
stems 1.5–6 tapered · metal engraving 0.5 · never use pure black strokes.

## Faking watercolour
- Soft translucent washes: draw the same shape 2–3× at 0.18–0.35 opacity, slightly scaled/offset (`<Wash>`).
- Ragged pigment edges: `feTurbulence` (baseFrequency 0.03–0.05, 2–3 octaves) → `feDisplacementMap` scale 2–4
  (`WatercolorDefs` → `url(#…wcEdge)`).
- Blooms: a blurred (`stdDeviation` 1–2.5) lighter copy under the shape. Paper grain only on OPAQUE pieces (hero bg, event cards).
- Embroidered petals: fine parallel "satin-stitch" strokes that follow the petal contour (`<Hatch>`), 0.35–0.5 wide, 30–45% opacity.

## File layout
```
src/art/primitives/  palette, rng, geometry, petal, defs, embroidery, flowers, index   (reusable generators)
src/art/pieces/<Name>.tsx   one composition per asset (returns a complete <svg>)
src/art/registry.tsx        which pieces are inline (animated) vs pre-rendered raster
src/art/built.json          manifest written by `npm run art:build` (which public/art/*.webp exist)
scripts/art-build.tsx       render → svgo → resvg → sharp → public/art/<exact docs/07 file name>
```
Design canvas = docs/07 size ÷ 2 (e.g. lotus row 540×260 → 1080×520). Raster pieces render at that 2× size.

## Performance rules
- SVG filters are slow on phones → **filter-heavy pieces are pre-rendered to WebP** by `art:build` and committed.
- Only animated parts stay inline SVG: each bell, each marigold string, each latkan, scroll rods, monogram.
  Inline pieces: NO filters, ≤ ~250 elements each, gradients via shared defs, animate with CSS `transform` only.
- Every `<defs>` id must be unique per instance (`useUid`) — several instances share one page.
- All pieces deterministic: same seed → same output (use `rng(seed)`, never `Math.random()`).
- Keep each WebP ≤ ~350KB (hero bg ≤ 450KB). Assets stay swappable: `assets.ts` keys never change; a dropped raster wins.
