import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const config = JSON.parse(readFileSync(resolve(process.cwd(), 'vercel.json'), 'utf8'))
const headers = config.headers[0].headers
const get = (name) => headers.find((header) => header.key.toLowerCase() === name.toLowerCase())?.value

describe('Vercel security header policy contract', () => {
  it('defines baseline transport, framing, referrer, and content policies', () => {
    expect(get('Strict-Transport-Security')).toMatch(/max-age=31536000/)
    expect(get('X-Frame-Options')).toBe('DENY')
    expect(get('Referrer-Policy')).toBe('strict-origin-when-cross-origin')
    expect(get('X-Content-Type-Options')).toBe('nosniff')
    expect(get('Content-Security-Policy')).toContain("frame-ancestors 'none'")
    expect(get('Content-Security-Policy')).toContain('https://api.github.com')
  })

  it('uses the exact built theme-script hash and does not allow unsafe inline scripts', () => {
    const html = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8')
    const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1]
    expect(script).toBeTruthy()
    const hash = createHash('sha256').update(script).digest('base64')
    const policy = get('Content-Security-Policy')
    expect(policy).toContain(`'sha256-${hash}'`)
    expect(policy).not.toMatch(/script-src[^;]*'unsafe-inline'/)
  })
})
