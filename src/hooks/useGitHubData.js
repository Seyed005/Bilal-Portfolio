import { useCallback, useEffect, useState } from 'react'
import { fetchGitHubData, readGitHubCache } from '../services/github'

export default function useGitHubData(enabled = true) {
  const [data, setData] = useState(() => readGitHubCache() ?? { repos: [], events: [], savedAt: null, remaining: null })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = useCallback(async (force = false, signal) => {
    setLoading(true)
    setError('')
    try {
      const result = await fetchGitHubData({ force, signal })
      setData(result)
      if (result.error) setError(result.error.message)
    } catch (caught) {
      if (caught.name !== 'AbortError') setError(caught.message || 'Could not load GitHub data.')
    } finally { if (!signal?.aborted) setLoading(false) }
  }, [])

  useEffect(() => {
    if (!enabled) return undefined
    const controller = new AbortController()
    load(false, controller.signal)
    return () => controller.abort()
  }, [enabled, load])
  return { ...data, loading, error, reload: () => load(true) }
}
