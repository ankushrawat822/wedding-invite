import { describe, expect, it } from 'vitest'
import { buildIcs, foldLine, googleCalendarUrl, toUtcStamp, type CalendarEvent } from './calendar'

const ev: CalendarEvent = {
  title: "Kabir & Meher's Wedding",
  start: '2027-02-14T19:00:00+05:30',
  end: '2027-02-14T23:30:00+05:30',
  location: 'Umaid Bhawan Palace, Circuit House Road, Jodhpur, Rajasthan',
  description: 'With love, the Oberoi & Malhotra families. https://example.com',
  slug: 'kabir-meher',
}

describe('toUtcStamp', () => {
  it('converts IST (+05:30) wall-clock to UTC', () => {
    expect(toUtcStamp(ev.start)).toBe('20270214T133000Z')
    expect(toUtcStamp(ev.end)).toBe('20270214T180000Z')
  })
  it('rolls the date back across midnight', () => {
    expect(toUtcStamp('2027-02-14T02:00:00+05:30')).toBe('20270213T203000Z')
  })
  it('throws on invalid input', () => {
    expect(() => toUtcStamp('nope')).toThrow()
  })
})

describe('googleCalendarUrl', () => {
  it('builds a prefilled TEMPLATE url with UTC dates', () => {
    const url = new URL(googleCalendarUrl(ev))
    expect(url.origin + url.pathname).toBe('https://calendar.google.com/calendar/render')
    expect(url.searchParams.get('action')).toBe('TEMPLATE')
    expect(url.searchParams.get('text')).toBe(ev.title)
    expect(url.searchParams.get('dates')).toBe('20270214T133000Z/20270214T180000Z')
    expect(url.searchParams.get('location')).toBe(ev.location)
    expect(url.searchParams.get('details')).toBe(ev.description)
  })
})

describe('buildIcs', () => {
  const ics = buildIcs(ev, new Date('2026-11-29T10:00:00Z'))

  it('is a CRLF-terminated VCALENDAR with one VEVENT', () => {
    expect(ics.startsWith('BEGIN:VCALENDAR\r\n')).toBe(true)
    expect(ics.endsWith('END:VCALENDAR\r\n')).toBe(true)
    expect(ics.match(/BEGIN:VEVENT/g)).toHaveLength(1)
    expect(ics).not.toMatch(/[^\r]\n/)
  })
  it('has correct UTC times, stamp and escaped text', () => {
    expect(ics).toContain('DTSTART:20270214T133000Z')
    expect(ics).toContain('DTEND:20270214T180000Z')
    expect(ics).toContain('DTSTAMP:20261129T100000Z')
    expect(ics).toContain("SUMMARY:Kabir & Meher's Wedding")
    expect(ics).toContain('LOCATION:Umaid Bhawan Palace\\, Circuit House Road\\,')
  })
  it('adds a 1-day-before display alarm', () => {
    expect(ics).toContain('BEGIN:VALARM\r\nTRIGGER:-P1D\r\nACTION:DISPLAY')
  })
  it('folds every line to at most 75 octets', () => {
    const enc = new TextEncoder()
    for (const line of ics.split('\r\n')) expect(enc.encode(line).length).toBeLessThanOrEqual(75)
  })
})

describe('foldLine', () => {
  it('leaves short lines alone and unfolds back to the original', () => {
    expect(foldLine('short')).toBe('short')
    const long = 'DESCRIPTION:' + 'ä'.repeat(120)
    expect(foldLine(long).replace(/\r\n /g, '')).toBe(long)
  })
})

describe('eventCalendarEvent', () => {
  it('maps a celebration to a titled, timed, located calendar entry', async () => {
    const { eventCalendarEvent } = await import('./calendar')
    const { wedding } = await import('../content/wedding')
    const sangeet = wedding.celebrations.events.find((e) => e.id === 'sangeet')!
    const ev = eventCalendarEvent(sangeet)
    expect(ev.title).toBe("Sangeet · Kabir & Meher's Wedding")
    expect(toUtcStamp(ev.start)).toBe('20270213T133000Z') // 7:00 pm IST
    expect(toUtcStamp(ev.end)).toBe('20270213T180000Z') // 11:30 pm IST
    expect(ev.location).toMatch(/^Main Lawn,.*Umaid Bhawan Palace/)
    expect(ev.description).toContain('Ring Exchange 7:00 pm onwards')
    expect(buildIcs(ev, new Date('2026-12-06T00:00:00Z'))).toContain('TRIGGER:-P1D')
  })
})
