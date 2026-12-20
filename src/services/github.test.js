import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fetchGitHubData, GITHUB_CACHE_KEY, GITHUB_CACHE_TTL, githubUsername, readGitHubCache } from './github'

const storage = { value: null, getItem() { return this.value }, setItem(key, value) { if (key === GITHUB_CACHE_KEY) this.value = value } }
const response = (data, status = 200, headers = {}) => ({ ok: status >= 200 && status < 300, status, headers: new Headers(headers), json: async () => data })

beforeEach(() => { storage.value = null; vi.restoreAllMocks() })

describe('GitHub public data service', () => {
  it('derives username from portfolio profile and validates cache TTL', () => {
    expect(githubUsername).toBe('Seyed005')
    storage.value = JSON.stringify({ username: githubUsername, repos: [], events: [], savedAt: 1000 })
    expect(readGitHubCache(storage, 1000 + GITHUB_CACHE_TTL - 1)).not.toBeNull()
    expect(readGitHubCache(storage, 1000 + GITHUB_CACHE_TTL)).toBeNull()
  })

  it('deduplicates concurrent requests and caches validated repository/event data', async () => {
    const fetchImpl = vi.fn(async (url) => url.includes('/repos?')
      ? response([{ id: 1, name: 'good-repo', owner: { login: githubUsername } }, { id: 2, name: 'bad/name', owner: { login: githubUsername } }], 200, { 'X-RateLimit-Remaining': '41' })
      : response([{ id: 'e1', type: 'PushEvent', created_at: '2025-01-01', repo: { name: `${githubUsername}/good-repo` } }]))
    const [first, second] = await Promise.all([fetchGitHubData({ fetchImpl, storage, force: true }), fetchGitHubData({ fetchImpl, storage, force: true })])
    expect(fetchImpl).toHaveBeenCalledTimes(2)
    expect(first.repos.map(({ name }) => name)).toEqual(['good-repo'])
    expect(second.events).toHaveLength(1)
    expect(JSON.parse(storage.value).username).toBe(githubUsername)
  })

  it('fails gracefully on non-JSON API errors and uses expired cache as stale fallback', async () => {
    storage.value = JSON.stringify({ username: githubUsername, repos: [{ id: 8, name: 'cached' }], events: [], savedAt: 1 })
    const result = await fetchGitHubData({ fetchImpl: async () => ({ ok: false, status: 403, headers: new Headers(), json: async () => { throw Error('invalid json') } }), storage, force: true, now: Date.now() })
    expect(result.stale).toBe(true)
    expect(result.repos[0].name).toBe('cached')
    expect(result.error.message).toMatch(/unreadable/)
  })
})
