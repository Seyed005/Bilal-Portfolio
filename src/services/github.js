import { profile } from '../data/portfolio'

export const GITHUB_CACHE_KEY = 'architect-github-public-v2'
export const GITHUB_CACHE_TTL = 10 * 60 * 1000
const TIMEOUT_MS = 9000
const username = new URL(profile.socials.github).pathname.split('/').filter(Boolean)[0]
const inFlight = new Map()

function getSessionStorage() { try { return globalThis.sessionStorage } catch { return null } }

export function readGitHubCache(storage, now = Date.now(), allowExpired = false) {
  if (storage === undefined) storage = getSessionStorage()
  try {
    const value = JSON.parse(storage?.getItem(GITHUB_CACHE_KEY) || 'null')
    if (value?.username !== username || !Number.isFinite(value.savedAt) || !Array.isArray(value.repos) || (!allowExpired && now - value.savedAt >= GITHUB_CACHE_TTL)) return null
    return value
  } catch { return null }
}

async function fetchJson(url, signal, fetchImpl) {
  const response = await fetchImpl(url, { signal, headers: { Accept: 'application/vnd.github+json' } })
  const remaining = response.headers?.get?.('X-RateLimit-Remaining') ?? null
  const resetAt = response.headers?.get?.('X-RateLimit-Reset') ?? null
  let data
  try { data = await response.json() } catch { throw new Error('GitHub returned an unreadable response.') }
  if (!response.ok) {
    const limited = response.status === 403 || response.status === 429
    const error = new Error(limited ? 'GitHub API rate limit reached. Showing cached public data when available.' : `GitHub returned HTTP ${response.status}.`)
    error.status = response.status
    error.resetAt = resetAt
    throw error
  }
  return { data, remaining }
}

export async function fetchGitHubData({ signal, force = false, fetchImpl = fetch, storage, now = Date.now() } = {}) {
  const cacheStorage = storage === undefined ? getSessionStorage() : storage
  const cached = !force && readGitHubCache(cacheStorage, now)
  if (cached) return { ...cached, remaining: cached.remaining ?? null, stale: false }
  const key = `${username}:public`
  if (!inFlight.has(key)) {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(new DOMException('Timed out', 'TimeoutError')), TIMEOUT_MS)
    const promise = (async () => {
      try {
        const repoResult = await fetchJson(`https://api.github.com/users/${encodeURIComponent(username)}/repos?type=owner&sort=updated&per_page=100`, controller.signal, fetchImpl)
        if (!Array.isArray(repoResult.data)) throw new Error('GitHub returned an unexpected repository response.')
        const repos = repoResult.data.filter((repo) => repo && typeof repo.name === 'string' && repo.owner?.login === username && /^[\w.-]+$/.test(repo.name))
        let events = []
        let remaining = repoResult.remaining
        try {
          const eventResult = await fetchJson(`https://api.github.com/users/${encodeURIComponent(username)}/events/public?per_page=20`, controller.signal, fetchImpl)
          events = Array.isArray(eventResult.data) ? eventResult.data.filter((event) => typeof event?.type === 'string' && typeof event?.created_at === 'string' && typeof event?.repo?.name === 'string' && /^[\w.-]+\/[\w.-]+$/.test(event.repo.name)).slice(0, 8) : []
          remaining = eventResult.remaining ?? remaining
        } catch (error) { if (error.name === 'AbortError' || error.name === 'TimeoutError') throw error }
        const result = { username, repos, events, remaining, savedAt: Date.now() }
        try { cacheStorage?.setItem(GITHUB_CACHE_KEY, JSON.stringify(result)) } catch { /* cache is best effort */ }
        return result
      } catch (error) {
        if (controller.signal.aborted) throw new DOMException('GitHub request timed out.', 'TimeoutError')
        throw error
      } finally { clearTimeout(timer); inFlight.delete(key) }
    })()
    inFlight.set(key, promise)
  }
  try {
    const result = await inFlight.get(key)
    if (signal?.aborted) throw new DOMException('Aborted', 'AbortError')
    return { ...result, stale: false }
  } catch (error) {
    if (signal?.aborted) throw new DOMException('Aborted', 'AbortError')
    const stale = readGitHubCache(cacheStorage, now, true)
    if (stale) return { ...stale, stale: true, error }
    if (error.name === 'AbortError' || error.name === 'TimeoutError') throw new Error('GitHub request timed out. Please retry later.')
    throw error
  }
}

export { username as githubUsername }
