/**
 * Split text into grapheme clusters so Devanagari conjuncts and matras never break apart.
 * Uses Intl.Segmenter; falls back to code points on very old engines.
 */
export function splitGraphemes(text: string, locale = 'hi'): string[] {
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const seg = new Intl.Segmenter(locale, { granularity: 'grapheme' })
    return Array.from(seg.segment(text), (s) => s.segment)
  }
  return Array.from(text)
}
