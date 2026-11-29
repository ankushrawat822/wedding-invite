/** Seeded RNG (mulberry32) — deterministic "hand-made" variation. Never use Math.random() in art. */
export interface Rng {
  next(): number
  range(a: number, b: number): number
  int(a: number, b: number): number
  /** approx. normal, mean 0, sd 1 */
  gauss(): number
  jitter(v: number, amount: number): number
  pick<T>(arr: readonly T[]): T
  chance(p: number): boolean
}

function hash(seed: number | string): number {
  if (typeof seed === 'number') return seed >>> 0
  let h = 2166136261
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

export function rng(seed: number | string): Rng {
  let a = hash(seed) || 1
  const next = () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  const r: Rng = {
    next,
    range: (lo, hi) => lo + next() * (hi - lo),
    int: (lo, hi) => Math.floor(lo + next() * (hi - lo + 1)),
    gauss: () => (next() + next() + next() + next() - 2) * 1.7320508,
    jitter: (v, amt) => v + (next() * 2 - 1) * amt,
    pick: (arr) => arr[Math.floor(next() * arr.length)] as (typeof arr)[number],
    chance: (p) => next() < p,
  }
  return r
}
