/**
 * Hero decoration placement (measured from reference frame 01).
 * `left` is the string's centre as a % of card width; `len` is the total hang length in px
 * (marigold string + bell). Longest hangs on the OUTER edge, shortest nearest the centre.
 */
export interface HangingString {
  left: number
  len: number
  /** sway period in seconds (3.2–4.4, varied per item) */
  period: number
  /** stagger so strings never swing in lockstep */
  delay: number
}

export const hangingStrings: HangingString[] = [
  // left side, outer → inner
  { left: 3.9, len: 138, period: 3.7, delay: -0.4 },
  { left: 12.2, len: 113, period: 3.3, delay: -1.6 },
  { left: 21.5, len: 80, period: 4.2, delay: -2.3 },
  // right side, inner → outer
  { left: 80.6, len: 80, period: 3.9, delay: -0.9 },
  { left: 88.6, len: 113, period: 3.4, delay: -2.8 },
  { left: 96.8, len: 138, period: 4.4, delay: -1.2 },
]

export const BELL_W = 34
export const BELL_H = 41
export const MARIGOLD_W = 16
