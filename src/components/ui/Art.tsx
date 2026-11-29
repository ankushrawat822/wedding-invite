import type { CSSProperties } from 'react'
import { resolveArt, type AnyArtKey } from '../../content/assets'

/** Dashed placeholder outlines + key labels: dev only, and only when the URL has ?outlines. */
const showOutlines =
  import.meta.env.DEV && new URLSearchParams(window.location.search).has('outlines')

interface ArtProps {
  name: AnyArtKey
  className?: string
  style?: CSSProperties
  flip?: boolean
  alt?: string
}

/**
 * Renders art from assets.ts. With no `src` yet it draws a soft blurred-blob placeholder
 * in the entry's tint colours (never a broken image). Dev builds add a dashed outline + label.
 */
export function Art({ name, className = '', style, flip, alt = '' }: ArtProps) {
  const { key, entry, alias } = resolveArt(name)
  const [w, h] = entry.size
  const flipped = flip ?? alias?.flip
  const transform = [flipped ? 'scaleX(-1)' : '', alias?.scale ? `scale(${alias.scale})` : '']
    .filter(Boolean)
    .join(' ')
  const base: CSSProperties = {
    aspectRatio: `${w} / ${h}`,
    opacity: alias?.opacity,
    transform: transform || undefined,
    pointerEvents: 'none',
    ...style,
  }

  if (entry.src) {
    return (
      <img
        src={entry.src}
        alt={alt}
        aria-hidden={alt ? undefined : true}
        draggable={false}
        className={`block select-none ${className}`}
        style={base}
      />
    )
  }

  const [a, b = a, c = b] = entry.placeholder.tint
  const shape = entry.placeholder.shape
  const blobs =
    shape === 'full'
      ? `radial-gradient(ellipse at 50% 30%, ${a} 0%, ${b} 55%, ${c} 100%)`
      : shape === 'row'
        ? `radial-gradient(ellipse 30% 70% at 20% 80%, ${a}CC, transparent 70%), radial-gradient(ellipse 34% 80% at 50% 75%, ${b}CC, transparent 70%), radial-gradient(ellipse 28% 60% at 82% 85%, ${c}CC, transparent 70%)`
        : shape === 'corner'
          ? `radial-gradient(circle at 25% 30%, ${a}CC, transparent 45%), radial-gradient(circle at 60% 55%, ${b}CC, transparent 40%), radial-gradient(circle at 40% 80%, ${c}AA, transparent 40%)`
          : shape === 'edge'
            ? `radial-gradient(ellipse 60% 25% at 50% 20%, ${a}CC, transparent 70%), radial-gradient(ellipse 60% 25% at 50% 55%, ${b}CC, transparent 70%), radial-gradient(ellipse 60% 25% at 50% 85%, ${c}AA, transparent 70%)`
            : `radial-gradient(circle at 50% 45%, ${a}DD, ${b}88 50%, transparent 72%)`

  return (
    <div
      role={alt ? 'img' : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      data-art={key}
      className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} ${className}`}
      style={base}
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: blobs,
          filter: 'blur(10px)',
          opacity: shape === 'full' ? 1 : 0.8,
        }}
      />
      {showOutlines && (
        <span
          className="absolute inset-0 border border-dashed border-gold/60 text-[8px] leading-none text-gold"
          style={{ fontFamily: 'monospace' }}
        >
          {key}
        </span>
      )}
    </div>
  )
}
