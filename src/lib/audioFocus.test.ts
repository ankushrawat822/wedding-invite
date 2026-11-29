import { describe, expect, it, vi } from 'vitest'
import { isVideoSoundActive, onVideoSound, setVideoSoundActive } from './audioFocus'

describe('audioFocus', () => {
  it('notifies subscribers only on changes and supports unsubscribe', () => {
    const fn = vi.fn()
    const off = onVideoSound(fn)
    setVideoSoundActive(true)
    setVideoSoundActive(true)
    expect(fn).toHaveBeenCalledTimes(1)
    expect(fn).toHaveBeenLastCalledWith(true)
    expect(isVideoSoundActive()).toBe(true)
    setVideoSoundActive(false)
    expect(fn).toHaveBeenCalledTimes(2)
    off()
    setVideoSoundActive(true)
    expect(fn).toHaveBeenCalledTimes(2)
    setVideoSoundActive(false)
  })
})
