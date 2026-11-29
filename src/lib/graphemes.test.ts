import { describe, expect, it } from 'vitest'
import { splitGraphemes } from './graphemes'

describe('splitGraphemes', () => {
  it('round-trips the text exactly', () => {
    for (const t of ['ॐ श्री गणेशाय नमः', 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।', 'abc']) {
      expect(splitGraphemes(t).join('')).toBe(t)
    }
  })

  it('never starts a cluster with a matra, virama or visarga', () => {
    const marks = /^[ऀ-ःऺ-ॏॢॣ]/u
    const clusters = splitGraphemes('वक्रतुण्ड महाकाय सूर्यकोटि निर्विघ्नं सर्वकार्येषु नमः')
    expect(clusters.filter((c) => marks.test(c))).toEqual([])
  })

  it('keeps a base letter and its matra together', () => {
    expect(splitGraphemes('कि')).toEqual(['कि'])
    expect(splitGraphemes('श्री').length).toBeLessThanOrEqual(2)
  })
})
