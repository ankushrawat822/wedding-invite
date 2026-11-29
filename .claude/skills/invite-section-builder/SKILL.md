---
name: invite-section-builder
description: Checklist and conventions for building or modifying any section of the wedding invitation site so it matches the reference video. Use whenever creating or changing a file in src/sections/ or a shared UI component.
---
# Building an invitation section

## Before coding
1. Open the section in `docs/03-sections-spec.md`, its animations in `docs/04-motion-spec.md`, and **look at every
   listed reference frame** (and motion strip) with the Read tool. Write down 3–5 visual facts you must match
   (e.g. "title is ~62% of card width", "floral bleeds off the top-left corner by ~10%").
2. Check `src/content/wedding.ts` has every string you need. Add it there, never inline.
3. Check `src/content/assets.ts` has every art key. Add placeholder entries if missing.

## Structure
```
src/sections/<Name>/
  <Name>.tsx          # composition only, < ~150 lines
  <Name>.art.ts       # decoration placement config: { key, style: {top,left,right,bottom,width,rotate,flip} }
  parts/*.tsx         # sub-components if needed
```
- Root: `<SectionCard data-section="<kebab-name>" aria-labelledby=…>` (or `<section>` for S5/S6, which sit on the page bg).
- Decoration layer first (`<Art>` absolutely positioned, `aria-hidden`, `pointer-events:none`), then the content layer (`relative z-10`).
- Use only design tokens (Tailwind theme classes / CSS vars) and shared primitives: Eyebrow, SectionTitle, ItalicLead, Pill, Field, CarouselArrows, Dots, SuccessLine.
- Sizes: prefer `clamp()` tied to the column width so 320–440px all look like the reference.

## Motion
- Wrap content children in the shared `reveal` variants (`src/lib/motion.ts`) with `whileInView` + `viewport={{ once: true, amount: 0.25 }}`.
- Only `transform`/`opacity`. Check `useReducedMotion()` and provide the reduced path.

## Done means
- [ ] Matches the reference frames at 390×844 (`npm run shots` → fidelity-reviewer says "close match")
- [ ] Works at 320px and 440px without overflow
- [ ] Keyboard + screen-reader labels per `docs/05-architecture.md` → Accessibility
- [ ] No hard-coded copy, no console warnings, typecheck + lint clean
