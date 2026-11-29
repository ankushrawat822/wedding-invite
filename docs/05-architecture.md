# 05 · Architecture

## Stack
| Concern | Choice | Why |
|---|---|---|
| Build | Vite + React + TypeScript (strict) | Static single page; fast; deploys anywhere |
| Styling | Tailwind CSS v4 + CSS `@theme` tokens | Tokens from `02-design-system.md` |
| Animation | `motion` (`motion/react`) | Layout/shared-element transitions, viewport reveals |
| Carousels | `embla-carousel-react` | Snap, peeking slides, scroll-progress API for scale effect |
| Icons | `lucide-react` (strokeWidth 1.25) | Thin outline icons |
| Backend | Supabase (Postgres + Storage) | Wishes + guest photo uploads; free tier |
| Image compression | Canvas API (own util) or `browser-image-compression` | Shrink phone photos before upload |
| Testing | Vitest (utils) + Playwright (screenshots/E2E) | Visual parity checks vs reference frames |
| Hosting | Vercel or Netlify (static) | Env vars for Supabase keys |

## Folder structure
```
/
├─ public/
│  ├─ art/                 # final illustrations (PNG/WebP with transparency) — see 07-assets doc
│  ├─ photos/prewedding/   # 01.jpg … 08.jpg (couple's photos)
│  ├─ audio/theme.mp3      # royalty-free instrumental
│  └─ og-image.jpg         # 1200×630 WhatsApp/social preview
├─ src/
│  ├─ content/
│  │  ├─ wedding.ts        # ALL copy + data (from 06-content.md), typed
│  │  └─ assets.ts         # map of art keys → file paths + placeholder config
│  ├─ styles/theme.css     # @theme tokens, fonts, paper grain
│  ├─ lib/
│  │  ├─ motion.ts         # easing/duration tokens, shared variants
│  │  ├─ calendar.ts       # Google Calendar URL + .ics builder (IST timezone, VALARM -P1D)
│  │  ├─ maps.ts           # Google Maps URL builder
│  │  ├─ audioFocus.ts     # video-sound ↔ background-music coordination (hero video, MusicToggle)
│  │  ├─ graphemes.ts      # Intl.Segmenter helper for Devanagari typewriter
│  │  ├─ compressImage.ts
│  │  └─ data/
│  │     ├─ types.ts       # Wish, UploadedPhoto, DataAdapter interface
│  │     ├─ supabaseAdapter.ts
│  │     ├─ mockAdapter.ts # localStorage + seeded wishes, fake upload progress
│  │     └─ index.ts       # picks adapter based on env
│  ├─ hooks/  (useInView, useReducedMotion, useMusic, useBodyScrollLock, useEmblaScale)
│  ├─ components/
│  │  ├─ ui/   (Eyebrow, SectionTitle, ItalicLead, Pill, Field, CarouselArrows, Dots, SuccessLine, Art, SectionCard)
│  │  ├─ Monogram.tsx
│  │  ├─ ScrollRod.tsx
│  │  ├─ PetalShower.tsx   # canvas
│  │  ├─ CalendarPopover.tsx
│  │  ├─ Lightbox.tsx
│  │  └─ MusicToggle.tsx
│  ├─ sections/
│  │  ├─ Hero/ · ScrollInvite/ · Blessings/ · FamilyInvite/ · Celebrations/
│  │  ├─ PreWedding/ · Wishes/ · SharePhotos/ · Rsvp/ · Venue/
│  ├─ App.tsx              # renders sections in order + MusicToggle + PetalShower portal
│  └─ main.tsx
├─ qa/
│  ├─ shots.spec.ts        # Playwright: 390×844 screenshot per section → qa/shots/
│  └─ shots/               # (gitignored)
├─ supabase/
│  └─ schema.sql           # tables, RLS policies, storage bucket + policies
├─ reference/              # from the kit (frames + motion strips) — read-only
└─ docs/                   # from the kit
```

## Data layer
```ts
interface DataAdapter {
  listWishes(limit: number): Promise<Wish[]>;           // newest first, approved only
  addWish(input: { name: string; message: string }): Promise<Wish>;
  uploadPhoto(file: Blob, meta: { originalName: string }, onProgress: (pct: number) => void): Promise<UploadedPhoto>;
}
```
- `index.ts` exports `data` = Supabase adapter if `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are set, otherwise the mock.
- The mock seeds the 2 sample wishes from `06-content.md`, persists new wishes to `localStorage`, and simulates
  upload progress (~1.2s per photo) using object URLs.
- Optimistic UI for wishes: insert locally right away and roll back with an error line if the request fails.

## Supabase design (Claude Code writes `supabase/schema.sql` from this)
**Table `wishes`**
| column | type | notes |
|---|---|---|
| id | uuid pk default gen_random_uuid() | |
| name | text not null | check length 1–40 |
| message | text not null | check length 2–300 |
| approved | boolean not null default true | couple can hide spam from the dashboard |
| created_at | timestamptz default now() | |

RLS: enable. `anon` may **insert** (with the length checks) and **select where approved = true**. No update/delete for anon.

**Table `photos`**
| column | type | notes |
|---|---|---|
| id | uuid pk | |
| storage_path | text not null | path inside the bucket |
| original_name | text | |
| created_at | timestamptz default now() | |

RLS: `anon` may **insert** only. **Client must insert with `return=minimal` (supabase-js: no `.select()` after `.insert()`)**, since anon has no select. No select (guests only see their own session's thumbnails, which come from local object URLs).

**Storage bucket `wedding-album`**: private. Policy: `anon` may **insert** objects under `guest-uploads/` with
mime type `image/*` and size ≤ 5MB (after compression). No anon read. The couple downloads from the Supabase dashboard.
Filenames: `guest-uploads/{yyyy-mm-dd}/{uuid}.jpg`.

Abuse protection (v1, lightweight): a honeypot field, client throttling (1 wish per 20s, 30 photos per session), and DB length
checks. Document in the README how the couple can flip `approved=false` on spam.

## Environment
`.env.example`
```
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
VITE_SITE_URL=https://your-invite.vercel.app
```

## SEO / sharing
`index.html`: title "{Groom} & {Bride} · Wedding Invitation", description, `og:image` (1200×630 from the hero art), `theme-color`
`#E4D6BC`, `viewport-fit=cover`. Add `<meta name="robots" content="noindex">` (private invite).

## Accessibility
- Semantic landmarks: each section is a `<section aria-labelledby>`.
- The scroll is a real button. Carousels have `aria-roledescription="carousel"`, slides are labelled "2 of 4", and arrows have labels.
- Lightbox/detail sheet: focus trap, Esc to close, focus returns to the trigger.
- Decorative art has `alt=""`. The Ganesha image has alt "Lord Ganesha seated on a lotus".
- Contrast: body text on paper must reach at least 4.5:1. Muted micro-hints are decorative duplicates, so they're fine.
- Devanagari text has `lang="hi"`.
