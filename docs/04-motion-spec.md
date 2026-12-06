# 04 · Motion Spec

Use `motion/react`. Put easing and duration tokens in `src/lib/motion.ts`:
```
ease.out      = [0.22, 1, 0.36, 1]     // default for reveals
ease.inOut    = [0.65, 0, 0.35, 1]     // scroll unroll, modal
ease.soft     = [0.33, 1, 0.68, 1]     // carousels/scale
dur.fast = 0.2s · dur.base = 0.45s · dur.slow = 0.8s · dur.unroll = 1.1s
```
**Reduced motion:** when `prefers-reduced-motion: reduce` is set, skip the typewriter (show the full text), skip
petals, make reveals instant opacity fades (150ms), stop the bell/latkan sway, and keep the scroll unroll as a 200ms fade.

Timestamped strips of the real motion are in `reference/motion/`. Each tile has its time in red.

| # | Animation | Trigger | Spec |
|---|---|---|---|
| M1 | **Mantra typewriter** | Hero mounted (+400ms) | Reveals "ॐ श्री गणेशाय नमः" one **grapheme cluster** at a time (use `Intl.Segmenter('hi', {granularity:'grapheme'})` so conjuncts/matras never break), a new cluster every 90ms. **Each cluster fades in (opacity 0 → 1, ~250ms) instead of hard-appearing** (frame 02 shows the last letters semi-transparent); all clusters are in the DOM from the start (opacity 0) so nothing reflows. Then after a 250ms pause, the 2 shloka lines reveal at 45ms/cluster with the same fade. No caret. The text block reserves its final height up front, so nothing shifts. Ref: `hero-typewriter.jpg` |
| M2 | **Bell & latkan sway** | Always (when in view) | Hero: 6 marigold strings each ending in a bell, sway as one unit per string. Each bell/string/latkan rotates around its top hook: ±3°, 3.2–4.4s period (randomised per item), `ease-in-out`, infinite alternate, with a staggered start. Use CSS keyframes with `transform-origin: top center`. Pause when off-screen (IntersectionObserver). |
| M3 | **Ganesha float** | Always | translateY 0 → −6px, 5s, ease-in-out, infinite alternate. Very subtle. |
| M4 | **Section reveal** | Element enters viewport (amount 0.25, once) | Children fade from opacity 0 → 1 and translateY 18px → 0, 700ms `ease.out`, 90ms stagger. Decorative florals: opacity 0 → 1 and scale 1.04 → 1, 1000ms. |
| M5 | **"Tap to open" pulse** | Scroll closed | Gold dot: scale 1 → 1.6 → 1 with a ring that expands and fades (box-shadow 0 → 10px, 1.6s infinite). The hint text breathes in opacity .65 ↔ 1. |
| M6 | ~~Press ripple~~ **REMOVED (owner decision)** | – | The circle in frame 06 (and on the Send button, lightbox, popover, dropzone) is the screen recorder's touch indicator, not part of the site. Use only a subtle `:active` press state (scale .985, 120ms) on the scroll, pills and cards. |
| M7 | **Scroll unroll** | Tap | t=0: hint and dot fade out (200ms). t=150ms: the bottom rod translates down from the closed gap to the open height over `dur.unroll` (1.1s) with `ease.inOut`, and the rod gets a tiny 0 → 360° "rolling" highlight shift (animate the rod's gradient `background-position`). The paper height grows in sync (animate the container height or use `clip-path: inset(0 0 X 0)` in sync with the rod). Paper content is revealed top-down as it uncovers, and each content line also fades + rises 8px as the paper passes it (stagger 70ms). The card's min-height grows to fit, and the page must not jump: the scroll is anchored to the top rod. Ref: `scroll-tap-and-unroll.jpg` (the rod is fully down at ~0.9–1.1s after the tap). |
| M8 | **Rose petal shower** | Starts with M7 | A full-viewport `<canvas>` overlay (fixed, `pointer-events:none`, z above cards). Spawn ~70 petals over 2.2s from above the viewport top across the full width, plus a burst of ~20 from the top rod. Petal = elongated ellipse/teardrop 8–16px long (some with a lighter centre stroke), colours petal-1…4 weighted to crimson. Physics: fall speed **110–190px/s** (the original 40–70px/s can't clear an 844px screen within the ~6–7s the reference shows; implemented in `src/lib/petals.ts`; burst petals launch outward then settle to this speed), horizontal sway sin(t·f)·A (A 15–40px), rotation 2D + a fake 3D flip (scaleX = cos(φ)). Lifetime until it leaves the bottom. Total effect ends ~6–7s after the tap and the canvas unmounts afterwards. Cap DPR at 2. Ref: `petal-shower.jpg` |
| M9 | **Calendar popover** | Tap the date pill | The pill shows a press state (bg darkens 4%, 120ms). The popover (anchored **above** the pill, overlapping its top edge, frame 10) scales 0.96 → 1 + fades in, 180ms, origin bottom-centre. Ref: `calendar-popover-flow.jpg` |
| M10 | **Carousel slide scale** | — | **Dropped (owner rule: frames win).** Frames 15–18 show neighbours at full height and opacity, so the carousel has no scale/fade tween. Text under the carousel still cross-fades on `select` (150ms out / 250ms in, 6px rise). Dots animate width/colour 200ms. Ref: `celebrations-swipe*.jpg`, `prewedding-swipe.jpg` |distanceFromCentre|))` and opacity .85 → 1, computed on Embla's `scroll` event, applied via `transform` (no layout). Text under the carousel cross-fades on `select` (150ms out / 250ms in, 6px rise). Dots animate width/colour 200ms. Ref: `celebrations-swipe*.jpg`, `prewedding-swipe.jpg` |
| M11 | **Event card → detail** | Tap event card | Shared-layout zoom (`layoutId` on the card), 420ms `ease.inOut`. Backdrop fades 250ms. Close reverses it. |
| M12 | **Lightbox** | Tap a photo | The overlay (**column-width only**, 440px max, centred) fades in 250ms. The image zooms from the thumbnail's rect (shared `layoutId`) 380ms. Swipes inside the lightbox slide horizontally (Embla). Close: fade + zoom back. Ref: `prewedding-lightbox.jpg` |
| M13 | **Wish submit** | Submit | The button label cross-fades to "Sending…" (min visible 600ms, even if the network is faster). On success the success line fades/rises in, and the new wish item enters at the top of the list with height 0 → auto + opacity (350ms). The existing items shift down smoothly (`layout` prop). Ref: `wishes-submit.jpg` |
| M14 | **Photo upload** | Files selected | Thumbs pop in (scale .9 → 1, opacity, 40ms stagger). The progress bar fills. The check badge pops (scale 0 → 1.15 → 1, 300ms). The count line number cross-fades. Ref: `photo-upload.jpg` |
| M16 | **Hero video** | In view (≥50%) | IntersectionObserver: `play()` muted + loop (playsInline, preload="metadata"); out of view / tab hidden → `pause()`. Poster until it plays. **Reduced motion: never autoplay; show the play button.** Speaker button toggles `muted`; audible video ⇒ `setVideoSoundActive(true)` (pauses the music), muted/paused ⇒ false (music resumes). Placeholder play circle has no animation. |
| M15 | **Music button** | After unroll | Fades and scales in from .8 at t=1.4s after the tap. When playing, 3 tiny equaliser bars animate inside the button. |

Performance budget: 60fps on a mid-range Android. Only animate `transform`/`opacity` (except the M7 clip-path),
use `will-change` sparingly and remove it after the animation, and keep the petals on a single canvas.
