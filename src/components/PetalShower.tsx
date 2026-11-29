import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { PetalEngine, type Origin } from '../lib/petals'

interface Props {
  origin: Origin
  onDone: () => void
}

/**
 * Full-viewport canvas rose-petal shower (fixed, pointer-events none, above the cards).
 * A single canvas, DPR capped at 2; unmounts itself (via onDone) when the last petal has left.
 */
export function PetalShower({ origin, onDone }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const doneRef = useRef(onDone)
  useEffect(() => {
    doneRef.current = onDone
  }, [onDone])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) {
      doneRef.current()
      return
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const engine = new PetalEngine(window.innerWidth, window.innerHeight, origin)
    const fit = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      engine.resize(w, h)
    }
    fit()
    window.addEventListener('resize', fit)

    let raf = 0
    let last = performance.now()
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const alive = engine.update(dt)
      engine.draw(ctx)
      if (alive) raf = requestAnimationFrame(frame)
      else doneRef.current()
    }
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', fit)
    }
    // origin is captured once at tap time
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return createPortal(
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-50 h-full w-full"
    />,
    document.body,
  )
}
