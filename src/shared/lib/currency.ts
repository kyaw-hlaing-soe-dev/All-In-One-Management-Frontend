import type { MoneyString } from '@/shared/types/common.types'

const MMK_FORMATTER = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 0,
})

const INTEGER_STRING_PATTERN = /^-?\d+$/

/** Parse a canonical whole-MMK integer or integer string into a safe integer. */
export function parseMmkInteger(value: MoneyString | number): number {
  if (typeof value === 'number') {
    if (!Number.isSafeInteger(value)) {
      throw new RangeError(`Expected safe integer MMK amount, received ${value}`)
    }
    return value
  }

  const trimmed = value.trim()
  if (!INTEGER_STRING_PATTERN.test(trimmed)) {
    throw new RangeError(`Invalid MMK integer string: "${value}"`)
  }

  const parsed = Number(trimmed)
  if (!Number.isSafeInteger(parsed)) {
    throw new RangeError(`MMK amount exceeds safe integer range: "${value}"`)
  }
  return parsed
}

/** Format a whole-MMK value with thousand separators and optional currency suffix. */
export function formatMmk(
  value: MoneyString | number,
  options: { withCurrency?: boolean } = {},
): string {
  const { withCurrency = true } = options
  const amount = parseMmkInteger(value)
  const formatted = MMK_FORMATTER.format(amount)
  return withCurrency ? `${formatted} MMK` : formatted
}

export function isNonNegativeMmkString(value: string): boolean {
  if (!/^\d+$/.test(value.trim())) return false
  return Number.isSafeInteger(Number(value.trim()))
}
