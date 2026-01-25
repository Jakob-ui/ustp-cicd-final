import { describe, it, expect } from 'vitest'
import { cn } from '../lib/utils'

describe('cn util', () => {
  it('merges class names', () => {
    expect(cn('a', 'b')).toBe('a b')
  })

  it('ignores falsy values', () => {
    expect(cn('a', false, undefined, 'b')).toBe('a b')
  })
})
