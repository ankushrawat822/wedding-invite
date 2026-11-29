import { useEffect } from 'react'

const LINK_ID = 'cinzel-decorative-link'

const samples: { label: string; text: string; size: number }[] = [
  { label: 'Scroll name (32px)', text: 'VIVEK', size: 32 },
  { label: 'Scroll name, mixed case', text: 'Tanya', size: 32 },
  { label: 'Family name (27px)', text: 'TANYA KAPOOR', size: 27 },
  { label: 'Section title (25px)', text: 'THE CELEBRATIONS', size: 25 },
  { label: 'Section title (25px)', text: 'PRE-WEDDING SHOOT', size: 25 },
  { label: 'Section title (25px)', text: 'SEND YOUR WISHES', size: 25 },
  { label: 'Event title (28px)', text: 'SHUBH VIVAH', size: 28 },
  { label: 'Ordinal (22px)', text: '20TH', size: 22 },
  { label: 'Venue (32px)', text: 'RAMBAGH', size: 32 },
  { label: 'Venue, our dummy (32px)', text: 'UMAID BHAWAN', size: 32 },
  { label: 'Blessings (22px)', text: 'LT. SHRI RAMESH KAPOOR', size: 22 },
  { label: 'RSVP (40px)', text: 'RSVP', size: 40 },
]

/** Dev-only page at /?fonts — Cinzel vs Cinzel Decorative, for the owner's heading-font decision. */
export function FontCompare() {
  useEffect(() => {
    if (document.getElementById(LINK_ID)) return
    const link = document.createElement('link')
    link.id = LINK_ID
    link.rel = 'stylesheet'
    link.href =
      'https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700&display=swap'
    document.head.appendChild(link)
  }, [])

  return (
    <main data-section="font-compare" className="column py-6">
      <h1 className="mb-1 text-center text-[11px] uppercase tracking-[0.3em] text-gold">
        Heading font comparison
      </h1>
      <p className="mb-4 text-center text-[13px] italic text-ink-soft">
        Left: Cinzel · Right: Cinzel Decorative. Compare with frames 09, 12, 13, 14, 19, 23, 30.
      </p>
      <div className="paper p-4">
        <div className="grid grid-cols-2 gap-x-3 border-b border-paper-line pb-1 text-[10px] uppercase tracking-[0.25em] text-gold">
          <span>Cinzel</span>
          <span>Cinzel Decorative</span>
        </div>
        {samples.map((s) => (
          <div key={s.label + s.text} className="border-b border-paper-line/70 py-2.5">
            <p className="mb-1 text-[9px] uppercase tracking-[0.2em] text-ink-muted">{s.label}</p>
            <div className="grid grid-cols-2 gap-x-3">
              {['Cinzel', 'Cinzel Decorative'].map((family) => (
                <p
                  key={family}
                  className="min-w-0 text-ink"
                  style={{
                    fontFamily: `'${family}', serif`,
                    fontSize: `${s.size * 0.62}px`,
                    lineHeight: 1.1,
                    letterSpacing: '0.02em',
                    overflowWrap: 'anywhere',
                  }}
                >
                  {s.text}
                </p>
              ))}
            </div>
          </div>
        ))}
        <p className="mt-3 text-[10px] italic text-ink-muted">
          Sizes shown at 62% so both columns fit; the real sizes are in each row label.
        </p>
      </div>
    </main>
  )
}
