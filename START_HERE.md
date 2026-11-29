# Start here

This kit gives Claude Code (in VS Code) everything it needs to build the wedding-invite website from the reference
video. There's no code in it yet. Claude Code writes the code, milestone by milestone.

## 1. Set up the folder
1. Unzip this kit into a new empty folder, e.g. `wedding-invite/`. Make sure the hidden `.claude/` folder came along.
2. Open the folder in VS Code and start Claude Code there (Claude Code extension, or `claude` in the terminal).
3. Optional but recommended: `git init` first, so each approved milestone can be committed.
4. Requirements on your machine: Node.js 20+ and npm. Playwright will download its browsers during Milestone 0.

## 2. Paste the prompt
Open `PROMPT.md`, copy everything in it, and paste it as your first message in Claude Code.
Claude reads all the docs and reference images, summarises them, asks any questions and waits. Reply "go" and it builds
Milestone 0, then stops for your review. For later milestones, just type `/milestone 1`, `/milestone 2`, …

## 3. While it builds: make the artwork
Open `docs/07-assets-and-ai-prompts.md`. Generate each illustration with your AI image tool (prompts included), remove
backgrounds where marked, save them with the exact file names into `public/art/`, then type `/swap-assets` in Claude Code.
Put your pre-wedding photos in `public/photos/prewedding/` and a royalty-free instrumental at `public/audio/theme.mp3`.

## 4. Supabase (Milestone 6)
Create a free project at supabase.com. Claude Code writes `supabase/schema.sql` and a README with the exact clicks.
Copy `.env.example` to `.env.local` and fill in the URL and anon key. Until then the site runs on mock data.

## 5. Personalise
Change names, dates, venue, events and contacts in `docs/06-content.md`, then ask Claude Code to sync
`src/content/wedding.ts`. Or just edit that file directly once it exists.

## What's in the kit
```
CLAUDE.md                       project memory Claude Code loads every session
PROMPT.md                       the kickoff prompt
docs/01-09                      product, design system, section spec, motion, architecture, content, assets, plan, QA
reference/frames/  (31)         stills from the video, one per state/section
reference/motion/  (11)         timestamped animation strips (scroll unroll, petals, carousels, lightbox, forms)
reference/FRAMES.md             index of the images + which overlays to ignore
.claude/settings.json           safe command permissions
.claude/commands/               /milestone, /visual-check, /swap-assets
.claude/agents/fidelity-reviewer.md   independent screenshot-vs-reference reviewer
.claude/skills/invite-section-builder/SKILL.md   per-section build checklist
.env.example
```

Tip: if your Claude Code has Anthropic's `frontend-design` plugin skill, it's fine to enable it too. The design decisions
in `docs/02` still win, because the goal is fidelity to the reference, not a new look.
