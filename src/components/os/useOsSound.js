import { useCallback, useEffect, useRef, useState } from 'react'

export function useOsSound() {
  const [enabled, setEnabled] = useState(false)
  const [volume, setVolume] = useState(0.2)
  const contextRef = useRef(null)

  const toggle = useCallback(async () => {
    const next = !enabled
    setEnabled(next)
    if (next) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext
      if (AudioContextClass && !contextRef.current) contextRef.current = new AudioContextClass()
      try { await contextRef.current?.resume() } catch { setEnabled(false) }
    }
  }, [enabled])

  const play = useCallback((kind = 'tap') => {
    if (!enabled || !contextRef.current) return
    const context = contextRef.current
    if (context.state !== 'running') return
    const now = context.currentTime
    const notes = kind === 'open' ? [440, 660] : kind === 'success' ? [523, 784] : [330]
    notes.forEach((frequency, index) => {
      const oscillator = context.createOscillator()
      const gain = context.createGain()
      oscillator.type = 'sine'
      oscillator.frequency.setValueAtTime(frequency, now + index * 0.055)
      gain.gain.setValueAtTime(0.0001, now + index * 0.055)
      gain.gain.exponentialRampToValueAtTime(Math.max(0.001, volume * 0.12), now + index * 0.055 + 0.012)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.055 + 0.11)
      oscillator.connect(gain)
      gain.connect(context.destination)
      oscillator.start(now + index * 0.055)
      oscillator.stop(now + index * 0.055 + 0.12)
    })
  }, [enabled, volume])

  useEffect(() => () => { contextRef.current?.close().catch(() => {}) }, [])
  return { enabled, volume, setVolume, toggle, play }
}
