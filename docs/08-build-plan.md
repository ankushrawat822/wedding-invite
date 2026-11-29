# 08 · Build Plan (milestones)

Work strictly in order. After each milestone:
1. Run `npm run typecheck && npm run lint && npm run build`.
2. Run `npm run shots`, then the `fidelity-reviewer` subagent for the sections touched.
3. Fix anything it rates below "close match".
4. Post a short summary: what was built, what to test on the phone (`npm run dev -- --host`), and any known gaps.
5. **Stop and wait for the user's approval** before starting the next milestone.

---

### M0 · Foundation
- Scaffold Vite React TS. Add Tailwind v4, motion, embla, lucide-react, supabase-js, Playwright, Vitest, ESLint + Prettier.
- `theme.css` with all tokens from doc 02, Google Fonts (Cinzel, Cormorant Garamond incl. italic 400/500, Tiro Devanagari Hindi), paper grain.
- `wedding.ts` (typed, all content from doc 06) and `assets.ts` with every key from doc 07 (no `src` yet) + `<Art>` placeholder component.
- UI primitives: SectionCard, Eyebrow, SectionTitle, ItalicLead, Pill, Field, CarouselArrows, Dots, SuccessLine.
- `App.tsx` renders 10 section stubs in order (title only) inside the 440px column on the beige page.
- Playwright `qa/shots.spec.ts`: 390×844, scrolls to each `section[data-section]` and saves `qa/shots/{nn}-{name}.png`; `npm run shots` script.
- `.env.example`, `.gitignore`, README skeleton.
**Accept:** page shows 10 correctly spaced cream cards / headers on beige with the right fonts; shots generated.

### M1 · Hero + Scroll Invitation (the "wow" moment)
- S1 complete with layered art (placeholders), mantra/shloka typewriter (grapheme-safe), bell sway, Ganesha float.
- S2: `Monogram` SVG, `ScrollRod`, closed state + pulse, press ripple, unroll animation, content stagger, `PetalShower` canvas,
  `sessionStorage` open state.
- `calendar.ts` (Google URL + .ics with VTIMEZONE/TZID Asia/Kolkata or UTC conversion, VALARM −P1D) + unit tests, `CalendarPopover`.
**Accept:** matches frames 01–10. The unroll + petals feel like `scroll-tap-and-unroll.jpg` / `petal-shower.jpg`. The .ics imports
correctly in Google Calendar & Apple Calendar (test on an iPhone if possible). 60fps on a phone.

### M2 · Static story sections
- S3 Blessings (latkans sway, lotus row), S4 Family Invitation, S9 RSVP (tel links), S10 Venue (maps link).
- Section reveal animation (M4) applied to all sections built so far.
**Accept:** matches frames 12, 13, 29, 30, 31.

### M3 · The Celebrations
- Embla carousel with peeking slides and continuous scale/opacity, 4 event cards (art placeholder + text layout per event),
  synced name/date/colour-theme pill, arrows + dots.
- Event detail sheet with shared-layout zoom, per-event Add to calendar, close via X/backdrop/Esc/swipe-down.
**Accept:** matches frames 14–18 and the swipe strips; detail sheet opens/closes smoothly; keyboard accessible.

### M4 · Pre-Wedding Shoot
- Photo carousel (single + stacked collage + caption slide), arrows + dots, lightbox with counter, swipe, keys, scroll lock, focus trap.
**Accept:** matches frames 19–22 and `prewedding-lightbox.jpg`.

### M5 · Wishes + Share Photos (mock data)
- `DataAdapter` + `mockAdapter`. S7 form, validation, honeypot, Sending… state (min 600ms), success line, animated list.
- S8 dropzone (tap + drag/drop), client compression, thumbnails with progress → check badge, count line, retry on failure.
**Accept:** matches frames 23–28 and the motion strips; works fully offline with mock data.

### M6 · Supabase
- Write `supabase/schema.sql` from doc 05 (tables, constraints, RLS, bucket + storage policies, seed wishes).
- `supabaseAdapter` (wishes list/insert, photo upload with progress using the storage upload + metadata row insert).
- README: step-by-step for creating the Supabase project, running the SQL, setting env vars, moderating spam,
  downloading the album.
**Accept:** with real keys, wishes persist across devices, photos land in the bucket, anon cannot read photos or delete anything.
Without keys the mock still works.

### M7 · Music, polish, performance, deploy
- `MusicToggle` + `useMusic` (start on scroll tap, fade in, persist mute, pause on hidden).
- Reduced-motion pass, focus states, a11y audit (axe via Playwright), Lighthouse mobile ≥ 90 perf / 100 a11y where feasible.
- Image optimisation (responsive `srcset` for photos, `loading="lazy"` below the fold, preload hero art + fonts).
- OG/meta tags, favicon (monogram), `noindex`.
- Deploy guide for Vercel (env vars) and a final full-page fidelity review against ALL frames.
**Accept:** `docs/09-qa-checklist.md` fully ticked.

### M8 (optional, ask first) · Couple's album page
- `/album` route protected by a Supabase magic-link login for 2 whitelisted emails; grid of all photos (signed URLs) + all wishes
  with hide/unhide; "Download all" as zip.
