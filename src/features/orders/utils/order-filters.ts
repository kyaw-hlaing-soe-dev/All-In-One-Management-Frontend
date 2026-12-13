import { DEFAULT_TIMEZONE } from '@/shared/constants/app.constants'
import { formatYangonDate } from '@/shared/lib/date'
import type {
  DateFilterPreset,
  Order,
  OrderFilters,
  OrderOverviewMetrics,
} from '../types/order.types'

export function getYangonDateKey(value: Date | string): string {
  const date = typeof value === 'string' ? new Date(value) : value
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: DEFAULT_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date)

  const year = parts.find((p) => p.type === 'year')?.value ?? '1970'
  const month = parts.find((p) => p.type === 'month')?.value ?? '01'
  const day = parts.find((p) => p.type === 'day')?.value ?? '01'
  return `${year}-${month}-${day}`
}

function addDaysToDateKey(dateKey: string, deltaDays: number): string {
  const [y, m, d] = dateKey.split('-').map(Number)
  const utc = new Date(Date.UTC(y, m - 1, d + deltaDays))
  return utc.toISOString().slice(0, 10)
}

export function isOrderInDateFilter(
  orderCreatedAt: string,
  preset: DateFilterPreset,
  startDate: string,
  endDate: string,
  now: Date = new Date(),
): boolean {
  if (preset === 'all') return true

  const orderKey = getYangonDateKey(orderCreatedAt)
  const todayKey = getYangonDateKey(now)

  if (preset === 'today') {
    return orderKey === todayKey
  }

  if (preset === 'week') {
    const weekStartKey = addDaysToDateKey(todayKey, -6)
    return orderKey >= weekStartKey && orderKey <= todayKey
  }

  if (preset === 'month') {
    return orderKey.slice(0, 7) === todayKey.slice(0, 7)
  }

  if (preset === 'year') {
    return orderKey.slice(0, 4) === todayKey.slice(0, 4)
  }

  if (preset === 'custom') {
    if (startDate && orderKey < startDate) return false
    if (endDate && orderKey > endDate) return false
    return true
  }

  return true
}

export function filterOrdersByDate(
  orders: Order[],
  preset: DateFilterPreset,
  startDate: string,
  endDate: string,
): Order[] {
  return orders.filter((order) =>
    isOrderInDateFilter(order.createdAt, preset, startDate, endDate),
  )
}

export function filterOrders(orders: Order[], filters: OrderFilters): Order[] {
  const dateMatched = filterOrdersByDate(
    orders,
    filters.datePreset,
    filters.startDate,
    filters.endDate,
  )

  const query = filters.search.trim().toLowerCase()

  return dateMatched.filter((order) => {
    if (filters.source !== 'all' && order.source !== filters.source) {
      return false
    }
    if (filters.orderStatus !== 'all' && order.orderStatus !== filters.orderStatus) {
      return false
    }
    if (filters.paymentStatus !== 'all' && order.paymentStatus !== filters.paymentStatus) {
      return false
    }

    if (query) {
      const dateKey = getYangonDateKey(order.createdAt)
      const formattedDate = formatYangonDate(order.createdAt, 'en').toLowerCase()
      const matches =
        order.orderNumber.toLowerCase().includes(query) ||
        order.customerName.toLowerCase().includes(query) ||
        order.phone.toLowerCase().includes(query) ||
        dateKey.includes(query) ||
        formattedDate.includes(query)

      if (!matches) return false
    }

    return true
  })
}

export function computeOrderOverview(dateScopedOrders: Order[]): OrderOverviewMetrics {
  let pendingOrders = 0
  let inProgressOrders = 0
  let revenue = 0

  for (const order of dateScopedOrders) {
    if (order.orderStatus === 'Pending') {
      pendingOrders += 1
    } else if (order.orderStatus === 'Confirmed' || order.orderStatus === 'Processing') {
      inProgressOrders += 1
    }

    if (order.orderStatus !== 'Cancelled') {
      revenue += order.totalAmount
    }
  }

  return {
    totalOrders: dateScopedOrders.length,
    pendingOrders,
    inProgressOrders,
    revenue,
  }
}
