import { z } from 'zod'
import { isNonNegativeMmkString } from './currency'

/** Normalize Myanmar phone inputs (+959... or 09...) by stripping spaces and hyphens. */
export function normalizeMyanmarPhone(raw: string): string {
  const cleaned = raw.replace(/[\s-]/g, '')
  if (cleaned.startsWith('+959')) {
    return `09${cleaned.slice(4)}`
  }
  if (cleaned.startsWith('959')) {
    return `09${cleaned.slice(3)}`
  }
  return cleaned
}

export const myanmarPhoneSchema = z
  .string()
  .trim()
  .transform(normalizeMyanmarPhone)
  .refine((val) => /^09\d{7,9}$/.test(val), {
    message: 'Enter a valid Myanmar phone number (e.g. 09xxxxxxxxx or +959xxxxxxxxx)',
  })

export const nonNegativeMmkSchema = z.string().trim().refine(isNonNegativeMmkString, {
  message: 'Enter a whole-number MMK amount',
})
