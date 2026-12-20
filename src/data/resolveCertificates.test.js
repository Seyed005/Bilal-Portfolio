import { describe, expect, it, vi } from 'vitest'
import { resolveCertificateFiles, splitCertificates } from './certificateResolver'

describe('resolveCertificates', () => {
  it('prefers exact filename matches and sorts by stable catalog order', () => {
    const catalog = [
      { match: ['abc'], title: 'Short', issuer: 'Issuer', order: 2 },
      { match: ['abc-full'], title: 'Exact', issuer: 'Issuer', order: 1 },
    ]
    const resolved = resolveCertificateFiles([{ file: 'abc-full.png', src: '/a' }, { file: 'abc.png', src: '/b' }], catalog, vi.fn())
    expect(resolved.map(({ title }) => title)).toEqual(['Exact', 'Short'])
  })

  it('uses readable fallback metadata for unknown files', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    expect(resolveCertificateFiles([{ file: 'new-cert.png', src: '/new' }], [], warn)[0]).toMatchObject({ title: 'New Cert', issuer: 'Certificate', order: 900 })
    expect(warn).toHaveBeenCalled()
  })

  it('splits primary and additional certificates by stable order', () => {
    expect(splitCertificates([{ order: 1 }, { order: 10 }])).toEqual({ featured: [{ order: 1 }], additional: [{ order: 10 }] })
  })
})
