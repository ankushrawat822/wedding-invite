/**
 * Single source of truth for ALL copy and data (mirrors docs/06-content.md).
 * Components must never hard-code names, dates or places.
 */

export interface EventDetail {
  label?: string
  value: string
}

export interface CelebrationEvent {
  id: 'mehndi' | 'sangeet' | 'haldi' | 'shubhVivah' | 'reception'
  name: string
  ordinal: string
  micro: string
  description: string[]
  details: EventDetail[]
  place: string[]
  /** Short line under the carousel, e.g. "13 Feb, 11:00 am" */
  dateLabel: string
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

const groomFirst = 'Rengarajan'
const brideFirst = 'Amisha'
/** Owner's display order: bride's name first (scroll, titles, calendar). */
const couplePair = `${brideFirst} & ${groomFirst}`
const couplePairUpper = couplePair.toUpperCase()

const events: CelebrationEvent[] = [
  {
    id: 'mehndi',
    // `\n` = line break on the card (elsewhere it reads as a space)
    name: 'MATA PUJAN\n& MEHENDI',
    ordinal: '19TH',
    micro: 'FEB 2027, FRIDAY',
    description: ["Begin with Mata's blessings, then", 'let the mehendi and the music flow'],
    // time not given yet by the owner: kept from the template
    details: [{ value: '11:00 am onwards' }],
    place: ['at Ujjain Nivas'],
    dateLabel: '19 Feb, 11:00 am',
    calendar: { start: '2027-02-19T11:00:00+05:30', end: '2027-02-19T14:00:00+05:30' },
  },
  // owner order: Mata Pujan & Mehendi (19th) → Haldi (20th) → …
  {
    id: 'haldi',
    name: 'HALDI',
    ordinal: '20TH',
    micro: 'FEB 2027, SATURDAY',
    description: [
      'Join us for a bright and joyful haldi',
      'morning filled with turmeric,',
      'tradition and smiles',
    ],
    // time not given yet by the owner: kept from the template
    details: [{ value: '11:00 am onwards' }],
    place: ['at Haldi Lawn,', 'Malgudi Days Resort, Ujjain'],
    dateLabel: '20 Feb, 11:00 am',
    calendar: { start: '2027-02-20T11:00:00+05:30', end: '2027-02-20T13:30:00+05:30' },
  },
  {
    id: 'sangeet',
    name: 'SANGEET',
    ordinal: '20TH',
    micro: 'FEB 2027, SATURDAY',
    description: ['A night of song, dance, laughter', 'and unforgettable memories'],
    details: [{ value: '7:00 pm onwards' }],
    place: ['at Main Lawn,', 'Malgudi Days Resort, Ujjain'],
    dateLabel: '20 Feb, 7:00 pm',
    calendar: { start: '2027-02-20T19:00:00+05:30', end: '2027-02-20T23:30:00+05:30' },
  },
  {
    id: 'shubhVivah',
    name: 'SHUBH VIVAH',
    ordinal: '21ST',
    micro: 'FEB 2027, SUNDAY',
    description: [
      'Join us on this auspicious morning',
      'as two families become one and',
      'two hearts begin their forever,',
      'blessed by your presence',
    ],
    details: [{ value: '9:00 am onwards' }],
    place: ['at the Amphitheatre,', 'Malgudi Days Resort, Ujjain'],
    dateLabel: '21 Feb, 9:00 am',
    // end time not given: matches the main wedding calendar entry (noon)
    calendar: { start: '2027-02-21T09:00:00+05:30', end: '2027-02-21T12:00:00+05:30' },
  },
  {
    // owner's reception mock-up (art-src/gemini/reception_art_card.png): text taken from it
    id: 'reception',
    name: 'RECEPTION DINNER\n& PARTY BALL',
    ordinal: '21ST',
    micro: 'FEB 2027, SUNDAY',
    description: [
      'Join us for an evening of celebration,',
      'dance, and dining as we celebrate',
      'the newlyweds at their',
      'Wedding Reception',
    ],
    details: [{ value: '7:30 pm onwards' }],
    place: ['at the Grand Ballroom,', 'Malgudi Days Resort, Ujjain'],
    dateLabel: '21 Feb, 7:30 pm',
    // end time not given yet: assumed 11:30 pm
    calendar: { start: '2027-02-21T19:30:00+05:30', end: '2027-02-21T23:30:00+05:30' },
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
  documentTitle: `${couplePair} · Wedding Invitation`,

  couple: {
    groom: {
      first: groomFirst,
      full: 'Rengarajan Bhaskar',
      parentsLine: ['S/o Shri R. Bhaskar', 'and Shmt. B. Kalai Selvi'],
    },
    bride: { first: brideFirst, full: 'Amisha Shrivastava' },
    monogram: ['A', 'R'] as [string, string],
    shortTitle: couplePair,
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
    dateLong: '21st Feb 2027, Sunday',
    dateHint: 'Tap the date to add it to your calendar',
    venueShort: 'Malgudi Days Resort, Ujjain',
    closedHint: 'Tap the scroll to open',
    openedAnnouncement: 'Invitation opened',
    calendarOptions: { google: 'Google Calendar', ics: 'Apple or Outlook calendar' },
  },

  /** Main wedding calendar event (times in Asia/Kolkata, +05:30). */
  calendar: {
    title: `${couplePair}'s Wedding`,
    start: '2027-02-21T08:00:00+05:30',
    end: '2027-02-21T12:00:00+05:30',
    location: 'Malgudi Days Resort, Ujjain, Madhya Pradesh',
    descriptionPrefix: 'With love, the Shrivastava & Bhaskar families.',
    reminderMinutesBefore: 24 * 60,
  },

  blessings: {
    lead: 'With the blessings of',
    line1: 'LT. SHRI KAMLESH CHANDRA SHRIVASTAVA',
    connector: 'AND',
    line2: 'SHMT. USHA DEVI SHRIVASTAVA',
  },

  family: {
    lead: [
      'Shri Jitendra Kumar Shrivastava requests your gracious presence',
      'at the wedding of his daughter',
    ],
    nameA: 'AMISHA SHRIVASTAVA',
    connector: 'WITH',
    nameB: 'RENGARAJAN BHASKAR',
    trailing: ['S/o Shri R. Bhaskar', 'and Shmt. B. Kalai Selvi'],
  },

  celebrations: {
    eyebrow: '19, 20 & 21 FEB 2027',
    title: 'THE CELEBRATIONS',
    lead: 'Swipe to see all five, tap one to open it',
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
    eyebrow: `FOR ${couplePairUpper}`,
    title: 'SEND YOUR WISHES',
    namePlaceholder: 'Your name',
    messagePlaceholder: 'Write a message for the couple',
    button: 'Send wishes',
    busy: 'Sending…',
    success: `Your wishes were sent to ${couplePair}`,
    seeAll: 'See all wishes',
    seed: seedWishes,
  },

  sharePhotos: {
    eyebrow: `FOR ${couplePairUpper}`,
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
