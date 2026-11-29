You are starting a new project in this folder: a mobile-first digital Indian wedding invitation website. Your job is to
recreate the UI and UX shown in a reference screen recording as faithfully as possible, using our own dummy content and
our own artwork.

Everything you need is already in this folder:
- `CLAUDE.md`: project rules, stack and conventions (always follow it)
- `docs/01` … `docs/09`: product overview, design system, a pixel-level spec for all 10 sections, motion spec,
  architecture + Supabase design, content/dummy data, asset list, milestone build plan, QA checklist
- `reference/frames/` (31 stills) and `reference/motion/` (11 timestamped animation strips) from the video.
  `reference/FRAMES.md` maps each image to a section and lists the video overlays to ignore.
- `.claude/`: the `/milestone`, `/visual-check` and `/swap-assets` commands, the `fidelity-reviewer` subagent and the
  `invite-section-builder` skill.

Before writing any code:
1. Read `CLAUDE.md` and all nine docs in `docs/` completely.
2. Open and look at EVERY image in `reference/frames/` and `reference/motion/` with the Read tool. Study the layout, type
   scale, colours, decoration placement and animation timing.
3. Reply with: (a) a 10-line summary of the site in your own words, (b) anything in the docs that contradicts the
   reference images or each other, and (c) any questions that block Milestone 0. Then wait for my go-ahead.

After I say go, build Milestone 0 (`/milestone 0`), then stop for my review. We'll go milestone by milestone through
`docs/08-build-plan.md`. I'll test each one on my phone and approve it before you continue.

Non-negotiables:
- Match the reference UI/UX: all 10 sections, the same order, layout, typography, colours, interactions and animations.
- Don't copy the reference's artwork. Use placeholders from `docs/07-assets-and-ai-prompts.md` until I add real art.
- All copy comes from `src/content/wedding.ts`, and all art comes from `src/content/assets.ts`.
- The site must work with no Supabase keys (mock adapter) and with keys (real data).
- Respect `prefers-reduced-motion`, keep 60fps on phones, and keep it accessible.
- If something is ambiguous, ask me. Don't guess silently.
