import { describe, expect, it } from 'vitest'
import { getGraphPoint } from './graphLayout'

describe('graph coordinate fallback', () => {
  it('uses configured coordinates when valid', () => { expect(getGraphPoint('x', 0, 1, { x: [2, 3] })).toEqual([2, 3]) })
  it('generates deterministic bounded coordinates for missing or invalid nodes', () => {
    const point = getGraphPoint('new', 2, 8, {})
    expect(point).toEqual(getGraphPoint('new', 2, 8, {}))
    expect(point.every((value) => value >= 12 && value <= 88)).toBe(true)
    expect(getGraphPoint('bad', 1, 3, { bad: [NaN] })).toHaveLength(2)
  })
})
