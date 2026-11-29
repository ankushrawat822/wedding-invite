---
description: Wire newly added artwork/photos/audio from public/ into src/content/assets.ts
---
1. List `public/art/`, `public/photos/prewedding/` and `public/audio/`.
2. Match each file to its key using the file-name table in `docs/07-assets-and-ai-prompts.md`. Report files that match
   nothing, and keys that are still missing a file.
3. Set `src` for each matched key in `src/content/assets.ts`. For files over ~350KB, tell the user and offer to convert
   them to WebP if a converter (e.g. `sharp`) is available.
4. Run `npm run shots` and check that each newly wired asset sits where the reference frames show it (position,
   scale, crop, bleed off the card edge). Tune the placement values in the section's art config, not the image.
5. Summarise what changed and what's still a placeholder.
