import { describe, expect, it } from 'vitest'
import { buildErrorReport, resolveTelemetryEndpoint } from './telemetry'

describe('telemetry privacy and configuration', () => {
  it('keeps error reports free of messages, stacks, and arbitrary kinds', () => {
    const report = buildErrorReport('unexpected-kind', Object.assign(new Error('private input'), { stack: 'sensitive stack' }))
    expect(report).toEqual({ type: 'error', kind: 'runtime_error', errorName: 'Error' })
    expect(JSON.stringify(report)).not.toContain('private input')
    expect(JSON.stringify(report)).not.toContain('sensitive stack')
  })

  it('allows only same-origin HTTP(S) telemetry endpoints', () => {
    expect(resolveTelemetryEndpoint('/monitor', 'https://portfolio.test')).toBe('https://portfolio.test/monitor')
    expect(resolveTelemetryEndpoint('https://other.test/monitor', 'https://portfolio.test')).toBeNull()
    expect(resolveTelemetryEndpoint('javascript:alert(1)', 'https://portfolio.test')).toBeNull()
    expect(resolveTelemetryEndpoint(undefined, 'https://portfolio.test')).toBeNull()
  })
})
