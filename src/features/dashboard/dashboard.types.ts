import type { MoneyString } from '@/shared/types/common.types'

export const periods = ['today', 'week', 'month'] as const
export type Period = (typeof periods)[number]

export interface Summary {
  sales: MoneyString
  orders: number
  customers: number
}
export interface Task {
  key: 'confirm' | 'ship' | 'payment'
  count: number
}
export interface StockItem {
  product: string
  variant?: string
  remaining: number
}
export interface RecentOrder {
  id: string
  customer: string
  amount: MoneyString
  status: 'new' | 'confirmed' | 'packed' | 'delivered'
}
