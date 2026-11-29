# CLAUDE.md — Digital Wedding Invitation ("Shaadi Invite")

You are building a **mobile-first, single-page digital Indian wedding invitation website**.
It must replicate, as closely as possible, the UI and UX of the reference screen recording
(frames in `reference/frames/`, motion strips in `reference/motion/`). All names, dates and
places are dummy values defined in `docs/06-content.md`.

## Read these before writing code
| Doc | What it holds |
|---|---|
| `docs/01-product-overview.md` | What the site is, the 10 sections in order, guest journey |
| `docs/02-design-system.md` | Colours, fonts, spacing, radii, shadows, layout tokens |
| `docs/03-sections-spec.md` | Pixel-level spec of every section + its interactions |
| `docs/04-motion-spec.md` | Every animation with timings/easing |
| `docs/05-architecture.md` | Stack, folder structure, data layer, Supabase schema |
| `docs/06-content.md` | All copy + dummy data (single source of truth → `src/content/wedding.ts`) |
| `docs/07-assets-and-ai-prompts.md` | Every illustration/photo/audio file, sizes, AI prompts, placeholders |
| `docs/08-build-plan.md` | Milestones with acceptance criteria — follow in order |
| `docs/09-qa-checklist.md` | Final QA list |
| `reference/FRAMES.md` | Index of reference images and what each shows |

## Stack (decided — do not swap without asking)
- Vite + React + TypeScript (strict)
- Tailwind CSS v4 (`@tailwindcss/vite`) with design tokens in CSS `@theme`
- `motion` (Framer Motion's current package, import from `motion/react`) for animation
- `embla-carousel-react` for both carousels
- `@supabase/supabase-js` for wishes + photo uploads (with a local mock fallback)
- Art pipeline (dev deps): `@resvg/resvg-js`, `sharp`, `svgo`, `tsx` (see docs/10)
- Google Fonts: **Cinzel**, **Cormorant Garamond**, **Tiro Devanagari Hindi**
- No UI kits (no MUI/shadcn/Chakra). Everything is custom to match the reference.

Use the latest stable versions; check the installed version's docs before using an API you are unsure of.

## Owner decisions (override anything in docs that disagrees)
- **Frames win over docs** wherever they disagree. Deliberate additions that stay though not in the video: music toggle,
  event detail sheet, "See all wishes", Supabase.
- No tap ripple (it's the recorder's touch indicator); subtle `:active` states only.
- Nothing may overflow at 320px (use `clamp()`, allow wrapping).
- Heading font is **Cinzel Decorative** (display names, titles, ordinals); body/eyebrows are Cormorant Garamond. If a title overflows at 320px, shrink its `clamp()` size, never change the font.
- Detailed changes are recorded in docs 02, 03 (incl. alias table), 04, 05, 07.

## Golden rules
1. **Reference first.** Before building or changing a section, open its reference frames
   (see `reference/FRAMES.md`) and match layout, proportions, type sizes, spacing and colours.
   Ignore the presenter's face, the "Ye wedding invite toh next level hai" caption, the
   Instagram watermark "@SWAPSAYS_WTF", red annotation circles and the final Instagram outro —
   those are video-editing overlays, NOT part of the website.
2. **Mobile-first at 390×844.** The site is a centered column (`max-width: 440px`) on a beige
   page. On desktop the column stays centered; the beige background fills the rest.
3. **All copy comes from `src/content/wedding.ts`.** No hard-coded names/dates in components.
4. **Artwork is swappable and generated in-repo (MA).** Every illustration is referenced through `src/content/assets.ts` (`<Art name=…/>`). Art is original vector work in `src/art/` (conventions: skill `svg-illustrator`, plan: `docs/10-vector-art.md`); filter-heavy pieces are pre-rendered by `npm run art:build` to the exact doc 07 file names, animated parts stay inline SVG. A dropped raster or `src` always overrides the generated piece. Never leave a broken image (placeholders remain the last fallback).
5. **Motion must feel soft and premium**: ease-out curves, no bouncy springs on text,
   respect `prefers-reduced-motion` everywhere.
6. **Works without Supabase.** If `VITE_SUPABASE_URL` is empty, the data layer uses the
   localStorage mock adapter so the site is fully demo-able.
7. **Milestones are gated.** Finish one milestone from `docs/08-build-plan.md`, run its checks,
   show the user what to test, then STOP and wait for approval before the next one.
8. Never commit `.env.local` or keys. Keep components small (< ~200 lines); one folder per section.

## Commands (once scaffolded)
- `npm run dev` — dev server (test on phone via `--host`)
- `npm run build && npm run preview` — production check
- `npm run lint` / `npm run typecheck`
- `npm run art:build` — pre-render raster art (resvg + sharp + svgo) into `public/art/` + `src/art/built.json`; dev gallery at `/?art`
- `npm run shots` — Playwright screenshots of every section at 390×844 into `qa/shots/` (set this up in Milestone 1)

## Project slash commands & agents
- `/milestone <n>` — build milestone n following the plan, then stop for review
- `/visual-check <section>` — screenshot a section and compare against reference frames
- `/swap-assets` — wire newly dropped artwork from `public/art/` into `assets.ts`
- Subagent `fidelity-reviewer` — independent visual comparison against reference frames
- Skill `invite-section-builder` — checklist used whenever a section is built or changed
