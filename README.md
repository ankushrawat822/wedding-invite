# Shaadi Invite — digital wedding invitation

Mobile-first, single-page Indian wedding invitation (Vite + React + TypeScript + Tailwind v4 + motion + Embla).
Project rules live in `CLAUDE.md`; specs in `docs/`; reference frames in `reference/`.

## Quick start
```bash
npm install
npm run dev -- --host      # test on your phone via the LAN URL
npm run build && npm run preview
```

| Script | What it does |
|---|---|
| `npm run typecheck` / `npm run lint` | TypeScript (strict) and ESLint |
| `npm run test` | Vitest (utils) |
| `npm run shots` | Playwright: 390×844 screenshot per section into `qa/shots/`, a 320/390/440 overflow check and the font comparison |

Dev-only URLs: `/?fonts` (Cinzel vs Cinzel Decorative), `/?outlines` (dashed outlines + labels on art placeholders).

## Content & art
- All copy/data: `src/content/wedding.ts` (mirrors `docs/06-content.md`).
- All artwork: `src/content/assets.ts`. Drop files into `public/art/` and run `/swap-assets`. Until then placeholders render.

## Supabase (Milestone 6)
Copy `.env.example` to `.env.local` and fill `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY`. Without them the site uses a
localStorage mock. Full setup, moderation and album-download steps are added in Milestone 6.

## Deploy
Static site (Vercel/Netlify). Set the three `VITE_*` env vars. Details added in Milestone 7.
