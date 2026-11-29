import type { CSSProperties } from 'react'
import { artSrc, resolveArt, type AnyArtKey } from '../../content/assets'
import { vectorPieces } from '../../art/registry'

/** Dashed placeholder outlines + key labels: dev only, and only when the URL has ?outlines. */
const showOutlines =
  import.meta.env.DEV && new URLSearchParams(window.location.search).has('outlines')

interface ArtProps {
  name: AnyArtKey
  className?: string
  style?: CSSProperties
  flip?: boolean
  alt?: string
  /** extra props for inline vector pieces (e.g. { length: 120 } for strings/latkans) */
  pieceProps?: Record<string, unknown>
}

/**
 * Renders art from assets.ts. With no `src` yet it draws a soft blurred-blob placeholder
 * in the entry's tint colours (never a broken image). Dev builds add a dashed outline + label.
 */
export function Art({ name, className = '', style, flip, alt = '', pieceProps }: ArtProps) {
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

  const src = artSrc(entry)
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        aria-hidden={alt ? undefined : true}
        draggable={false}
        className={`block select-none ${className}`}
        style={base}
      />
    )
  }

  // Original inline vector art (animated parts: bells, marigold strings, latkans).
  const Vector = vectorPieces[key]
  if (Vector) {
    const { aspectRatio: _ratio, ...vectorStyle } = base
    void _ratio
    return (
      <Vector
        {...pieceProps}
        className={`block ${className}`}
        style={{ overflow: 'visible', ...vectorStyle }}
      />
    )
  }

  const [a, b = a, c = b] = entry.placeholder.tint
  const shape = entry.placeholder.shape

  // Hanging garland / bead string: crisp repeating beads (a blur would make it vanish at ~10px wide).
  if (shape === 'string') {
    return (
      <div
        aria-hidden
        data-art={key}
        className={className}
        style={{
          ...base,
          borderRadius: 6,
          backgroundImage: `radial-gradient(circle at 50% 50%, ${a} 0 38%, transparent 40%), linear-gradient(${b}, ${c})`,
          backgroundSize: '100% 9px, 100% 100%',
          backgroundBlendMode: 'normal',
          opacity: 0.9,
        }}
      />
    )
  }

  // Brass temple bell silhouette (crisp, so the hanging strings read as bells even before real art).
  if (shape === 'bell') {
    return (
      <div
        aria-hidden
        data-art={key}
        className={className}
        style={{
          ...base,
          backgroundImage: `linear-gradient(100deg, ${c}, ${b} 45%, ${a} 100%)`,
          clipPath: 'polygon(38% 0, 62% 0, 66% 8%, 80% 55%, 100% 100%, 0 100%, 20% 55%, 34% 8%)',
          opacity: 0.95,
        }}
      />
    )
  }

  // Thin inset arch outline (placeholder for the hero frame).
  if (shape === 'frame') {
    return (
      <div aria-hidden data-art={key} className={className} style={base}>
        <div
          className="absolute inset-[10px] rounded-t-[44%_9%] border-2 border-b-0"
          style={{ borderColor: `${a}CC` }}
        />
      </div>
    )
  }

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
