# 06 · Content & Dummy Data

Single source of truth. Claude Code turns this into a typed `src/content/wedding.ts`. Change values here and in that file only.

The reference uses "Vivek & Tanya / Rambagh Palace, Jaipur / 20–21 Feb 2027". We use different dummy values
with the **same wording patterns**.

## Couple
| Key | Value |
|---|---|
| groom.first | Kabir |
| groom.full | Kabir Malhotra |
| groom.parentsLine | S/o Shri Rajiv Malhotra / and Smt. Anjali Malhotra |
| bride.first | Meher |
| bride.full | Meher Oberoi |
| couple.monogram | K + M (rendered as overlapping Cinzel capitals, see S2) |
| couple.shortTitle | Kabir & Meher |
| slug | kabir-meher |

## Hero (fixed text — do not translate)
- mantra: `ॐ श्री गणेशाय नमः`
- shloka line 1: `वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।`
- shloka line 2: `निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥`

## Scroll invitation
- eyebrow: WEDDING INVITATION
- names order: Kabir AND Meher
- wedding.dateLong: 14th Feb 2027, Sunday
- hint: Tap the date to add it to your calendar
- venue.shortName: Umaid Bhawan Palace, Jodhpur
- closedHint: Tap the scroll to open

## Calendar event (main wedding)
| Field | Value |
|---|---|
| title | Kabir & Meher's Wedding |
| start | 2027-02-14 19:00 Asia/Kolkata |
| end | 2027-02-14 23:30 Asia/Kolkata |
| location | Umaid Bhawan Palace, Circuit House Road, Jodhpur, Rajasthan |
| description | With love, the Oberoi & Malhotra families. {VITE_SITE_URL} |
| reminder | 1 day before |

## Blessings
- lead: With the blessings of
- line1: LT. SHRI HARISH OBEROI
- line2: SMT. SAVITRI OBEROI

## Family invitation
- lead: Smt. Nandini Oberoi requests your gracious presence / at the wedding of her daughter
- name A: MEHER OBEROI
- connector: WITH
- name B: KABIR MALHOTRA
- trailing: S/o Shri Rajiv Malhotra / and Smt. Anjali Malhotra

## Celebrations
- eyebrow: 13 & 14 FEB 2027
- title: THE CELEBRATIONS
- lead: Swipe to see all four, tap one to open it

| # | Event | Ordinal / micro | Description (card) | Details | Place | Under-card date | Colour theme |
|---|---|---|---|---|---|---|---|
| 1 | MEHNDI | 13TH · FEB 2027, SATURDAY | Join us for a colorful morning of / mehendi, laughter and music | 11:00 am onwards | at Poolside, / Umaid Bhawan Palace, Jodhpur | 13 Feb, 11:00 am | Shades of green |
| 2 | SANGEET | 13TH · FEB 2027, SATURDAY | A night of song, dance, laughter / and unforgettable memories | Ring Exchange · 7:00 pm onwards / Dinner · 8:30 pm onwards | at Main Lawn, / Umaid Bhawan Palace, Jodhpur | 13 Feb, 7:00 pm | Jewel tones & sparkle |
| 3 | HALDI | 14TH · FEB 2027, SUNDAY | Join us for a bright and joyful haldi / morning filled with turmeric, / tradition and smiles | 11:00 am onwards | at Poolside, / Umaid Bhawan Palace, Jodhpur | 14 Feb, 11:00 am | Yellow & white |
| 4 | SHUBH VIVAH | 14TH · FEB 2027, SUNDAY | Join us for a lively wedding evening / as the baraat arrives and the varmala / marks the beginning of a / beautiful journey together | Baraat · 7:00 pm onwards / Dinner · 8:00 pm onwards | at Main Lawn, / Umaid Bhawan Palace, Jodhpur | 14 Feb, 7:00 pm | Royal pastels |

Per-event calendar times (for the detail sheet's "Add to calendar"): Mehndi 11:00–14:00, Sangeet 19:00–23:30
(13 Feb), Haldi 11:00–13:30, Shubh Vivah 19:00–23:30 (14 Feb).

## Pre-wedding shoot
- eyebrow: BEFORE THE BIG DAY · title: PRE-WEDDING SHOOT · lead: Swipe through their favourite frames
- lightbox label pattern: `PRE-WEDDING · {n} / {total}`

| Slide | Type | Images | Caption |
|---|---|---|---|
| 1 | single | prewedding/01.jpg | – |
| 2 | stack (3) | 02a.jpg, 02b.jpg, 02c.jpg | – |
| 3 | single | 03.jpg | "the end…" (top-left) / "…for now" (bottom-right) |
| 4 | single | 04.jpg | – |
| 5 | single | 05.jpg | – |
| 6 | single | 06.jpg | – |

Dev placeholders until real photos exist: `https://picsum.photos/seed/prewed-{n}/800/1000`. If the network
is blocked, use a cream→sage gradient tile with the slide number.

## Wishes
- eyebrow: FOR KABIR & MEHER · title: SEND YOUR WISHES
- placeholders: Your name · Write a message for the couple
- button: Send wishes · busy: Sending… · success: Your wishes were sent to Kabir & Meher
- seed wishes (shown in mock mode, and inserted by `schema.sql` as sample rows):
  1. "Wishing you both a lifetime of laughter, adventure and love. See you at the mandap!" — ANANYA
  2. "So happy for you two. Save us a spot on the dance floor at the Sangeet!" — RAHUL & KAVYA

## Share photos
- eyebrow: FOR KABIR & MEHER · title: SHARE YOUR PHOTOS
- lead: Clicked a lovely moment of the couple? / Add it to their wedding album
- dropzone: Tap to add photos of the couple · micro: or drop them here
- count: `{n} photo(s) added to the wedding album`

## RSVP
- lead pair 1: Your gracious presence will make / our celebration truly special
- lead pair 2: We look forward to celebrating / this joyous occasion with you
- title: RSVP
- contacts:
  - Shri Rohan Oberoi: +91 98XXX XXX01
  - Shri Aditya Oberoi: +91 98XXX XXX02
  - Smt. Nandini Oberoi: +91 98XXX XXX03
  (Store the display string and a `tel` value separately. Dummy tel values: +919800000001 / 02 / 03.)

## Venue
- eyebrow: THE VENUE
- name (2 lines): UMAID BHAWAN / PALACE
- address: Circuit House Road, / Jodhpur, Rajasthan
- note: All celebrations are held / at the palace grounds
- button: Open in Google Maps
- maps query: Umaid Bhawan Palace, Jodhpur

## Music
- file: /audio/theme.mp3 (user supplies a royalty-free shehnai/sitar/flute instrumental). Labels: "Play music" / "Mute music".
