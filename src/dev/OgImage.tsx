import { Art } from '../components/ui/Art'
import { wedding } from '../content/wedding'

/**
 * Dev-only /?og — the 1200×630 social-preview card. `npm run og:build` screenshots this exact element
 * into public/og-image.jpg. Text comes from wedding.ts; art from assets.ts (hero bg, Ganesha, florals).
 */
export function OgImage() {
  const { couple, scroll, venue, celebrations } = wedding
  return (
    <div
      data-og
      className="relative overflow-hidden"
      style={{ width: 1200, height: 630, background: '#EEF1DD' }}
    >
      <Art name="hero.bg" className="absolute inset-0 size-full" style={{ aspectRatio: 'auto' }} />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(250,247,232,0) 0%, rgba(250,247,232,.55) 42%, rgba(250,247,232,.82) 100%)',
        }}
      />
      {/* florals */}
      <Art name="florals.peonyTopLeft" className="absolute -right-10 -top-10 w-[290px]" flip />
      <Art name="florals.peonyBottomRight" className="absolute -bottom-6 -right-8 w-[330px]" />
      <Art name="florals.peonyLeft" className="absolute -left-12 -bottom-10 w-[250px] opacity-70" />
      {/* Ganesha, left */}
      <div className="absolute left-[34px] top-[38px] w-[520px]">
        <Art name="hero.ganesha" alt={wedding.hero.ganeshaAlt} className="w-full" />
      </div>
      {/* copy, right */}
      <div
        className="absolute flex flex-col items-center text-center text-ink"
        style={{ left: 590, top: 176, width: 520 }}
      >
        <p
          className="font-medium uppercase text-gold"
          style={{ fontSize: 20, letterSpacing: '0.34em' }}
        >
          {scroll.eyebrow}
        </p>
        <h1
          className="mt-[22px] font-display font-normal"
          style={{ fontSize: 66, lineHeight: 1.05, letterSpacing: '0.01em' }}
        >
          {couple.groom.first}
          <span className="mx-[14px] text-gold" style={{ fontSize: 44 }}>
            &amp;
          </span>
          {couple.bride.first}
        </h1>
        <div
          className="mt-[26px] border border-paper-line bg-paper-2/90 font-medium"
          style={{
            fontSize: 26,
            padding: '8px 26px',
            borderRadius: 999,
            boxShadow: 'inset 0 1px 0 #fff',
          }}
        >
          {scroll.dateLong}
        </div>
        <p className="mt-[20px] font-medium" style={{ fontSize: 24 }}>
          {venue.name
            .join(' ')
            .replace(/\s+/g, ' ')
            .toLowerCase()
            .replace(/(^|\s)\S/g, (c) => c.toUpperCase())}
        </p>
        <p className="mt-[6px] font-normal italic text-ink-soft" style={{ fontSize: 20 }}>
          {venue.address[1]} · {celebrations.eyebrow}
        </p>
      </div>
    </div>
  )
}
