import { DEFAULT_TIMEZONE } from '@/shared/constants/app.constants'
import type { Language } from '@/shared/types/common.types'

export function formatYangonDate(
  value: Date | string,
  lang: Language = 'en',
  options?: Intl.DateTimeFormatOptions,
): string {
  const date = typeof value === 'string' ? new Date(value) : value
  const locale = lang === 'my' ? 'my-MM' : 'en-US'

  return new Intl.DateTimeFormat(locale, {
    timeZone: DEFAULT_TIMEZONE,
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    ...options,
  }).format(date)
}

export function formatYangonDateTime(value: Date | string, lang: Language = 'en'): string {
  return formatYangonDate(value, lang, {
    hour: '2-digit',
    minute: '2-digit',
  })
}
