import { z } from 'zod'

export const ORDER_STATUSES = [
  'Pending',
  'Confirmed',
  'Processing',
  'Delivered',
  'Cancelled',
] as const

export const PAYMENT_STATUSES = ['COD', 'Prepaid', 'Refunded'] as const

export const ORDER_SOURCES = ['Telegram Bot', 'Manual'] as const

export const PAYMENT_METHODS = [
  'KPay',
  'WavePay',
  'CB Pay',
  'AYA Pay',
  'Cash on Delivery',
  'Bank Transfer',
] as const

export const manualOrderItemSchema = z.object({
  productId: z.string().min(1, 'Product is required'),
  productName: z.string().min(1),
  quantity: z.number().int().min(1, 'Quantity must be at least 1'),
  unitPrice: z.number().int().min(0, 'Unit price cannot be negative'),
})

export const createManualOrderSchema = z.object({
  customerName: z.string().trim().min(2, 'Customer name is required'),
  phone: z
    .string()
    .trim()
    .min(7, 'Valid phone number is required')
    .max(20, 'Phone number is too long'),
  deliveryAddress: z.string().trim().min(5, 'Delivery address is required'),
  items: z.array(manualOrderItemSchema).min(1, 'Select at least one product'),
  discount: z.number().int().min(0, 'Discount cannot be negative'),
  deliveryFee: z.number().int().min(0, 'Delivery fee cannot be negative'),
  paymentMethod: z.enum(PAYMENT_METHODS),
  paymentStatus: z.enum(PAYMENT_STATUSES),
  notes: z.string().trim().max(500).optional(),
})

export type CreateManualOrderFormValues = z.infer<typeof createManualOrderSchema>
