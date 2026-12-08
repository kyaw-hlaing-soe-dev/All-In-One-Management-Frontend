import { describe, expect, it } from 'vitest'
import { formatMmk, isNonNegativeMmkString, parseMmkInteger } from './currency'

describe('currency utilities', () => {
  it('parses integer MMK strings and numbers without floating-point rounding', () => {
    expect(parseMmkInteger('42000')).toBe(42000)
    expect(parseMmkInteger(0)).toBe(0)
    expect(() => parseMmkInteger('42.50')).toThrow(RangeError)
    expect(() => parseMmkInteger('abc')).toThrow(RangeError)
  })

  it('formats MMK amounts with thousand separators', () => {
    expect(formatMmk('18000')).toBe('18,000 MMK')
    expect(formatMmk(30000, { withCurrency: false })).toBe('30,000')
  })

  it('validates nonnegative whole-MMK strings', () => {
    expect(isNonNegativeMmkString('0')).toBe(true)
    expect(isNonNegativeMmkString('15000')).toBe(true)
    expect(isNonNegativeMmkString('-500')).toBe(false)
    expect(isNonNegativeMmkString('12.5')).toBe(false)
  })
})
