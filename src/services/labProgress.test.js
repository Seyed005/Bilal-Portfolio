import { beforeEach, describe, expect, it } from 'vitest'
import { LAB_PROGRESS_KEY, matchesLabAnswer, normalizeLabAnswer, readLabProgress, writeLabProgress } from './labProgress'

const challenges = [{ id: 'one' }, { id: 'two' }]
beforeEach(() => localStorage.clear())

describe('shared lab progress', () => {
  it('normalizes answer punctuation consistently', () => {
    expect(normalizeLabAnswer('  SQL-Injection! ')).toBe('sql injection')
    expect(matchesLabAnswer('SQL injection.', ['sql injection'])).toBe(true)
  })
  it('filters invalid and duplicate IDs and uses the same storage key', () => {
    expect(writeLabProgress(['one', 'one', 'invalid'], challenges)).toEqual(['one'])
    expect(localStorage.getItem(LAB_PROGRESS_KEY)).toBe('["one"]')
    expect(readLabProgress(challenges)).toEqual(['one'])
  })
  it('migrates existing progress keys', () => {
    localStorage.setItem('bilal-os-lab-progress-v1', '["two","gone"]')
    expect(readLabProgress(challenges)).toEqual(['two'])
  })
})
