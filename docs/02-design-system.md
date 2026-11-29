# 02 · Design System

Colours below were sampled from the reference video frames. Implement them as Tailwind v4
`@theme` tokens in `src/styles/theme.css` and use only these tokens in components.

## 1. Colour tokens
| Token | Hex | Use |
|---|---|---|
| `--color-page` | `#E4D6BC` | Page background (warm beige) behind all cards |
| `--color-page-deep` | `#D9C9AA` | Subtle shadows / carousel shade |
| `--color-paper` | `#FAF7E8` | Card surface (cream) |
| `--color-paper-2` | `#F7F3E0` | Scroll paper, input fields, wish items |
| `--color-paper-line` | `#E6DEC4` | Hairline borders on inputs, pills, scroll paper edge |
| `--color-ink` | `#33321F` | Headings, names, monogram (deep olive-black) |
| `--color-ink-soft` | `#5B5742` | Body text, addresses |
| `--color-ink-muted` | `#8C8770` | Placeholder text, captions, "AND"/"WITH" connectors |
| `--color-gold` | `#9C8A5A` | Eyebrow labels ("WEDDING INVITATION", "THE VENUE"), dots, icons |
| `--color-gold-bright` | `#C9A45C` | Active carousel dot, monogram leaf, focus rings |
| `--color-rod-dark` | `#6E4F1F` | Scroll rod shading / end caps |
| `--color-rod-mid` | `#B8893E` | Scroll rod mid |
| `--color-rod-light` | `#E9C77E` | Scroll rod highlight |
| `--color-petal-1` | `#C8324F` | Rose petal (deep crimson) |
| `--color-petal-2` | `#D9506A` | Rose petal |
| `--color-petal-3` | `#E8A2B2` | Rose petal (pink) |
| `--color-petal-4` | `#F4CCD5` | Rose petal (blush) |
| `--color-tilak` | `#C9483A` | Red dot under monogram |
| `--color-success` | `#3E8E5A` | Success tick (wishes sent, photo uploaded) |
| `--color-success-ink` | `#3B5A3A` | Text of the success line and the photo count line (regular weight, dark green; frames 26, 28) |
| `--color-lightbox` | `#343C2F` | Fullscreen photo viewer background (dark olive, ~0.96 alpha) |
| `--color-hero-mint-1` | `#DCEAD6` | Hero watercolour wash (fallback gradient start) |
| `--color-hero-mint-2` | `#EEF1DD` | Hero watercolour wash (fallback gradient end) |

### Event colour themes (swatch triplets shown in the "COLOUR THEME" pill)
| Event | Label | Swatches |
|---|---|---|
| Mehndi | *Shades of green* | `#3F7D3A`, `#7FB24A`, `#C8D96A` |
| Sangeet | *Jewel tones & sparkle* | `#2B2F8F`, `#6A2C8E`, `#C9A227` |
| Haldi | *Yellow & white* | `#E8C21E`, `#F3DF6B`, `#FFFFFF` (white has a hairline border) |
| Shubh Vivah | *Royal pastels* | `#F2C4CE`, `#BFE3D6`, `#EAD9B8` |

## 2. Typography
Load from Google Fonts with `display=swap` and preconnect.

| Role | Font | Weight | Size (mobile) | Tracking | Notes |
|---|---|---|---|---|---|
| Display names (VIVEK / TANYA, RAMBAGH PALACE, RSVP) | **Cinzel** | 400 | 30–34px | 0.02em | Uppercase by design of the font. Line-height 1.1 |
| Section titles (THE CELEBRATIONS, SEND YOUR WISHES…) | Cinzel | 400 | 24–26px | 0.02em | |
| Family names (TANYA KAPOOR / VIVEK SHARMA) | Cinzel | 400 | 26px | 0.02em | |
| Event card title (MEHNDI, SANGEET…) | Cinzel | 400 | 28px | 0.02em | |
| Eyebrow labels (WEDDING INVITATION, FOR VIVEK & TANYA, THE VENUE, BEFORE THE BIG DAY, COLOUR THEME) | **Cormorant Garamond** | 500 | 10–11px | 0.28–0.32em | Uppercase, `--color-gold` |
| Connectors ("AND", "WITH") | Cormorant Garamond | 500 | 9–10px | 0.3em | Uppercase, `--color-ink-muted` |
| Italic body ("Swipe to see all four, tap one to open it", "With the blessings of", invitation lines) | Cormorant Garamond **Italic** | 400 | 15–16px | 0 | `--color-ink-soft`, line-height 1.45 |
| Regular body (addresses, contacts, date pill) | Cormorant Garamond | 500 | 14–15px | 0.01em | |
| Micro hints ("Tap the date to add it to your calendar", "or drop them here") | Cormorant Garamond Italic | 400 | 10–11px | 0 | `--color-ink-muted` |
| Big ordinal dates on event cards (20TH, 21ST) | Cinzel | 400 | 22px | 0.02em | `--color-gold`, with small caps "FEB 2027, SATURDAY" (8px, 0.25em) under it |
| Devanagari mantra + shloka | **Tiro Devanagari Hindi** | 400 | 17px / 14px | 0 | `--color-ink` on the hero |

**Ligature note:** the reference heading font shows linked "TH" and "OO" ligatures (THE, SHOOT,
KAPOOR). Cinzel doesn't have these. The frames look like **Cinzel Decorative** (swash capitals, mixed-case input).
**DECIDED (owner, after the M0 comparison): Cinzel Decorative** for display names, section titles, ordinals and RSVP; Cormorant Garamond for body text and eyebrows. If a title overflows at 320px, shrink its `clamp()` size, never switch fonts. (Original note follows.) In M0 render Cinzel vs Cinzel Decorative side by side (`/fonts.html`, plus a screenshot) for the display names,
section titles and ordinals, and let the owner choose **before** it is applied. Until then use Cinzel via a single `--font-display`
token so the switch is one line. Don't fake ligatures.
**Numerals:** the reference shows old-style figures ("2027", "21st") in Cormorant. Verify in M0; if the loaded Cormorant shows lining
figures, set `font-variant-numeric: oldstyle-nums` (`font-feature-settings: "onum"`) on body text.
**Press states:** no ripples anywhere; use a subtle `:active` (scale .985 / 4% darker) on pills, cards and the scroll.

## 3. Layout
- Page: `background: var(--color-page)`; content column `max-width: 440px; margin: 0 auto;`
  horizontal padding **12px**.
- **Section cards** (sections 1–4, 7–10): `background: var(--color-paper)`, `border-radius: 14px`,
  `overflow: hidden`, shadow `0 1px 2px rgba(60,45,20,.06), 0 10px 28px -12px rgba(60,45,20,.28)`.
  Vertical gap between cards **14px**. Each card has `min-height: min(100svh - 28px, 860px)`
  so every section reads as a "page", like in the reference.
- Card inner padding: 28px horizontal; content is centre-aligned unless noted.
- Sections 5 and 6 (Celebrations, Pre-wedding) sit **directly on the beige page**, not in a card.
- Illustrations are absolutely positioned decoration layers (`pointer-events:none`) that bleed off
  card edges (corners/edges are clipped by the card's `overflow:hidden`).

## 4. Components (shared)
| Component | Spec |
|---|---|
| `Eyebrow` | Cormorant 500, 10.5px, tracking .3em, uppercase, gold, margin-bottom 6px |
| `SectionTitle` | Cinzel 25px, ink, centred |
| `ItalicLead` | Cormorant italic 15.5px, ink-soft, centred, max-width 260px |
| `Pill` (date pill, colour-theme pill, maps button, send button) | Height 32–36px, radius 999px, bg `--color-paper-2`, 1px `--color-paper-line` border, inner shadow `inset 0 1px 0 #fff`, Cormorant 500 14px ink; icon 13px gold-ink on the left with 8px gap |
| `Field` (input/textarea) | bg `#FFFDF5`, 1px `--color-paper-line`, radius 6px, padding 10px 12px, Cormorant 15px; placeholder italic muted; focus: border `--color-gold-bright`, ring 2px gold @20% |
| `CarouselArrow` | 30px circle, bg `#FFFDF5`, 1px paper-line border, soft shadow, chevron 14px ink; disabled = 35% opacity, no shadow |
| `Dots` | 5px dots, gap 7px, inactive `#CDBF9F`, active `--color-gold-bright` and 6px |
| `SuccessLine` | 14px green filled circle with white tick + **regular** (non-italic) 13px `--color-success-ink` text |

## 5. Icons
Use thin-stroke (1.25px) outline icons, 13–16px: calendar, paper-plane (send), camera, map-pin,
chevron-left/right, close (X), volume on/off, check. `lucide-react` is fine — set
`strokeWidth={1.25}` and colour via `currentColor`.

## 6. Texture
Add a very subtle paper grain to `--color-paper` surfaces: an inline SVG `feTurbulence` noise at
3–4% opacity with `mix-blend-mode: multiply`. It should barely be visible; compare with the frames.
