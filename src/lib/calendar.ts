import { wedding, type CelebrationEvent } from '../content/wedding'

export interface CalendarEvent {
  title: string
  /** ISO 8601 with offset, e.g. 2027-02-14T19:00:00+05:30 */
  start: string
  end: string
  location: string
  description: string
  reminderMinutesBefore?: number
  slug?: string
}

const pad = (n: number) => String(n).padStart(2, '0')

/** ISO with offset → UTC basic format `YYYYMMDDTHHMMSSZ` (exact wall-clock in any calendar app). */
export function toUtcStamp(iso: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) throw new Error(`Invalid date: ${iso}`)
  return (
    `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}` +
    `T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`
  )
}

export function googleCalendarUrl(ev: CalendarEvent): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: ev.title,
    dates: `${toUtcStamp(ev.start)}/${toUtcStamp(ev.end)}`,
    location: ev.location,
    details: ev.description,
  })
  return `https://calendar.google.com/calendar/render?${params.toString()}`
}

const escapeText = (s: string) =>
  s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n')

/** RFC 5545 line folding: max 75 octets per line, continuation lines start with a space. */
export function foldLine(line: string): string {
  const enc = new TextEncoder()
  if (enc.encode(line).length <= 75) return line
  const out: string[] = []
  let cur = ''
  let curBytes = 0
  let limit = 75
  for (const ch of line) {
    const b = enc.encode(ch).length
    if (curBytes + b > limit) {
      out.push(cur)
      cur = ''
      curBytes = 0
      limit = 74 // leading space counts as one octet
    }
    cur += ch
    curBytes += b
  }
  out.push(cur)
  return out.join('\r\n ')
}

function alarmTrigger(minutes: number): string {
  if (minutes % (24 * 60) === 0) return `-P${minutes / (24 * 60)}D`
  if (minutes % 60 === 0) return `-PT${minutes / 60}H`
  return `-PT${minutes}M`
}

/** Build an .ics file (UTC times, VALARM reminder). `now` is injectable for tests. */
export function buildIcs(ev: CalendarEvent, now: Date = new Date()): string {
  const slug = ev.slug ?? wedding.slug
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Shaadi Invite//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${toUtcStamp(ev.start)}-${slug}@shaadi-invite`,
    `DTSTAMP:${toUtcStamp(now.toISOString())}`,
    `DTSTART:${toUtcStamp(ev.start)}`,
    `DTEND:${toUtcStamp(ev.end)}`,
    `SUMMARY:${escapeText(ev.title)}`,
    `LOCATION:${escapeText(ev.location)}`,
    `DESCRIPTION:${escapeText(ev.description)}`,
    'BEGIN:VALARM',
    `TRIGGER:${alarmTrigger(ev.reminderMinutesBefore ?? 24 * 60)}`,
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeText(ev.title)}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ]
  return lines.map(foldLine).join('\r\n') + '\r\n'
}

/** Triggers a download of an .ics (iOS opens its native "New event" sheet for it). */
export function downloadIcs(ev: CalendarEvent, filename: string): void {
  const blob = new Blob([buildIcs(ev)], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
}

/** The main wedding event, built from content (+ site URL from env). */
export function mainCalendarEvent(): CalendarEvent {
  const c = wedding.calendar
  const site = (import.meta.env.VITE_SITE_URL as string | undefined) ?? ''
  return {
    title: c.title,
    start: c.start,
    end: c.end,
    location: c.location,
    description: `${c.descriptionPrefix} ${site}`.trim(),
    reminderMinutesBefore: c.reminderMinutesBefore,
    slug: wedding.slug,
  }
}

export const mainIcsFilename = () => `${wedding.slug}-wedding.ics`

const titleCase = (s: string) => s.toLowerCase().replace(/(^|\s)\S/g, (c) => c.toUpperCase())

/** Calendar entry for one celebration (used by the event detail sheet's "Add to calendar"). */
export function eventCalendarEvent(ev: CelebrationEvent): CalendarEvent {
  const site = (import.meta.env.VITE_SITE_URL as string | undefined) ?? ''
  const place = ev.place
    .join(' ')
    .replace(/^at\s+/i, '')
    .replace(/,\s*,/g, ',')
  const times = ev.details.map((d) => (d.label ? `${d.label} ${d.value}` : d.value)).join(' · ')
  return {
    title: `${titleCase(ev.name)} · ${wedding.calendar.title}`,
    start: ev.calendar.start,
    end: ev.calendar.end,
    location: place,
    description:
      `${ev.description.join(' ')} (${times}). ${wedding.calendar.descriptionPrefix} ${site}`.trim(),
    reminderMinutesBefore: wedding.calendar.reminderMinutesBefore,
    slug: `${wedding.slug}-${ev.id}`,
  }
}

export const eventIcsFilename = (ev: CelebrationEvent) => `${wedding.slug}-${ev.id}.ics`
