import type { OrderFilters } from '../types/order.types'

export const ordersKeys = {
  all: (businessId: string) => ['orders', businessId] as const,
  lists: (businessId: string) => ['orders', businessId, 'list'] as const,
  list: (businessId: string, filters: OrderFilters) =>
    ['orders', businessId, 'list', filters] as const,
  detail: (businessId: string, orderId: string) =>
    ['orders', businessId, 'detail', orderId] as const,
  products: () => ['orders', 'products'] as const,
}
