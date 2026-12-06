/** Google Maps "search" deep link. On phones the OS hands it off to the Maps app. */
export function mapsUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
}
