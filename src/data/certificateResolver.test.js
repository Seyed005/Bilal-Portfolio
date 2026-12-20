import { describe, expect, it, vi } from 'vitest'
import { resolveCertificateFiles, splitCertificates } from './certificateResolver'

describe('resolveCertificateFiles', () => {
  it('prefers exact filename matches and sorts by stable catalog order', () => {
    const catalog = [
      { match: ['abc'], title: 'Short', issuer: 'Issuer', order: 2 },
      { match: ['abc-full'], title: 'Exact', issuer: 'Issuer', order: 1 },
    ]
    const resolved = resolveCertificateFiles([{ file: 'abc-full.png', src: '/a' }, { file: 'abc.png', src: '/b' }], catalog, vi.fn())
    expect(resolved.map(({ title }) => title)).toEqual(['Exact', 'Short'])
  })

  it('reports ambiguous, missing, duplicate, and invalid metadata rather than crashing', () => {
    const warn = vi.fn()
    const result = resolveCertificateFiles([
      { file: 'overlap-one-copy.png', src: '/one' },
      { file: 'unknown.png', src: '/unknown' },
      { file: 'unknown.png', src: '/duplicate' },
    ], [
      { match: ['overlap'], title: 'First', issuer: 'Issuer', order: 1 },
      { match: ['overlap-one'], title: 'Second', issuer: 'Issuer', order: 2 },
      { match: null, title: 'Invalid', issuer: 'Issuer' },
    ], warn)
    expect(result.find(({ id }) => id === 'overlap-one-copy.png').title).toBe('First')
    expect(warn.mock.calls.flat().join('\n')).toMatch(/Ambiguous/)
    expect(warn.mock.calls.flat().join('\n')).toMatch(/No catalog metadata/)
    expect(warn.mock.calls.flat().join('\n')).toMatch(/Duplicate discovered/)
    expect(warn.mock.calls.flat().join('\n')).toMatch(/Invalid catalog metadata/)
  })

  it('uses readable fallback metadata for unknown files', () => {
    const warn = vi.fn()
    expect(resolveCertificateFiles([{ file: 'new-cert.png', src: '/new' }], [], warn)[0]).toMatchObject({ title: 'New Cert', issuer: 'Certificate', order: 900 })
    expect(warn).toHaveBeenCalled()
  })

  it('splits primary and additional certificates by stable order', () => {
    expect(splitCertificates([{ order: 1 }, { order: 10 }])).toEqual({ featured: [{ order: 1 }], additional: [{ order: 10 }] })
  })
})
