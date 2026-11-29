---
description: Build the given milestone from docs/08-build-plan.md, verify it, then stop for review
argument-hint: <milestone number, e.g. 1>
---
Build milestone M$ARGUMENTS from `docs/08-build-plan.md`.

1. Re-read `CLAUDE.md`, the milestone's section of `docs/08-build-plan.md`, and every doc and reference frame it touches
   (`reference/FRAMES.md` tells you which frames go with which section).
2. Make a short task list for the milestone, then implement it. Use the `invite-section-builder` skill for every section you build or change.
3. Verify: `npm run typecheck && npm run lint && npm run build`, then `npm run shots`.
4. Launch the `fidelity-reviewer` subagent for each section touched and fix every issue it rates as a mismatch.
5. Reply with: what was built, the exact things the user should test on their phone (`npm run dev -- --host`),
   known gaps/assumptions, and the suggested git commit message.
6. STOP. Don't start the next milestone until the user approves.
