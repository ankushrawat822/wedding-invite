import { describe, expect, it } from 'vitest'
import { mapsUrl } from './maps'

describe('mapsUrl', () => {
  it('builds the official search deep link with an encoded query', () => {
    const url = new URL(mapsUrl('Umaid Bhawan Palace, Jodhpur'))
    expect(url.origin + url.pathname).toBe('https://www.google.com/maps/search/')
    expect(url.searchParams.get('api')).toBe('1')
    expect(url.searchParams.get('query')).toBe('Umaid Bhawan Palace, Jodhpur')
  })
  it('encodes ampersands and non-ASCII safely', () => {
    const url = new URL(mapsUrl('A & B, Jaipur — राजस्थान'))
    expect(url.searchParams.get('query')).toBe('A & B, Jaipur — राजस्थान')
    expect(mapsUrl('a&b')).toContain('a%26b')
  })
})
