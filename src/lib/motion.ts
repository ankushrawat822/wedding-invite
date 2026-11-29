/** Easing + duration tokens (docs/04-motion-spec.md). */
type Bezier = [number, number, number, number]

export const ease: { out: Bezier; inOut: Bezier; soft: Bezier } = {
  out: [0.22, 1, 0.36, 1],
  inOut: [0.65, 0, 0.35, 1],
  soft: [0.33, 1, 0.68, 1],
}

export const dur = { fast: 0.2, base: 0.45, slow: 0.8, unroll: 1.1 } as const
