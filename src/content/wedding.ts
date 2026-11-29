/**
 * Single source of truth for ALL copy and data (mirrors docs/06-content.md).
 * Components must never hard-code names, dates or places.
 */

export interface EventDetail {
  label?: string
  value: string
}

export interface EventTheme {
  label: string
  swatches: [string, string, string]
}

export interface CelebrationEvent {
  id: 'mehndi' | 'sangeet' | 'haldi' | 'shubhVivah'
  name: string
  ordinal: string
  micro: string
  description: string[]
  details: EventDetail[]
  place: string[]
  /** Short line under the carousel, e.g. "13 Feb, 11:00 am" */
  dateLabel: string
  theme: EventTheme
  calendar: { start: string; end: string }
}

export interface PreWeddingSlide {
  type: 'single' | 'stack'
  images: string[]
  caption?: { topLeft: string; bottomRight: string }
}

export interface Contact {
  name: string
  display: string
  tel: string
}

export interface SeedWish {
  id: string
  name: string
  message: string
}

const groomFirst = 'Kabir'
const brideFirst = 'Meher'

const events: CelebrationEvent[] = [
  {
    id: 'mehndi',
    name: 'MEHNDI',
    ordinal: '13TH',
    micro: 'FEB 2027, SATURDAY',
    description: ['Join us for a colorful morning of', 'mehendi, laughter and music'],
    details: [{ value: '11:00 am onwards' }],
    place: ['at Poolside,', 'Umaid Bhawan Palace, Jodhpur'],
    dateLabel: '13 Feb, 11:00 am',
    theme: { label: 'Shades of green', swatches: ['#3F7D3A', '#7FB24A', '#C8D96A'] },
    calendar: { start: '2027-02-13T11:00:00+05:30', end: '2027-02-13T14:00:00+05:30' },
  },
  {
    id: 'sangeet',
    name: 'SANGEET',
    ordinal: '13TH',
    micro: 'FEB 2027, SATURDAY',
    description: ['A night of song, dance, laughter', 'and unforgettable memories'],
    details: [
      { label: 'Ring Exchange', value: '7:00 pm onwards' },
      { label: 'Dinner', value: '8:30 pm onwards' },
    ],
    place: ['at Main Lawn,', 'Umaid Bhawan Palace, Jodhpur'],
    dateLabel: '13 Feb, 7:00 pm',
    theme: { label: 'Jewel tones & sparkle', swatches: ['#2B2F8F', '#6A2C8E', '#C9A227'] },
    calendar: { start: '2027-02-13T19:00:00+05:30', end: '2027-02-13T23:30:00+05:30' },
  },
  {
    id: 'haldi',
    name: 'HALDI',
    ordinal: '14TH',
    micro: 'FEB 2027, SUNDAY',
    description: [
      'Join us for a bright and joyful haldi',
      'morning filled with turmeric,',
      'tradition and smiles',
    ],
    details: [{ value: '11:00 am onwards' }],
    place: ['at Poolside,', 'Umaid Bhawan Palace, Jodhpur'],
    dateLabel: '14 Feb, 11:00 am',
    theme: { label: 'Yellow & white', swatches: ['#E8C21E', '#F3DF6B', '#FFFFFF'] },
    calendar: { start: '2027-02-14T11:00:00+05:30', end: '2027-02-14T13:30:00+05:30' },
  },
  {
    id: 'shubhVivah',
    name: 'SHUBH VIVAH',
    ordinal: '14TH',
    micro: 'FEB 2027, SUNDAY',
    description: [
      'Join us for a lively wedding evening',
      'as the baraat arrives and the varmala',
      'marks the beginning of a',
      'beautiful journey together',
    ],
    details: [
      { label: 'Baraat', value: '7:00 pm onwards' },
      { label: 'Dinner', value: '8:00 pm onwards' },
    ],
    place: ['at Main Lawn,', 'Umaid Bhawan Palace, Jodhpur'],
    dateLabel: '14 Feb, 7:00 pm',
    theme: { label: 'Royal pastels', swatches: ['#F2C4CE', '#BFE3D6', '#EAD9B8'] },
    calendar: { start: '2027-02-14T19:00:00+05:30', end: '2027-02-14T23:30:00+05:30' },
  },
]

const slides: PreWeddingSlide[] = [
  { type: 'single', images: ['/photos/prewedding/01.jpg'] },
  {
    type: 'stack',
    images: [
      '/photos/prewedding/02a.jpg',
      '/photos/prewedding/02b.jpg',
      '/photos/prewedding/02c.jpg',
    ],
  },
  {
    type: 'single',
    images: ['/photos/prewedding/03.jpg'],
    caption: { topLeft: 'the end…', bottomRight: '…for now' },
  },
  { type: 'single', images: ['/photos/prewedding/04.jpg'] },
  { type: 'single', images: ['/photos/prewedding/05.jpg'] },
  { type: 'single', images: ['/photos/prewedding/06.jpg'] },
]

const seedWishes: SeedWish[] = [
  {
    id: 'seed-1',
    name: 'ANANYA',
    message: 'Wishing you both a lifetime of laughter, adventure and love. See you at the mandap!',
  },
  {
    id: 'seed-2',
    name: 'RAHUL & KAVYA',
    message: 'So happy for you two. Save us a spot on the dance floor at the Sangeet!',
  },
]

const contacts: Contact[] = [
  { name: 'Shri Rohan Oberoi', display: '+91 98XXX XXX01', tel: '+919800000001' },
  { name: 'Shri Aditya Oberoi', display: '+91 98XXX XXX02', tel: '+919800000002' },
  { name: 'Smt. Nandini Oberoi', display: '+91 98XXX XXX03', tel: '+919800000003' },
]

export const wedding = {
  slug: 'kabir-meher',
  documentTitle: `${groomFirst} & ${brideFirst} · Wedding Invitation`,

  couple: {
    groom: {
      first: groomFirst,
      full: 'Kabir Malhotra',
      parentsLine: ['S/o Shri Rajiv Malhotra', 'and Smt. Anjali Malhotra'],
    },
    bride: { first: brideFirst, full: 'Meher Oberoi' },
    monogram: ['K', 'M'] as [string, string],
    shortTitle: `${groomFirst} & ${brideFirst}`,
  },

  hero: {
    mantra: 'ॐ श्री गणेशाय नमः',
    shloka: ['वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।', 'निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥'],
    ganeshaAlt: 'Lord Ganesha seated on a lotus',
    /**
     * Video slot below Ganesha. Empty `src` shows an intentional placeholder poster.
     * `src` may be a local file in public/video/ (e.g. '/video/story.mp4') or an external URL.
     */
    video: {
      src: '',
      poster: '',
      /** CSS aspect-ratio of the video (16:9 default) */
      aspectRatio: '16 / 9',
      caption: 'A little glimpse of our story',
      playLabel: 'Play video',
      pauseLabel: 'Pause video',
      muteLabel: 'Mute video',
      unmuteLabel: 'Unmute video',
      /** frame silhouette: 'rounded' (default) or 'arch' (soft Mughal arch top) */
      frame: 'rounded' as 'rounded' | 'arch',
    },
  },

  scroll: {
    eyebrow: 'WEDDING INVITATION',
    connector: 'AND',
    dateLong: '14th Feb 2027, Sunday',
    dateHint: 'Tap the date to add it to your calendar',
    venueShort: 'Umaid Bhawan Palace, Jodhpur',
    closedHint: 'Tap the scroll to open',
    openedAnnouncement: 'Invitation opened',
    calendarOptions: { google: 'Google Calendar', ics: 'Apple or Outlook calendar' },
  },

  /** Main wedding calendar event (times in Asia/Kolkata, +05:30). */
  calendar: {
    title: `${groomFirst} & ${brideFirst}'s Wedding`,
    start: '2027-02-14T19:00:00+05:30',
    end: '2027-02-14T23:30:00+05:30',
    location: 'Umaid Bhawan Palace, Circuit House Road, Jodhpur, Rajasthan',
    descriptionPrefix: 'With love, the Oberoi & Malhotra families.',
    reminderMinutesBefore: 24 * 60,
  },

  blessings: {
    lead: 'With the blessings of',
    line1: 'LT. SHRI HARISH OBEROI',
    connector: 'AND',
    line2: 'SMT. SAVITRI OBEROI',
  },

  family: {
    lead: ['Smt. Nandini Oberoi requests your gracious presence', 'at the wedding of her daughter'],
    nameA: 'MEHER OBEROI',
    connector: 'WITH',
    nameB: 'KABIR MALHOTRA',
    trailing: ['S/o Shri Rajiv Malhotra', 'and Smt. Anjali Malhotra'],
  },

  celebrations: {
    eyebrow: '13 & 14 FEB 2027',
    title: 'THE CELEBRATIONS',
    lead: 'Swipe to see all four, tap one to open it',
    colourThemeLabel: 'COLOUR THEME',
    addToCalendar: 'Add to calendar',
    events,
  },

  preWedding: {
    eyebrow: 'BEFORE THE BIG DAY',
    title: 'PRE-WEDDING SHOOT',
    lead: 'Swipe through their favourite frames',
    lightboxLabel: (n: number, total: number) => `PRE-WEDDING · ${n} / ${total}`,
    slides,
  },

  wishes: {
    eyebrow: `FOR ${groomFirst.toUpperCase()} & ${brideFirst.toUpperCase()}`,
    title: 'SEND YOUR WISHES',
    namePlaceholder: 'Your name',
    messagePlaceholder: 'Write a message for the couple',
    button: 'Send wishes',
    busy: 'Sending…',
    success: `Your wishes were sent to ${groomFirst} & ${brideFirst}`,
    seeAll: 'See all wishes',
    seed: seedWishes,
  },

  sharePhotos: {
    eyebrow: `FOR ${groomFirst.toUpperCase()} & ${brideFirst.toUpperCase()}`,
    title: 'SHARE YOUR PHOTOS',
    lead: ['Clicked a lovely moment of the couple?', 'Add it to their wedding album'],
    dropzone: 'Tap to add photos of the couple',
    dropzoneMicro: 'or drop them here',
    count: (n: number) => `${n} ${n === 1 ? 'photo' : 'photos'} added to the wedding album`,
  },

  rsvp: {
    leadPairs: [
      ['Your gracious presence will make', 'our celebration truly special'],
      ['We look forward to celebrating', 'this joyous occasion with you'],
    ],
    title: 'RSVP',
    contacts,
  },

  venue: {
    eyebrow: 'THE VENUE',
    name: ['UMAID BHAWAN', 'PALACE'],
    address: ['Circuit House Road,', 'Jodhpur, Rajasthan'],
    note: ['All celebrations are held', 'at the palace grounds'],
    button: 'Open in Google Maps',
    mapsQuery: 'Umaid Bhawan Palace, Jodhpur',
  },

  music: { play: 'Play music', mute: 'Mute music', src: '/audio/theme.mp3' },
}

export type Wedding = typeof wedding
