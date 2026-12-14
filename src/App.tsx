import { Suspense, lazy, useEffect } from 'react'
import { wedding } from './content/wedding'
import { Hero } from './sections/Hero/Hero'
import { ScrollInvite } from './sections/ScrollInvite/ScrollInvite'
import { Blessings } from './sections/Blessings/Blessings'
import { FamilyInvite } from './sections/FamilyInvite/FamilyInvite'
import { Celebrations } from './sections/Celebrations/Celebrations'
import { Wishes } from './sections/Wishes/Wishes'
import { Rsvp } from './sections/Rsvp/Rsvp'
import { Venue } from './sections/Venue/Venue'

// Dev-only art gallery (/?art). `import.meta.env.DEV` is false in production, so this chunk (and the
// reference images it imports) is dropped from the build.
const OgImage = import.meta.env.DEV
  ? lazy(() => import('./dev/OgImage').then((m) => ({ default: m.OgImage })))
  : null

const ArtGallery = import.meta.env.DEV
  ? lazy(() => import('./dev/ArtGallery').then((m) => ({ default: m.ArtGallery })))
  : null

export default function App() {
  useEffect(() => {
    document.title = wedding.documentTitle
  }, [])

  if (OgImage && new URLSearchParams(window.location.search).has('og')) {
    return (
      <Suspense fallback={null}>
        <OgImage />
      </Suspense>
    )
  }

  if (ArtGallery && new URLSearchParams(window.location.search).has('art')) {
    return (
      <Suspense fallback={null}>
        <ArtGallery />
      </Suspense>
    )
  }

  return (
    // Owner decision (2026-12-14): Pre-wedding shoot and Share your photos are not shown
    // (code kept in src/sections/PreWedding and src/sections/SharePhotos to restore later).
    <main className="column flex flex-col gap-3.5 pb-6 pt-3">
      <Hero />
      <ScrollInvite />
      <Blessings />
      <FamilyInvite />
      <Celebrations />
      <Wishes />
      <Rsvp />
      <Venue />
    </main>
  )
}
