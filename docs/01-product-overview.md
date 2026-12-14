# 01 · Product Overview

## What it is
A shareable link (sent on WhatsApp) that opens a **luxury, illustrated, scroll-through Indian
wedding invitation**. It feels like a hand-painted printed invite brought to life: watercolour
florals, a Ganesha blessing, a scroll that unrolls with a shower of rose petals, swipeable
event cards, a pre-wedding photo gallery, a wishes wall, a photo drop for guests, RSVP
contacts and a venue card that opens Google Maps.

Primary device: phones (portrait). Secondary: desktop (centered phone-width column).

## Section order (top → bottom) — all 10 are mandatory
| # | Section | Surface | Key interaction |
|---|---|---|---|
| 1 | **Ganesha Invocation (Hero)** | Illustrated card, mint watercolour bg | Devanagari mantra + shloka type in; bells sway |
| 2 | **Scroll Invitation** | Cream card with floral corners | "Tap the scroll to open" → scroll unrolls + rose-petal shower; date pill → add to calendar |
| 3 | **Blessings** | Cream card, hanging latkans, lotuses at bottom | Reveal on scroll |
| 4 | **Family Invitation** | Cream card, florals top-left & right | Reveal on scroll |
| 5 | **The Celebrations** | Directly on beige page bg | Swipeable 4-card event carousel (Mehndi, Sangeet, Haldi, Shubh Vivah) with colour-theme pills; tap card → opens event detail |
| 6 | ~~**Pre-Wedding Shoot**~~ **REMOVED by owner (2026-12-14)** | Directly on beige page bg | Swipeable photo carousel with arrows + dots; tap photo → fullscreen lightbox "PRE-WEDDING · 4 / 6" |
| 7 | **Send Your Wishes** | Cream card, floral top-left | Name + message form → "Sending…" → success tick; wish appears at top of the wishes wall |
| 8 | ~~**Share Your Photos**~~ **REMOVED by owner (2026-12-14)** | Cream card, florals top-right, lotuses bottom | Tap/drop to upload; thumbnails with green ticks; "✓ 6 photos added to the wedding album" |
| 9 | **RSVP** | Cream card, florals | Contact names + phone numbers (tap to call) |
| 10 | **The Venue** | Cream card, floral vine right, still-life illustration bottom | "Open in Google Maps" pill → opens maps |

Plus a **floating music toggle** (bottom-right, appears after the scroll is opened) — soft
instrumental plays after the first tap; guest can mute.

## Guest journey
1. Link opens → Hero: the Om mantra types itself in Devanagari above Ganesha, then the shloka.
2. Guest scrolls → the closed scroll (two gold rods + monogram) with a pulsing gold dot
   "Tap the scroll to open".
3. Tap → music starts (if allowed), bottom rod rolls down, the invitation is revealed, rose
   petals rain down for ~6 s.
4. Guest taps the date pill → small popover: "Google Calendar" / "Apple or Outlook calendar".
   Google opens a prefilled event; Apple/Outlook downloads an `.ics` (on iPhone this opens the
   native "New event" sheet seen in the reference).
5. Scrolls through blessings and family invitation.
6. Swipes through the 4 celebrations; each shows name, date/time and dress colour theme.
   Tapping a card opens it larger with full details + "Add to calendar" for that event.
7. Swipes the pre-wedding photos; taps one to view fullscreen and swipe within the lightbox.
8. Writes a wish → sees it appear instantly at the top of the wall.
9. Uploads photos of the couple → sees thumbnails + count.
10. Sees RSVP contacts, taps a number to call.
11. Venue → "Open in Google Maps".

## Out of scope (v1)
- Login/accounts, per-guest personalised links, RSVP form (RSVP is contacts only, like the reference)
- Admin dashboard (couple uses the Supabase dashboard; optional `/album` page is a stretch goal in Milestone 7)
- The Instagram outro at the end of the video (it is the creator's promo, not the site)
