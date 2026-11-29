---
description: Screenshot a section at 390x844 and compare it to the reference frames
argument-hint: <section name, e.g. celebrations | all>
---
1. Run `npm run shots` (start the dev server first if the Playwright config doesn't).
2. For "$ARGUMENTS", find the matching screenshots in `qa/shots/` and the matching reference frames via `reference/FRAMES.md`.
3. Use the `fidelity-reviewer` subagent to compare them and get its punch list.
4. Fix every "mismatch" item, re-shoot, and report a before/after summary. Ignore the video overlays listed in `reference/FRAMES.md`.
