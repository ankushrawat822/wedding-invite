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
| `npm run shots` | Playwright: 390×844 screenshot per section into `qa/shots/`, a 320/390/440 overflow check and a 320px display-heading fit check |

Dev-only URLs: `/?outlines` (dashed outlines + labels on art placeholders).

## Content & art
- All copy/data: `src/content/wedding.ts` (mirrors `docs/06-content.md`).
- All artwork: `src/content/assets.ts`. Drop files into `public/art/` and run `/swap-assets`. Until then placeholders render.

## Hero video (optional)
The hero has a video slot under Ganesha. Until you add a video it shows a cream/sage poster with a gold play button and the caption
"A little glimpse of our story". To add yours, edit `hero.video` in `src/content/wedding.ts`:

```ts
video: { src: '/video/story.mp4', poster: '/video/story-poster.jpg', aspectRatio: '16 / 9', caption: '…', … }
```

**Preparing the file**
- **Format:** MP4 with **H.264** video + AAC audio (plays everywhere, including iPhone Safari). Add `-movflags +faststart` so it starts before it fully downloads.
- **Size:** **720p** (1280×720), ideally **under 10 MB** (about 15–30 s at ~2–3 Mbps). Guests open the invite on mobile data.
- **Poster:** a JPG of the same aspect ratio (e.g. 1280×720, under ~150 KB). It shows until the video plays.
- **Example (ffmpeg):**
  `ffmpeg -i input.mov -vf scale=-2:720 -c:v libx264 -crf 26 -preset slow -c:a aac -b:a 96k -movflags +faststart public/video/story.mp4`
  and `ffmpeg -i public/video/story.mp4 -frames:v 1 -vf scale=1280:-2 public/video/story-poster.jpg`
- **Where:** a local file goes in `public/video/` (`src: '/video/story.mp4'`).
- **Larger or longer videos:** host them externally and paste the URL into `src` — e.g. **Supabase Storage** (public bucket) or **Cloudinary**
  (use an `f_auto,q_auto,w_1280` transformation URL). Vercel's free tier is fine for a ~10 MB file but is not a video CDN.
- **Behaviour:** autoplays muted + loop while it is on screen, pauses when scrolled away; the speaker button turns sound on (the background
  music pauses while the video has sound). With "reduce motion" enabled it never autoplays — guests tap the play button.
- **Frame:** `frame: 'rounded'` (default) or `'arch'` (soft Mughal arch top). Preview any file without editing content:
  `http://localhost:5173/?videoSrc=/video/story.mp4` (dev only).

## Supabase (Milestone 6)
Copy `.env.example` to `.env.local` and fill `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY`. Without them the site uses a
localStorage mock. Full setup, moderation and album-download steps are added in Milestone 6.

## Deploy
Static site (Vercel/Netlify). Set the three `VITE_*` env vars. Details added in Milestone 7.
