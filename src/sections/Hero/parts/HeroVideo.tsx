import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { useReducedMotion } from 'motion/react'
import { Play, Volume2, VolumeX } from 'lucide-react'
import { wedding } from '../../../content/wedding'
import { setVideoSoundActive } from '../../../lib/audioFocus'

type VideoConfig = Omit<typeof wedding.hero.video, 'frame'> & { frame: 'rounded' | 'arch' }

interface Props {
  config?: VideoConfig
  /** override the frame silhouette (used by the /?art gallery to show both) */
  shape?: 'rounded' | 'arch'
  className?: string
}

const GOLD_EDGE = 'linear-gradient(135deg,#E9C77E,#9C8A5A 45%,#C9A45C 75%,#8C6A22)'

const radii = {
  rounded: { outer: '12px', inner: '10.5px', media: '6px' },
  arch: {
    outer: '50% 50% 12px 12px / 46% 46% 12px 12px',
    inner: '50% 50% 10.5px 10.5px / 44% 44% 10.5px 10.5px',
    media: '50% 50% 6px 6px / 42% 42% 6px 6px',
  },
} as const

/**
 * Hero video slot: cream mat + thin antique-gold border + soft shadow. With no `src` it renders an
 * intentional poster (cream→sage, gold play circle, italic caption). With a `src` it autoplays muted +
 * loop (playsInline, preload="metadata") while in view, pauses out of view, and has a sound toggle that
 * pauses the background music while the video is audible (lib/audioFocus).
 */
/** Dev-only: ?videoSrc=/video/x.mp4 previews a video without editing wedding.ts (stripped from production builds). */
function withDevOverride(config: VideoConfig): VideoConfig {
  if (!import.meta.env.DEV) return config
  const src = new URLSearchParams(window.location.search).get('videoSrc')
  return src ? { ...config, src } : config
}

export function HeroVideo({
  config: configProp = wedding.hero.video,
  shape,
  className = '',
}: Props) {
  const config = withDevOverride(configProp)
  const reduce = useReducedMotion()
  const frame = shape ?? config.frame
  const r = radii[frame]
  const hasVideo = Boolean(config.src)

  const wrap = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const userPaused = useRef(false)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)

  const tryPlay = useCallback(() => {
    const el = video.current
    if (!el) return
    el.play().catch(() => setPlaying(false)) // autoplay blocked → show the play button
  }, [])

  // Autoplay when ≥50% in view; pause when out of view or tab hidden. Never autoplay with reduced motion.
  useEffect(() => {
    const el = wrap.current
    if (!hasVideo || !el || reduce) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          if (!userPaused.current) tryPlay()
        } else video.current?.pause()
      },
      { threshold: 0.5 },
    )
    io.observe(el)
    const onVis = () => document.hidden && video.current?.pause()
    document.addEventListener('visibilitychange', onVis)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [hasVideo, reduce, tryPlay])

  // Audible video pauses the background music; muting / pausing resumes it.
  useEffect(() => {
    setVideoSoundActive(hasVideo && playing && !muted)
    return () => setVideoSoundActive(false)
  }, [hasVideo, playing, muted])

  const togglePlay = () => {
    const el = video.current
    if (!el) return
    if (el.paused) {
      userPaused.current = false
      tryPlay()
    } else {
      userPaused.current = true
      el.pause()
    }
  }
  const toggleMute = () => {
    const el = video.current
    if (!el) return
    el.muted = !el.muted
    setMuted(el.muted)
    if (!el.muted && el.paused) {
      userPaused.current = false
      tryPlay()
    }
  }

  const frameStyle: CSSProperties = {
    borderRadius: r.outer,
    backgroundImage: GOLD_EDGE,
    boxShadow: '0 14px 26px -12px rgba(60,45,20,.5), 0 2px 5px rgba(60,45,20,.14)',
  }

  return (
    <figure ref={wrap} className={`relative mx-auto ${className}`} data-hero-video>
      <div className="p-[1.5px]" style={frameStyle}>
        <div
          className="bg-paper p-[6px] shadow-[inset_0_0_0_1px_rgba(230,222,196,.9)]"
          style={{ borderRadius: r.inner }}
        >
          <div
            className="relative isolate overflow-hidden"
            style={{ aspectRatio: config.aspectRatio, borderRadius: r.media }}
            role={hasVideo ? undefined : 'img'}
            aria-label={hasVideo ? undefined : config.caption}
          >
            {/* poster / placeholder layer */}
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: config.poster
                  ? `url(${config.poster})`
                  : 'radial-gradient(ellipse at 50% 32%, #F8F5E2 0%, #EAF0D9 58%, #D5E4CA 100%)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />
            {!config.poster && (
              <div
                aria-hidden
                className="absolute inset-[7px] border border-gold/40"
                style={{
                  borderRadius: frame === 'arch' ? '50% 50% 3px 3px / 40% 40% 3px 3px' : '3px',
                }}
              />
            )}

            {hasVideo && (
              <video
                ref={video}
                src={config.src}
                poster={config.poster || undefined}
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={config.caption}
                className="absolute inset-0 size-full object-cover"
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
              />
            )}

            {/* play control: decorative on the placeholder, a real button when there is a video */}
            {(!hasVideo || !playing) &&
              (hasVideo ? (
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={config.playLabel}
                  className="absolute inset-0 z-10 grid place-items-center"
                >
                  <PlayCircle />
                </button>
              ) : (
                <div aria-hidden className="absolute inset-0 z-10 grid place-items-center pb-5">
                  <PlayCircle />
                </div>
              ))}
            {hasVideo && playing && (
              <button
                type="button"
                onClick={togglePlay}
                aria-label={config.pauseLabel}
                className="absolute inset-0 z-10"
              />
            )}

            {!hasVideo && (
              <figcaption className="absolute inset-x-3 bottom-2.5 z-10 text-center text-[clamp(11.5px,3.3vw,13.5px)] font-normal italic leading-tight text-ink-soft">
                {config.caption}
              </figcaption>
            )}

            {hasVideo && (
              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? config.unmuteLabel : config.muteLabel}
                aria-pressed={!muted}
                className="pressable absolute bottom-1.5 right-1.5 z-20 grid size-8 place-items-center rounded-full border border-paper-line bg-paper/90 text-gold shadow-[0_2px_6px_-2px_rgba(60,45,20,.4)]"
              >
                {muted ? (
                  <VolumeX size={15} strokeWidth={1.4} />
                ) : (
                  <Volume2 size={15} strokeWidth={1.4} />
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </figure>
  )
}

/** Gold play-button circle. */
function PlayCircle() {
  return (
    <span className="relative grid size-[54px] place-items-center rounded-full border-[1.5px] border-gold bg-paper/85 text-[#8C6A22] shadow-[0_6px_14px_-6px_rgba(60,45,20,.5),inset_0_1px_0_#fff]">
      <span aria-hidden className="absolute -inset-1.5 rounded-full border border-gold/35" />
      <Play size={20} strokeWidth={1.4} fill="currentColor" className="translate-x-[1.5px]" />
    </span>
  )
}
