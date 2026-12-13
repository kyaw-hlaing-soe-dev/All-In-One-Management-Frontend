import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router'
import type {
  DateFilterPreset,
  OrderFilters,
  OrderSource,
  OrderStatus,
  PaymentStatus,
} from '../types/order.types'

const VALID_DATE_PRESETS: ReadonlySet<string> = new Set([
  'today',
  'week',
  'month',
  'year',
  'all',
  'custom',
])
const VALID_SOURCES: ReadonlySet<string> = new Set(['all', 'Telegram Bot', 'Manual'])
const VALID_ORDER_STATUSES: ReadonlySet<string> = new Set([
  'all',
  'Pending',
  'Confirmed',
  'Processing',
  'Delivered',
  'Cancelled',
])
const VALID_PAYMENT_STATUSES: ReadonlySet<string> = new Set(['all', 'COD', 'Prepaid', 'Refunded'])

export const DEFAULT_ORDER_FILTERS: OrderFilters = {
  datePreset: 'today',
  startDate: '',
  endDate: '',
  search: '',
  source: 'all',
  orderStatus: 'all',
  paymentStatus: 'all',
}

export function useOrderFilters() {
  const [searchParams, setSearchParams] = useSearchParams()

  const filters = useMemo<OrderFilters>(() => {
    const rawPreset = searchParams.get('date') ?? 'today'
    const rawSource = searchParams.get('source') ?? 'all'
    const rawStatus = searchParams.get('status') ?? 'all'
    const rawPayment = searchParams.get('payment') ?? 'all'

    return {
      datePreset: (VALID_DATE_PRESETS.has(rawPreset)
        ? rawPreset
        : 'today') as DateFilterPreset,
      startDate: searchParams.get('from') ?? '',
      endDate: searchParams.get('to') ?? '',
      search: searchParams.get('q') ?? '',
      source: (VALID_SOURCES.has(rawSource) ? rawSource : 'all') as OrderSource | 'all',
      orderStatus: (VALID_ORDER_STATUSES.has(rawStatus)
        ? rawStatus
        : 'all') as OrderStatus | 'all',
      paymentStatus: (VALID_PAYMENT_STATUSES.has(rawPayment)
        ? rawPayment
        : 'all') as PaymentStatus | 'all',
    }
  }, [searchParams])

  const updateFilters = useCallback(
    (patch: Partial<OrderFilters>) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev)
          const merged: OrderFilters = { ...filters, ...patch }

          if (merged.datePreset === 'today') next.delete('date')
          else next.set('date', merged.datePreset)

          if (merged.datePreset === 'custom' && merged.startDate) next.set('from', merged.startDate)
          else next.delete('from')

          if (merged.datePreset === 'custom' && merged.endDate) next.set('to', merged.endDate)
          else next.delete('to')

          if (merged.search.trim()) next.set('q', merged.search)
          else next.delete('q')

          if (merged.source === 'all') next.delete('source')
          else next.set('source', merged.source)

          if (merged.orderStatus === 'all') next.delete('status')
          else next.set('status', merged.orderStatus)

          if (merged.paymentStatus === 'all') next.delete('payment')
          else next.set('payment', merged.paymentStatus)

          return next
        },
        { replace: true },
      )
    },
    [filters, setSearchParams],
  )

  const clearFilters = useCallback(() => {
    setSearchParams(new URLSearchParams(), { replace: true })
  }, [setSearchParams])

  const hasActiveFilters =
    filters.datePreset !== 'today' ||
    Boolean(filters.search.trim()) ||
    filters.source !== 'all' ||
    filters.orderStatus !== 'all' ||
    filters.paymentStatus !== 'all'

  return {
    filters,
    updateFilters,
    clearFilters,
    hasActiveFilters,
  }
}
