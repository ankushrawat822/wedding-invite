# 09 · QA Checklist

## Visual fidelity (compare with `reference/frames/`)
- [ ] Beige page, cream cards, 12px side margins, 14px gaps, 14px radius, soft shadow
- [ ] Cinzel headings / Cormorant body & italics / gold letter-spaced eyebrows everywhere
- [ ] Hero: bells + marigolds at top, mantra + shloka typed in Devanagari, Ganesha on lotus, palace + peacocks at the bottom
- [ ] Scroll: gold rods with end caps, monogram with leaf + tilak, pulsing dot + hint, unroll, petals
- [ ] Date pill + hint + venue on the open scroll; popover with 2 options
- [ ] Blessings with latkans + lotuses; Family invitation layout
- [ ] Celebrations: peek carousel, scale effect, name/date/colour-theme pill, arrows + dots
- [ ] Pre-wedding: carousel incl. collage + caption slide, lightbox "PRE-WEDDING · n / 6"
- [ ] Wishes: form, Sending…, success tick line, wish wall styling
- [ ] Photos: dashed dropzone, 4-col thumbs, green ticks, count line, lotus row
- [ ] RSVP and Venue layout and buttons
- [ ] No video overlays copied (presenter, captions, watermark, red circles, Instagram outro)

## Function
- [ ] Google Calendar link opens prefilled (correct IST time)
- [ ] .ics opens the native sheet on iOS with a 1-day-before alert; imports in Outlook/Google
- [ ] Event detail sheet "Add to calendar" works per event
- [ ] Maps button opens the right place (app on phones)
- [ ] tel: links dial
- [ ] Wishes: validation, honeypot, throttle, optimistic insert, persists (Supabase), mock fallback without keys
- [ ] Photos: multi-select, drag-drop (desktop), compression, progress, retry, 10-file cap, non-images rejected
- [ ] Music: starts after the scroll tap, mute persists, pauses on tab hide, no autoplay before interaction
- [ ] Scroll-open state persists in the session

## Quality
- [ ] iPhone Safari + Android Chrome + desktop Chrome/Safari/Firefox
- [ ] 320px, 375px, 390px, 430px widths; desktop centred column
- [ ] `prefers-reduced-motion` respected
- [ ] Keyboard: scroll button, carousels, popover, sheets, lightbox (Esc, arrows, focus trap/return)
- [ ] Lighthouse mobile: Perf ≥ 90, A11y ≥ 95, Best practices ≥ 95
- [ ] No layout shift on font load (size-adjust / reserved heights) and during typewriter/unroll
- [ ] All copy comes from `wedding.ts`; all art from `assets.ts`; no console errors
- [ ] `.env.local` not committed; anon key only; RLS verified
