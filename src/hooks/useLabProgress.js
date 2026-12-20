import { useCallback, useEffect, useState } from 'react'
import { readLabProgress, writeLabProgress } from '../services/labProgress'

export default function useLabProgress(challenges) {
  const [completed, setCompleted] = useState(() => readLabProgress(challenges))
  useEffect(() => {
    const sync = (event) => setCompleted(event.detail ?? readLabProgress(challenges))
    const storage = (event) => { if (!event.key || event.key.includes('lab-progress')) setCompleted(readLabProgress(challenges)) }
    window.addEventListener('portfolio:lab-progress', sync)
    window.addEventListener('storage', storage)
    return () => { window.removeEventListener('portfolio:lab-progress', sync); window.removeEventListener('storage', storage) }
  }, [challenges])
  const persist = useCallback((next) => setCompleted(writeLabProgress(next, challenges)), [challenges])
  return [completed, persist]
}
