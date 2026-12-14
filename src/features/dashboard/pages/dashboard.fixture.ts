import type { Period, RecentOrder, StockItem, Summary, Task } from '../dashboard.types'

export const summaries: Record<Period, Summary> = {
  today: { sales: '1250000', orders: 28, customers: 12 },
  week: { sales: '8475000', orders: 185, customers: 68 },
  month: { sales: '16920000', orders: 364, customers: 127 },
}

export const tasks: Task[] = [
  { key: 'confirm', count: 5 },
  { key: 'ship', count: 8 },
  { key: 'payment', count: 3 },
]

export const stock: StockItem[] = [
  { product: 'Cotton Shirt', variant: 'White · M', remaining: 1 },
  { product: 'Linen Pants', variant: 'Black · L', remaining: 2 },
  { product: 'Canvas Tote', variant: 'Beige', remaining: 3 },
]

export const orders: RecentOrder[] = [
  { id: '1028', customer: 'မစုစု', amount: '45000', status: 'new' },
  { id: '1027', customer: 'ကိုအောင်', amount: '32000', status: 'confirmed' },
  { id: '1026', customer: 'မမေ', amount: '68000', status: 'packed' },
  { id: '1025', customer: 'မနန်း', amount: '27000', status: 'confirmed' },
  { id: '1024', customer: 'ကိုသက်', amount: '54000', status: 'delivered' },
]
