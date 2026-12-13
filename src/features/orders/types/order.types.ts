export type OrderStatus = 'Pending' | 'Confirmed' | 'Processing' | 'Delivered' | 'Cancelled'

export type PaymentStatus = 'COD' | 'Prepaid' | 'Refunded'

export type OrderSource = 'Telegram Bot' | 'Manual'

export type PaymentMethod =
  | 'KPay'
  | 'WavePay'
  | 'CB Pay'
  | 'AYA Pay'
  | 'Cash on Delivery'
  | 'Bank Transfer'

export type PaymentVerificationStatus = 'Pending' | 'Verified' | 'Not Required'

export type DateFilterPreset = 'today' | 'week' | 'month' | 'year' | 'all' | 'custom'

export interface OrderItem {
  id: string
  productId: string
  productName: string
  quantity: number
  unitPrice: number
  lineTotal: number
}

export interface OrderHistoryEntry {
  id: string
  status: OrderStatus
  note: string
  actor: string
  timestamp: string
}

export interface PaymentScreenshot {
  url: string
  fileName: string
  uploadedAt: string
  method: PaymentMethod
  referenceNo?: string
  verificationStatus: PaymentVerificationStatus
  verifiedBy?: string
  verifiedAt?: string
}

export interface Order {
  id: string
  orderNumber: string
  businessId: string
  createdAt: string
  customerName: string
  phone: string
  telegramUsername?: string
  deliveryAddress: string
  source: OrderSource
  items: OrderItem[]
  subtotal: number
  discount: number
  deliveryFee: number
  totalAmount: number
  orderStatus: OrderStatus
  paymentMethod: PaymentMethod
  paymentStatus: PaymentStatus
  paymentScreenshot?: PaymentScreenshot
  notes?: string
  history: OrderHistoryEntry[]
}

export interface OrderOverviewMetrics {
  totalOrders: number
  pendingOrders: number
  inProgressOrders: number
  revenue: number
}

export interface OrderFilters {
  datePreset: DateFilterPreset
  startDate: string
  endDate: string
  search: string
  source: OrderSource | 'all'
  orderStatus: OrderStatus | 'all'
  paymentStatus: PaymentStatus | 'all'
}

export interface CreateManualOrderItemInput {
  productId: string
  productName: string
  quantity: number
  unitPrice: number
}

export interface CreateManualOrderPayload {
  customerName: string
  phone: string
  deliveryAddress: string
  items: CreateManualOrderItemInput[]
  discount: number
  deliveryFee: number
  paymentMethod: PaymentMethod
  paymentStatus: PaymentStatus
  notes?: string
}

export interface OrderProductOption {
  id: string
  name: string
  unitPrice: number
}

export interface OrdersListResult {
  orders: Order[]
  allOrders: Order[]
  overview: OrderOverviewMetrics
}
