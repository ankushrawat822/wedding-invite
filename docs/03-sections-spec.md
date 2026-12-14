# 03 · Sections Spec

Measurements assume a 390px-wide viewport. In this doc, text in quotes is the **reference wording**, with
`{content.*}` placeholders pointing to `docs/06-content.md`. The reference shows "Vivek & Tanya / Rambagh
Palace". Our dummy data uses different names, but the **layout and wording patterns stay identical**.
Each section lists its reference frames. Open them before you build it.

> **Precedence (owner decision):** where the reference frames and these docs disagree, **the frames win**. The only
> deliberate additions that stay although they aren't in the video: **music toggle, event detail sheet, "See all wishes",
> Supabase**. Measurements marked "(measured)" were taken from the 720px frames (~1.66px per CSS px at a 390px column).

---

## S1 · Ganesha Invocation (Hero)
**Frames:** `01-hero-ganesha-initial`, `02-hero-typewriter-om`, `03-hero-shloka-complete`, `04-hero-scrolling-to-invite`
**Motion:** `reference/motion/hero-typewriter.jpg`

Card height: `100svh - 28px` (fills the first screen; 12px page margin around).

Layers, back to front:
1. **Background:** mint/sage watercolour wash with faint pale-pink floral pattern (`art.hero.bg`).
   Fallback: radial gradients from `--color-hero-mint-1` to `--color-hero-mint-2`.
2. **Top frame:** a thin cream scalloped/arched border inset ~10px from the card edges (`art.hero.frame`).
3. **Garlands & bells:** **6 marigold strings** (orange/red/yellow flowers, 3 per side) hang from the top edge, and
   **each string ends in a brass temple bell** (6 bells). On each side the lengths differ and the **longest is on the OUTER
   edge, the shortest nearest the centre** (frame 01). Art: `art.hero.marigold` ×6 + `art.hero.bell` ×6 (chain/length in CSS).
   Bells + strings sway gently as one unit (see motion spec).
4. **Mantra text** (centre-top, ~56px from top): "ॐ श्री गणेशाय नमः" (17px, Tiro Devanagari).
   Under it the 2-line shloka (14px, line-height 1.6):
   "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।" / "निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥". Both **type in**.
5. **Ganesha on a pink lotus** (`art.hero.ganesha`, original art, 900×900): **in flow** directly under the shloka, centred,
   **~60% of the card width** (floats, M3). Traditional iconography: four arms (goad, noose, abhaya blessing palm, modak), tiered jewelled
   crown, green prabhavali, **Ekadanta — his right tusk (viewer's left) is the broken one**, serene downcast eyes, padmasana on a lotus.
6. ~~**Video slot**~~ **REMOVED by owner (2026-12-14)** — not rendered on the page; `HeroVideo` is kept only for the `/?art` gallery. Former spec: directly **below Ganesha**: `<HeroVideo>`, **78% of the card width**, aspect
   from `hero.video.aspectRatio` (default 16:9). Frame = cream inner mat (6px) + thin antique-gold gradient border (1.5px) + soft shadow;
   silhouette `'rounded'` (default, 12px radius) or `'arch'` (soft Mughal arch top) via `hero.video.frame`.
   - **No `src` → placeholder poster:** cream→sage radial wash, thin inset gold line, gold play circle, italic caption
     "A little glimpse of our story" (`hero.video.caption`). Purely decorative (`role="img"`, no tab stop).
   - **With `src`** (local `public/video/*.mp4` or an external URL): `<video muted loop playsInline preload="metadata" poster>`;
     **autoplays when ≥50% in view, pauses when out of view or the tab is hidden**; poster shows until it plays. Tap the video to
     pause/play (`userPaused` stops auto-resume). A 32px round **speaker button** sits bottom-right of the media. **Unmuting pauses the
     background music; muting / pausing / scrolling away resumes it** (`lib/audioFocus.ts` → MusicToggle subscribes in M7).
   - **Reduced motion:** no autoplay; a gold play button is shown and the guest taps to play.
   - Dev preview without editing content: `/?videoSrc=/video/x.mp4` (stripped from production).
7. **Bottom scene** (`art.hero.palaceScene`, 1080×700): ivory chhatri domes with gilded finials (right), a perched peacock on the dome
   shoulder, a second peacock on the ground (lower centre), palms + banana leaves across the **full width**, fading softly at the top. It is
   rendered `w-[118%]` anchored to the card bottom and **sits partly behind / below the video** (the video is above it in z-order).

**Layout rule:** order top → bottom is mantra + shloka → Ganesha → video → scene. Everything must fit on the first screen at 390×844 and
nothing may overflow at 320px (Playwright test "hero: mantra → Ganesha → video → scene fits"). The card grows (min-height, not height) on
very short screens and the scene stays pinned to the bottom behind the content.

No buttons. No scroll hint (the reference has none).

The hero card's bottom-scene illustration continues below the first screen. Then the scroll-invite card
starts (`04-hero-scrolling-to-invite`).

---

## S2 · Scroll Invitation
**Frames:** `05-scroll-closed-tap-to-open`, `06-scroll-tap-ripple`, `07-scroll-unrolling-petals`,
`08-scroll-open-petals`, `09-scroll-open-settled`, `10-calendar-popover`, `11-native-ios-calendar-sheet-from-ics`
**Motion:** `scroll-tap-and-unroll.jpg`, `petal-shower.jpg`, `calendar-popover-flow.jpg`

Cream card, full-screen height.
- **Decoration:** an embroidered-style pink peony cluster with a green parrot-feather leaf and gold sprigs in the
  **top-left** corner (`art.florals.peonyTopLeft`, ~55% card width). A larger peony + lotus-bud cluster at
  the **bottom-right** (`art.florals.peonyBottomRight`, ~70% width).
- **The scroll** (centred, ~78% card width):
  - Two horizontal **gold rods** (`ScrollRod`), each ~14px tall. They have a cylindrical gradient
    (`rod-dark → rod-light → rod-mid → rod-dark`, top to bottom) and darker rounded **end caps** (16×22px)
    that stick out slightly. Build them in CSS/SVG, not as images.
  - Rods are ~73% of card width (measured). Between the rods is the **paper**. It is **~19px narrower than the rods on each side** (measured, frame 09), uses `--color-paper-2`,
    has a 1px `--color-paper-line` edge and a faint vertical inner shading at the left and right edges.
  - **Closed state:** the gap between the rods is ~120px and shows only the **monogram**.
    Below the bottom rod: a 6px gold dot (pulsing) and the italic hint "Tap the scroll to open" (12px, muted).
  - **Open state:** the top rod stays where it is. The bottom rod has rolled down, and the paper now shows, centred:
    1. **Monogram** `{content.couple.monogram}`, ~64px tall: two Cinzel capitals overlapped and kerned
       tight (the second letter's top-left serif touches the first letter). A tiny **gold leaf sprig** sits
       at the top-right of the second letter, and a small **red tilak teardrop** sits at the bottom-left of
       the first letter. Build it as an inline SVG component `Monogram`.
    2. Eyebrow "WEDDING INVITATION" (gold, 10.5px, .3em).
    3. Groom first name (Cinzel 32px). Connector "AND" (9px). Bride first name (Cinzel 32px).
       The reference order is groom first on the scroll.
    4. **Date pill:** calendar icon + "21st Feb 2027, Sunday" → `{content.wedding.dateLong}`.
    5. Micro hint: "Tap the date to add it to your calendar".
    6. Venue line: "Rambagh Palace, Jaipur" → `{content.venue.shortName}` (Cormorant 15px).
- **Tap behaviour:** the whole closed scroll is the button (`role=button`, `aria-expanded`, keyboard Enter/Space).
  **No ripple** (the circle in frame 06 is the screen recorder's touch indicator, not the site); give it a subtle `:active`
  press state only (scale .985 / slight darken). Then it opens (see motion spec), starts the **petal shower**, and tries to start the music.
- **Date pill → popover** (`10-calendar-popover`): a small white card (radius 8px, shadow) appears
  **above** the pill, its bottom edge overlapping the pill's top edge (frame 10), horizontally centred on it. It has two rows split by a hairline: "Google Calendar" and "Apple or Outlook calendar"
  (Cormorant 14px). Tapping outside closes it.
  - Google → open `https://calendar.google.com/calendar/render?action=TEMPLATE&text=…&dates=…&location=…&details=…` in a new tab.
  - Apple/Outlook → download a generated `.ics` (`text/calendar`, filename `{slug}-wedding.ics`). It includes
    a `VALARM` reminder **1 day before**. Title "{Groom} & {Bride}'s Wedding", 7:00 pm–11:30 pm IST, location =
    venue. Frame 11 shows how iOS presents it natively — don't build that sheet yourself.
- **Owner decision (2026-12-14):** every page load/reload starts with the scroll closed ("Tap the scroll to open").
  Once opened it stays open while the guest is on the page; scrolling away and back doesn't re-close it.

---

## S3 · Blessings
**Frames:** `12-blessings-section`

Cream card, ~70% screen height.
- Two **hanging beaded latkans** (`art.decor.latkans`): thin vertical bead strings with small brass
  bell-tassels. They hang from the top edge, right of centre. One is longer (~45% card height) and one is shorter.
  They sway slightly.
- Centred block, placed in the lower-middle of the card:
  - Italic "With the blessings of" (15px).
  - "LT. SHRI RAMESH KAPOOR" (Cinzel 22px) → `{content.blessings.line1}`
  - connector "AND"
  - "SMT. KAMLA KAPOOR" → `{content.blessings.line2}`
- Bottom: a row of 3 **pink lotuses** with long stems (`art.florals.lotusRow`). The middle one is largest.
  They're anchored to the card bottom and bleed off the edge.

---

## S4 · Family Invitation
**Frames:** `13-family-invitation`

Cream card.
- Decoration: a yellow-flower + pink-blossom vine trailing down the **top-left** (`art.florals.vineTopLeft`),
  and a pink peony/lotus cluster on the **right edge, lower half** (`art.florals.peonyRight`).
- Centred text, vertically centred in the upper 60%:
  - Italic (15px, 2 lines): "Smt. Meera Kapoor requests your gracious presence / at the wedding of her daughter"
  - "TANYA KAPOOR" (Cinzel 27px) → bride full name
  - connector "WITH"
  - "VIVEK SHARMA" (Cinzel 27px) → groom full name
  - Italic 2 lines: "S/o Shri Anil Sharma / and Smt. Sunita Sharma"

---

## S5 · The Celebrations (event carousel)
**Frames:** `14-celebrations-header-mehndi`, `15-celebrations-mehndi-active`, `16-celebrations-sangeet-active`,
`17-celebrations-haldi-shubhvivah`, `18-celebrations-shubhvivah-active`
**Motion:** `celebrations-swipe.jpg`, `celebrations-swipe-2.jpg`

On the beige page (no card). Header, centred, padding-top 40px:
- Eyebrow "20 & 21 FEB 2027" → `{content.wedding.dateRangeShort}`
- Title "THE CELEBRATIONS"
- Italic "Swipe to see all four, tap one to open it"

**Carousel (Embla):**
- Slides are tall **event cards**, **~65% of the column width** (measured), aspect ratio **≈ 0.56 (9:16)**, radius 6px,
  and they use the same cream paper with a soft drop shadow. Middle slides snap to centre, with neighbours peeking
  **~54px (≈20% of a card)**. The gap between cards is **14px**. **First and last slides are edge-snapped** with a **~54px
  gutter** on the outer side (first: 54px from the left, only a right peek; last: 54px from the right, only a left peek; frames 14, 18).
  Implement with Embla `align: 'center'` + `containScroll: 'trimSnaps'`-style edge snapping and a 54px edge padding; verify against frames 14–18.
- Non-active cards are the same size and opacity as the active one (frames 15–18; the earlier 0.94 scale / 0.85 fade was dropped).
- **Card anatomy** (illustration as full-bleed background art + text block):
  - **Text block** (top-left-centre area, ~60% width, from 22% card height):
    - Ordinal date "20TH" (Cinzel 22px, gold), then a micro line "FEB 2027, SATURDAY" (8px, .25em)
    - Italic description (11px, 2–3 lines), e.g. "Join us for a colorful morning of / mehendi, laughter and music"
    - Event title (Cinzel 28px) e.g. "MEHNDI"
    - Details in small regular text (10.5px). It can be a single line ("11:00 am onwards") or a schedule
      ("Ring Exchange · 7:00 pm onwards / Dinner · 8:00 pm onwards"), where the schedule labels are gold.
    - "at Poolside, / Rambagh Palace, Jaipur"
  - **Illustration** per event (see assets doc), occupying the right side or the bottom of the card:
    - Mehndi: pomegranate branch + roses + green leaves climbing the **right edge**; a peek of a gramophone horn.
    - Sangeet: hanging bead strings at the top-left, and a **gramophone on a wooden side table** with florals at the bottom-left; the text block is right-aligned-centre.
    - Haldi: **yellow roses** climbing the top-right; an **embroidered Rajasthani umbrella** + marigold/zinnia flowers at the bottom-left.
    - Shubh Vivah: hanging **brass bell strings** at the top-left; a **still-life of carved wooden stools, potted flowers, a brass urli, a brass elephant and lamps** across the bottom.
- **Below the carousel** (in sync with the active slide, cross-fades on change):
  - Event name (Cinzel 18px), then "20 Feb, 11:00 am" (Cormorant 14px)
  - ~~Colour-theme pill~~ **REMOVED by owner (2026-12-14)** — no colour theme anywhere (caption, sheet, data).
- **Controls:** chevron arrows (30px circles) with dots between them, centred under the caption. The left arrow is
  disabled on the first slide and the right on the last.
- **Tap a card → Event detail sheet:** the card zooms to a centred modal (shared-layout animation, ~420ms) on a
  dimmed beige backdrop (`rgba(228,214,188,.85)` + 6px backdrop blur). The modal shows the same card art
  at ~92% width with full text, plus one pill under it: "Add to calendar" (same popover as S2, for this event). It closes with X, backdrop tap, swipe-down or Esc.

---

## S6 · Pre-Wedding Shoot (photo carousel + lightbox)
**Frames:** `19-prewedding-carousel`, `20-prewedding-collage-slide`, `21-prewedding-lightbox`, `22-prewedding-last-slide`
**Motion:** `prewedding-swipe.jpg`, `prewedding-lightbox.jpg`

On the beige page. Header: Eyebrow "BEFORE THE BIG DAY", title "PRE-WEDDING SHOOT", italic "Swipe through their favourite frames".

**Carousel:** 6 slides. Each is a portrait photo card (aspect **0.8**, ~62% viewport width, radius 6px,
shadow), centre-snapped with neighbours peeking. Some slides are **collages**: 3 photos stacked vertically with
a 3px cream gutter (frame 20). One slide has a handwritten-style overlay caption ("the end…" top-left,
"…for now" bottom-right in light italic). Model the slide data as `{ type: 'single' | 'stack', images[], caption? }`.
Arrows + 6 dots below, as in S5.

**Lightbox** (tap a slide): `--color-lightbox` overlay that fades in. **It covers the 440px column only** (frame 21: beige visible
either side on desktop); on a phone that is fullscreen anyway. Use `position: fixed` with `left:50%; width:min(100vw,440px); transform` centring. The photo is centred at 92% width
with radius 4px. There's a **close button** at the top-right (34px circle, cream border, X icon). At the bottom
centre: prev arrow, label "PRE-WEDDING · 4 / 6" (Cormorant 500, 12px, .25em, cream), next arrow.
Swipe left/right inside the lightbox. Esc/← → keys work on desktop. Body scroll is locked while it's open.

---

## S7 · Send Your Wishes
**Frames:** `23-wishes-empty`, `24-wishes-typing`, `25-wishes-sending`, `26-wishes-sent-list`
**Motion:** `wishes-submit.jpg`

Cream card. Floral cluster at the **top-left** (same family as S2, mirrored/varied: `art.florals.peonyTopLeftAlt`).
Content starts ~24% from the top:
- Eyebrow "FOR VIVEK & TANYA" → `FOR {GROOM} & {BRIDE}`
- Title "SEND YOUR WISHES"
- `Field` input, placeholder "Your name" (full width, 40px high)
- `Field` textarea, placeholder "Write a message for the couple" (3 rows, 76px)
- Centred pill button: paper-plane icon + "Send wishes". While submitting it shows "Sending…" at 60% opacity
  and is disabled (frame 25).
- On success: the textarea clears, the name stays, and the success line
  "✓ Your wishes were sent to Vivek & Tanya" fades in under the button (**regular weight, not italic, dark green `--color-success-ink`**, 14px green filled tick circle; frame 26). The new wish **slides into the top of the list**.
- **Wishes wall** (below): each wish is a block with a 1px gold-ish left border (`#D8CBA6`), bg `--color-paper-2`
  at 60%, padding 8px 12px, gap 8px:
  - Italic quote in curly quotes (12.5px, ink-soft)
  - Name in uppercase Cormorant 500, 9.5px, .25em, gold
- Show the latest 20 wishes. If there are more, add an italic "See all wishes" link that expands the list.
- Validation: name 1–40 chars and message 2–300 chars, trimmed. There's a hidden honeypot field, and the button
  is disabled while either field is empty. Show inline italic error text in muted red `#A2453A` only after a submit attempt.

---

## S8 · Share Your Photos
**Frames:** `27-photos-empty`, `28-photos-uploaded`
**Motion:** `photo-upload.jpg`

Cream card. Floral cluster at the **top-right** (`art.florals.peonyTopRight`). A **row of pink lotuses** sits
at the bottom (`art.florals.lotusRow`, the same art as S3).
- Eyebrow "FOR VIVEK & TANYA", title "SHARE YOUR PHOTOS"
- Italic 2 lines: "Clicked a lovely moment of the couple? / Add it to their wedding album"
- **Dropzone:** full width, 96px high, radius 8px, **1px dashed** `#CDBF9F` border, bg `#FFFDF5`. Camera icon (gold)
  above "Tap to add photos of the couple" (14px) and italic micro "or drop them here". Tapping opens the file
  picker (`accept="image/*" multiple`). Drag-over state: border turns gold and bg darkens slightly.
- **Thumbnails grid:** 4 columns, gap 8px, square, radius 4px. Each thumb shows instantly from a local object URL.
  While uploading, there's a thin progress bar at the bottom of the thumb. When it's done, a **green check badge** (16px
  circle, top-right, white tick) pops in.
- **Count line** under the grid: "✓ 6 photos added to the wedding album" (**regular weight, not italic**, 12.5px, dark green `--color-success-ink`; frame 28). It
  updates as each upload completes.
- Limits: up to 10 files per pick and 15MB each. Compress client-side to max 2000px on the long edge with
  JPEG q=0.82 before uploading. A failed thumb shows a small red "!" badge and "Tap to retry".

---

## S9 · RSVP
**Frames:** `29-rsvp`

Cream card. There is a **faint** floral at the **top-right** (`peonyTopLeft` mirrored, small, ~45% opacity; frame 29) and a **small, subtle**
floral on the **left edge, lower half** (`florals.peonyLeft`, ~40% opacity; kept by owner decision although frame 29 doesn't show it). Content is vertically centred:
- Italic 4 lines in 2 pairs (6px between pairs):
  "Your gracious presence will make / our celebration truly special" and
  "We look forward to celebrating / this joyous occasion with you"
- "RSVP" (Cinzel 40px)
- 3 contact lines (Cormorant 14.5px): "Shri Rohit Kapoor: +91 98XXX XXX01". Each number is a `tel:` link styled as plain
  text, with a dotted underline on hover/focus only.

---

## S10 · The Venue
**Frames:** `30-venue`, `31-venue-maps-button`

Cream card, last section, followed by 24px bottom page padding.
- Decoration: a tall vine of pink/white blossoms and hanging yellow laburnum flowers along the **right edge**
  (`art.florals.vineRight`). At the **bottom**, a still-life of potted plants, carved wooden stools, a brass
  elephant, a brass lamp and an urn (`art.decor.stillLife`, the same family as the Shubh Vivah card).
- Centred, upper half: eyebrow "THE VENUE", "RAMBAGH / PALACE" (Cinzel 32px, 2 lines), address 2 lines
  (Cormorant 14.5px): "Bhawani Singh Road, / Jaipur, Rajasthan", italic "All celebrations are held / at the palace grounds".
- Outline pill button: map-pin icon + "Open in Google Maps". It opens
  `https://www.google.com/maps/search/?api=1&query={encoded venue name + city}` (on phones this hands off to the Maps app).

---

## Global · Music toggle
A 40px round button fixed at the bottom-right (16px inset, safe-area aware). It uses the cream paper colour, has a hairline border
and a soft shadow, and shows a gold speaker icon. It appears (fade + scale in) only after the scroll is opened. Audio is
`public/audio/theme.mp3` and loops at volume 0.35, fading in over 2s. It pauses when the tab is hidden and resumes
when the tab is visible again (if it wasn't muted). The mute state persists in `localStorage`. If autoplay is blocked, the button shows "muted"
and the first tap on it starts playback.

---

## Appendix · Layout & robustness rules (owner decisions)
- **320px rule:** nothing may overflow or clip at 320px. Display names, venue name and family names use `clamp()` sizes tied to the
  column width and are allowed to wrap onto a second line (long dummy names like "KABIR MALHOTRA", "UMAID BHAWAN" are longer than the
  reference's). Event-card place lines and the venue short name may wrap.
- **Press states:** interactive pills/cards get a subtle `:active` press state (no ripple anywhere).
- **Success / count lines** are regular weight, dark green (see S7, S8).

## Appendix · Art key aliases (doc 07 keys are the source of truth)
Doc 03 names on the left resolve to the doc 07 key on the right (implemented in `assets.ts` as `alias`, never duplicate files):
| Doc 03 name | Doc 07 key | Transform |
|---|---|---|
| hero.bellsLeft / hero.bellsRight | hero.bell | ×6, per-item chain length in CSS |
| decor.latkans | decor.latkan | ×2 at different scales |
| florals.peonyTopLeftAlt (S7) | florals.peonyTopLeft | none |
| florals.peonyTopRight (S8) | florals.peonyTopLeft | `scaleX(-1)` |
| florals.peonyTopRightSmall (S9) | florals.peonyTopLeft | `scaleX(-1)`, scaled ~0.7, low opacity |
| florals.peonyRight (S4) | florals.peonyBottomRight | scaled/cropped, right edge lower half |
| florals.peonyLeft (S9) | florals.peonyLeft | low opacity |
