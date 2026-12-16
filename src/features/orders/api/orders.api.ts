import type {
  CreateManualOrderPayload,
  Order,
  OrderFilters,
  OrderProductOption,
  OrdersListResult,
  OrderStatus,
} from '../types/order.types'
import { computeOrderOverview, filterOrders, filterOrdersByDate } from '../utils/order-filters'
import { createInitialMockOrders, MOCK_ORDER_PRODUCTS } from './mock-orders.data'

import { apiClient } from '@/shared/api/client'
import { ApiError } from '@/shared/api/api-error'
function decodeOrder(row: Order) {
  return {
    ...row,
    discount: Number(row.discount),
    subtotal: Number(row.subtotal),
    totalAmount: Number(row.totalAmount),
    deliveryFee: Number(row.deliveryFee),
    items: row.items.map((i) => ({
      ...i,
      unitPrice: Number(i.unitPrice),
      lineTotal: Number(i.lineTotal),
    })),
  }
}
const base = (id: string) => '/businesses/' + id + '/orders'
// In-memory store per businessId; replace bodies with apiClient calls once backend /orders endpoints exist.
const ordersStoreByBusiness = new Map<string, Order[]>()

function getStoreForBusiness(businessId: string): Order[] {
  let store = ordersStoreByBusiness.get(businessId)
  if (!store) {
    store = createInitialMockOrders(businessId)
    ordersStoreByBusiness.set(businessId, store)
  }
  return store
}

function cloneOrder(order: Order): Order {
  return {
    ...order,
    items: order.items.map((item) => ({ ...item })),
    history: order.history.map((entry) => ({ ...entry })),
    paymentScreenshot: order.paymentScreenshot ? { ...order.paymentScreenshot } : undefined,
  }
}

export async function listOrders(
  businessId: string,
  filters: OrderFilters,
): Promise<OrdersListResult> {
  const allOrders =
    businessId === 'demo'
      ? getStoreForBusiness(businessId).map(cloneOrder)
      : (await apiClient.get<{ data: Order[] }>(base(businessId))).data.map(decodeOrder)
  const dateScoped = filterOrdersByDate(
    allOrders,
    filters.datePreset,
    filters.startDate,
    filters.endDate,
  )
  const overview = computeOrderOverview(dateScoped)
  const orders = filterOrders(allOrders, filters)

  return {
    orders,
    allOrders,
    overview,
  }
}

export async function getOrderById(businessId: string, orderId: string): Promise<Order | null> {
  if (businessId !== 'demo') {
    try {
      return decodeOrder(
        (await apiClient.get<{ data: Order }>(base(businessId) + '/' + orderId)).data,
      )
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) return null
      throw error
    }
  }
  const found = getStoreForBusiness(businessId).find((o) => o.id === orderId)
  return found ? cloneOrder(found) : null
}

export async function listOrderProducts(id: string): Promise<OrderProductOption[]> {
  if (id !== 'demo')
    return (
      await apiClient.get<{ data: { id: string; name: string; price: string }[] }>(
        '/businesses/' + id + '/products',
      )
    ).data.map((p) => ({ id: p.id, name: p.name, unitPrice: Number(p.price) }))
  return MOCK_ORDER_PRODUCTS.map((product) => ({ ...product }))
}

export async function createManualOrder(
  businessId: string,
  payload: CreateManualOrderPayload,
): Promise<Order> {
  if (businessId !== 'demo')
    return decodeOrder(
      (
        await apiClient.post<{ data: Order }>(base(businessId), payload, {
          idempotencyKey: crypto.randomUUID(),
        })
      ).data,
    )
  const store = getStoreForBusiness(businessId)
  const now = new Date().toISOString()
  const sequence = 1001 + store.length
  const items = payload.items.map((item, idx) => ({
    id: `item-${Date.now()}-${idx}`,
    productId: item.productId,
    productName: item.productName,
    quantity: item.quantity,
    unitPrice: item.unitPrice,
    lineTotal: item.quantity * item.unitPrice,
  }))
  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0)
  const totalAmount = Math.max(0, subtotal - payload.discount + payload.deliveryFee)

  const newOrder: Order = {
    id: `ord-${Date.now()}`,
    orderNumber: `ORD-2026-${sequence}`,
    businessId,
    createdAt: now,
    customerName: payload.customerName,
    phone: payload.phone,
    deliveryAddress: payload.deliveryAddress,
    source: 'Manual',
    items,
    subtotal,
    discount: payload.discount,
    deliveryFee: payload.deliveryFee,
    totalAmount,
    orderStatus: 'Pending',
    paymentMethod: payload.paymentMethod,
    paymentStatus: payload.paymentStatus,
    notes: payload.notes || undefined,
    history: [
      {
        id: `hist-${Date.now()}`,
        status: 'Pending',
        note: 'Manual order created.',
        actor: 'Store Admin',
        timestamp: now,
      },
    ],
  }

  ordersStoreByBusiness.set(businessId, [newOrder, ...store])
  return cloneOrder(newOrder)
}

export async function updateOrderStatus(
  businessId: string,
  orderId: string,
  nextStatus: OrderStatus,
  note?: string,
): Promise<Order> {
  if (businessId !== 'demo') {
    const action = {
      Confirmed: 'confirm',
      Processing: 'pack',
      Delivered: 'deliver',
      Cancelled: 'cancel',
      Pending: '',
    }[nextStatus]
    if (!action) throw new Error('Pending is not a valid order transition')
    return decodeOrder(
      (
        await apiClient.post<{ data: Order }>(
          base(businessId) + '/' + orderId + '/' + action,
          undefined,
          { idempotencyKey: crypto.randomUUID() },
        )
      ).data,
    )
  }
  const store = getStoreForBusiness(businessId)
  const target = store.find((o) => o.id === orderId)
  if (!target) {
    throw new Error(`Order ${orderId} not found`)
  }

  const now = new Date().toISOString()
  const updated: Order = {
    ...target,
    orderStatus: nextStatus,
    history: [
      ...target.history,
      {
        id: `hist-${Date.now()}`,
        status: nextStatus,
        note: note ?? `Status updated to ${nextStatus}.`,
        actor: 'Store Admin',
        timestamp: now,
      },
    ],
  }

  ordersStoreByBusiness.set(
    businessId,
    store.map((o) => (o.id === orderId ? updated : o)),
  )
  return cloneOrder(updated)
}

export async function confirmTelegramOrder(businessId: string, orderId: string): Promise<Order> {
  return updateOrderStatus(businessId, orderId, 'Confirmed', 'Telegram order confirmed by admin.')
}

export async function verifyOrderPayment(businessId: string, orderId: string): Promise<Order> {
  if (businessId !== 'demo') throw Error('No payment evidence')
  const store = getStoreForBusiness(businessId)
  const target = store.find((o) => o.id === orderId)
  if (!target || !target.paymentScreenshot) {
    throw new Error(`Payment screenshot not found for order ${orderId}`)
  }

  const now = new Date().toISOString()
  const updated: Order = {
    ...target,
    paymentScreenshot: {
      ...target.paymentScreenshot,
      verificationStatus: 'Verified',
      verifiedBy: 'Store Admin',
      verifiedAt: now,
    },
    history: [
      ...target.history,
      {
        id: `hist-${Date.now()}`,
        status: target.orderStatus,
        note: `Payment screenshot (${target.paymentScreenshot.method}) verified.`,
        actor: 'Store Admin',
        timestamp: now,
      },
    ],
  }

  ordersStoreByBusiness.set(
    businessId,
    store.map((o) => (o.id === orderId ? updated : o)),
  )
  return cloneOrder(updated)
}
