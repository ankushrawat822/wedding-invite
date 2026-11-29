/** Framework-free rose-petal physics + drawing for <PetalShower> (docs/04 M8). */

export interface Origin {
  /** Viewport-space rect of the top rod, where the burst starts. */
  x: number
  y: number
  w: number
}

interface Petal {
  spawnAt: number
  burst: boolean
  x: number
  y: number
  vx: number
  vy: number
  targetVy: number
  len: number
  width: number
  color: string
  rot: number
  spin: number
  phi: number
  flip: number
  swayA: number
  swayF: number
  swayPhase: number
  age: number
  vein: boolean
  started: boolean
  dead: boolean
}

// Weighted towards crimson: petal-1 ×3, petal-2 ×2, petal-3, petal-4.
const COLORS = ['#C8324F', '#C8324F', '#C8324F', '#D9506A', '#D9506A', '#E8A2B2', '#F4CCD5']
const rand = (a: number, b: number) => a + Math.random() * (b - a)

export const SHOWER_RAIN_SECONDS = 2.2
const RAIN_COUNT = 70
const BURST_COUNT = 20
const MAX_SECONDS = 9

function make(spawnAt: number, burst: boolean, x: number, y: number): Petal {
  return {
    spawnAt,
    burst,
    x,
    y,
    vx: burst ? rand(-140, 140) : 0,
    vy: burst ? rand(-70, 30) : rand(110, 190),
    targetVy: rand(110, 190),
    len: rand(10, 19),
    width: rand(4, 7.5),
    color: COLORS[Math.floor(Math.random() * COLORS.length)] ?? '#C8324F',
    rot: rand(0, Math.PI * 2),
    spin: rand(-2.5, 2.5),
    phi: rand(0, Math.PI * 2),
    flip: rand(2, 5),
    swayA: rand(15, 40),
    swayF: rand(1, 2),
    swayPhase: rand(0, Math.PI * 2),
    age: 0,
    vein: Math.random() < 0.4,
    started: false,
    dead: false,
  }
}

export class PetalEngine {
  private petals: Petal[] = []
  private t = 0

  constructor(
    private vw: number,
    private vh: number,
    origin: Origin,
  ) {
    for (let i = 0; i < RAIN_COUNT; i++) {
      this.petals.push(make((i / RAIN_COUNT) * SHOWER_RAIN_SECONDS, false, rand(0, vw), -20))
    }
    for (let i = 0; i < BURST_COUNT; i++) {
      this.petals.push(make(rand(0, 0.5), true, origin.x + rand(0, origin.w), origin.y))
    }
  }

  resize(vw: number, vh: number) {
    this.vw = vw
    this.vh = vh
  }

  /** Advance by dt seconds. Returns true while anything is still on screen or yet to spawn. */
  update(dt: number): boolean {
    this.t += dt
    let active = false
    for (const p of this.petals) {
      if (p.dead) continue
      if (!p.started) {
        if (this.t < p.spawnAt) {
          active = true
          continue
        }
        p.started = true
      }
      p.age += dt
      p.vy += (p.targetVy - p.vy) * Math.min(1, dt * 1.5)
      p.vx *= Math.max(0, 1 - dt * 1.2)
      p.x += p.vx * dt
      p.y += p.vy * dt
      p.rot += p.spin * dt
      p.phi += p.flip * dt
      if (p.y > this.vh + 30) p.dead = true
      else active = true
    }
    return active && this.t < MAX_SECONDS
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.clearRect(0, 0, this.vw, this.vh)
    for (const p of this.petals) {
      if (!p.started || p.dead) continue
      const sx = Math.cos(p.phi)
      const px = p.x + p.swayA * Math.sin(p.age * p.swayF + p.swayPhase)
      const l = p.len
      const w = p.width
      ctx.save()
      ctx.translate(px, p.y)
      ctx.rotate(p.rot)
      ctx.scale(sx, 1)
      ctx.fillStyle = p.color
      ctx.beginPath()
      ctx.moveTo(0, -l / 2)
      ctx.bezierCurveTo(w * 1.2, -l / 4, w, l / 3, 0, l / 2)
      ctx.bezierCurveTo(-w, l / 3, -w * 1.2, -l / 4, 0, -l / 2)
      ctx.fill()
      if (p.vein) {
        ctx.strokeStyle = 'rgba(255,255,255,0.35)'
        ctx.lineWidth = 0.8
        ctx.beginPath()
        ctx.moveTo(0, -l * 0.35)
        ctx.lineTo(0, l * 0.35)
        ctx.stroke()
      }
      ctx.restore()
    }
  }
}
