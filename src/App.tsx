import { useEffect } from 'react'
import { wedding } from './content/wedding'
import { Hero } from './sections/Hero/Hero'
import { ScrollInvite } from './sections/ScrollInvite/ScrollInvite'
import { Blessings } from './sections/Blessings/Blessings'
import { FamilyInvite } from './sections/FamilyInvite/FamilyInvite'
import { Celebrations } from './sections/Celebrations/Celebrations'
import { PreWedding } from './sections/PreWedding/PreWedding'
import { Wishes } from './sections/Wishes/Wishes'
import { SharePhotos } from './sections/SharePhotos/SharePhotos'
import { Rsvp } from './sections/Rsvp/Rsvp'
import { Venue } from './sections/Venue/Venue'
import { FontCompare } from './dev/FontCompare'

export default function App() {
  useEffect(() => {
    document.title = wedding.documentTitle
  }, [])

  if (import.meta.env.DEV && new URLSearchParams(window.location.search).has('fonts')) {
    return <FontCompare />
  }

  return (
    <main className="column flex flex-col gap-3.5 pb-6 pt-3">
      <Hero />
      <ScrollInvite />
      <Blessings />
      <FamilyInvite />
      <Celebrations />
      <PreWedding />
      <Wishes />
      <SharePhotos />
      <Rsvp />
      <Venue />
    </main>
  )
}
