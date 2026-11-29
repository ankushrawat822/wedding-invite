/**
 * Tiny pub/sub so the hero video and the background music (MusicToggle, M7) never talk over each other.
 * The video calls `setVideoSoundActive(true)` while it is playing WITH sound; the music player subscribes
 * with `onVideoSound` and pauses while active, resuming when it becomes false again.
 */
type Listener = (active: boolean) => void

let active = false
const listeners = new Set<Listener>()

export function setVideoSoundActive(next: boolean): void {
  if (next === active) return
  active = next
  listeners.forEach((l) => l(active))
}

export function isVideoSoundActive(): boolean {
  return active
}

/** Subscribe; returns an unsubscribe function. */
export function onVideoSound(listener: Listener): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}
