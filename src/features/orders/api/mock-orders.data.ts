import type { Order, OrderProductOption } from '../types/order.types'

function createReceiptSvgDataUrl(
  provider: string,
  amountLabel: string,
  referenceNo: string,
  sender: string,
): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="560" viewBox="0 0 420 560">
    <rect width="420" height="560" rx="16" fill="#f8fafc"/>
    <rect x="20" y="20" width="380" height="520" rx="12" fill="#ffffff" stroke="#e2e8f0" stroke-width="2"/>
    <rect x="20" y="20" width="380" height="76" rx="12" fill="#0d6efd"/>
    <text x="210" y="65" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="700" fill="#ffffff">${provider} Transfer Receipt</text>
    <circle cx="210" cy="146" r="28" fill="#dcfce7"/>
    <path d="M197 146 l9 9 l18 -18" fill="none" stroke="#16a34a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="210" y="196" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" fill="#64748b">Payment Successful</text>
    <text x="210" y="236" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" font-weight="700" fill="#0f172a">${amountLabel}</text>
    <line x1="48" y1="268" x2="372" y2="268" stroke="#e2e8f0" stroke-dasharray="4 4"/>
    <text x="48" y="308" font-family="Arial, sans-serif" font-size="13" fill="#64748b">Reference No.</text>
    <text x="372" y="308" text-anchor="end" font-family="Arial, sans-serif" font-size="13" font-weight="600" fill="#0f172a">${referenceNo}</text>
    <text x="48" y="346" font-family="Arial, sans-serif" font-size="13" fill="#64748b">Sender</text>
    <text x="372" y="346" text-anchor="end" font-family="Arial, sans-serif" font-size="13" font-weight="600" fill="#0f172a">${sender}</text>
    <text x="48" y="384" font-family="Arial, sans-serif" font-size="13" fill="#64748b">Receiver</text>
    <text x="372" y="384" text-anchor="end" font-family="Arial, sans-serif" font-size="13" font-weight="600" fill="#0f172a">Ordexa Retail Store</text>
    <text x="48" y="422" font-family="Arial, sans-serif" font-size="13" fill="#64748b">Currency</text>
    <text x="372" y="422" text-anchor="end" font-family="Arial, sans-serif" font-size="13" font-weight="600" fill="#0f172a">MMK</text>
    <rect x="48" y="462" width="324" height="44" rx="8" fill="#eff6ff"/>
    <text x="210" y="489" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" fill="#1d4ed8">Attached automatically via Telegram Bot</text>
  </svg>`

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

function hoursAgoIso(hoursAgo: number): string {
  return new Date(Date.now() - hoursAgo * 60 * 60 * 1000).toISOString()
}

function daysAgoIso(daysAgo: number): string {
  return new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000).toISOString()
}

export const MOCK_ORDER_PRODUCTS: OrderProductOption[] = [
  { id: 'prod-1', name: 'Shan Green Tea Pack (250g)', unitPrice: 8500 },
  { id: 'prod-2', name: 'Mandalay Silk Longyi', unitPrice: 32000 },
  { id: 'prod-3', name: 'Thanaka Herbal Cream', unitPrice: 12000 },
  { id: 'prod-4', name: 'Inle Lotus Scarf', unitPrice: 24500 },
  { id: 'prod-5', name: 'Myanmar Arabica Coffee (500g)', unitPrice: 18500 },
]

export function createInitialMockOrders(businessId: string): Order[] {
  return [
    {
      id: 'ord-1001',
      orderNumber: 'ORD-2026-1001',
      businessId,
      createdAt: hoursAgoIso(1),
      customerName: 'Su Myat Noe',
      phone: '09784512390',
      telegramUsername: '@sumyatnoe',
      deliveryAddress: 'No. 42, Pyay Road, Kamayut Township, Yangon',
      source: 'Telegram Bot',
      items: [
        {
          id: 'item-1',
          productId: 'prod-2',
          productName: 'Mandalay Silk Longyi',
          quantity: 1,
          unitPrice: 32000,
          lineTotal: 32000,
        },
        {
          id: 'item-2',
          productId: 'prod-3',
          productName: 'Thanaka Herbal Cream',
          quantity: 2,
          unitPrice: 12000,
          lineTotal: 24000,
        },
      ],
      subtotal: 56000,
      discount: 2000,
      deliveryFee: 3000,
      totalAmount: 57000,
      orderStatus: 'Pending',
      paymentMethod: 'KPay',
      paymentStatus: 'Prepaid',
      paymentScreenshot: {
        url: createReceiptSvgDataUrl('KPay', '57,000 MMK', 'KP-90481273', 'Su Myat Noe'),
        fileName: 'kpay-receipt-1001.png',
        uploadedAt: hoursAgoIso(1),
        method: 'KPay',
        referenceNo: 'KP-90481273',
        verificationStatus: 'Pending',
      },
      notes: 'Please call before delivery.',
      history: [
        {
          id: 'hist-1',
          status: 'Pending',
          note: 'Order received via Telegram Bot with KPay screenshot.',
          actor: 'Telegram Bot',
          timestamp: hoursAgoIso(1),
        },
      ],
    },
    {
      id: 'ord-1002',
      orderNumber: 'ORD-2026-1002',
      businessId,
      createdAt: hoursAgoIso(2),
      customerName: 'Kyaw Zin Htet',
      phone: '09451289034',
      telegramUsername: '@kyawzinhtet',
      deliveryAddress: 'Building 12, Hledan Center, Yangon',
      source: 'Telegram Bot',
      items: [
        {
          id: 'item-3',
          productId: 'prod-5',
          productName: 'Myanmar Arabica Coffee (500g)',
          quantity: 2,
          unitPrice: 18500,
          lineTotal: 37000,
        },
      ],
      subtotal: 37000,
      discount: 0,
      deliveryFee: 2500,
      totalAmount: 39500,
      orderStatus: 'Confirmed',
      paymentMethod: 'WavePay',
      paymentStatus: 'Prepaid',
      paymentScreenshot: {
        url: createReceiptSvgDataUrl('WavePay', '39,500 MMK', 'WP-55210488', 'Kyaw Zin Htet'),
        fileName: 'wavepay-receipt-1002.png',
        uploadedAt: hoursAgoIso(2),
        method: 'WavePay',
        referenceNo: 'WP-55210488',
        verificationStatus: 'Verified',
        verifiedBy: 'Store Admin',
        verifiedAt: hoursAgoIso(1),
      },
      history: [
        {
          id: 'hist-2',
          status: 'Pending',
          note: 'Order received via Telegram Bot.',
          actor: 'Telegram Bot',
          timestamp: hoursAgoIso(2),
        },
        {
          id: 'hist-3',
          status: 'Confirmed',
          note: 'Payment verified and order confirmed.',
          actor: 'Store Admin',
          timestamp: hoursAgoIso(1),
        },
      ],
    },
    {
      id: 'ord-1003',
      orderNumber: 'ORD-2026-1003',
      businessId,
      createdAt: hoursAgoIso(3),
      customerName: 'Hnin Wai Lwin',
      phone: '09250114876',
      deliveryAddress: 'No. 18, 68th Street, Chanayethazan, Mandalay',
      source: 'Manual',
      items: [
        {
          id: 'item-4',
          productId: 'prod-4',
          productName: 'Inle Lotus Scarf',
          quantity: 1,
          unitPrice: 24500,
          lineTotal: 24500,
        },
      ],
      subtotal: 24500,
      discount: 0,
      deliveryFee: 3500,
      totalAmount: 28000,
      orderStatus: 'Processing',
      paymentMethod: 'Cash on Delivery',
      paymentStatus: 'COD',
      notes: 'Gift wrap requested.',
      history: [
        {
          id: 'hist-4',
          status: 'Pending',
          note: 'Manual order created by staff.',
          actor: 'Store Admin',
          timestamp: hoursAgoIso(3),
        },
        {
          id: 'hist-5',
          status: 'Confirmed',
          note: 'Customer confirmed delivery schedule.',
          actor: 'Store Admin',
          timestamp: hoursAgoIso(2),
        },
        {
          id: 'hist-6',
          status: 'Processing',
          note: 'Packed and handed to courier.',
          actor: 'Store Admin',
          timestamp: hoursAgoIso(1),
        },
      ],
    },
    {
      id: 'ord-1004',
      orderNumber: 'ORD-2026-1004',
      businessId,
      createdAt: daysAgoIso(3),
      customerName: 'Aung Thu Ya',
      phone: '09961234509',
      telegramUsername: '@aungthuya',
      deliveryAddress: 'No. 9, Bo Aung Kyaw Street, Botahtaung, Yangon',
      source: 'Telegram Bot',
      items: [
        {
          id: 'item-5',
          productId: 'prod-1',
          productName: 'Shan Green Tea Pack (250g)',
          quantity: 3,
          unitPrice: 8500,
          lineTotal: 25500,
        },
      ],
      subtotal: 25500,
      discount: 1500,
      deliveryFee: 2000,
      totalAmount: 26000,
      orderStatus: 'Delivered',
      paymentMethod: 'KPay',
      paymentStatus: 'Prepaid',
      paymentScreenshot: {
        url: createReceiptSvgDataUrl('KPay', '26,000 MMK', 'KP-77319002', 'Aung Thu Ya'),
        fileName: 'kpay-receipt-1004.png',
        uploadedAt: daysAgoIso(3),
        method: 'KPay',
        referenceNo: 'KP-77319002',
        verificationStatus: 'Verified',
        verifiedBy: 'Store Admin',
        verifiedAt: daysAgoIso(3),
      },
      history: [
        {
          id: 'hist-7',
          status: 'Pending',
          note: 'Order received via Telegram Bot.',
          actor: 'Telegram Bot',
          timestamp: daysAgoIso(3),
        },
        {
          id: 'hist-8',
          status: 'Delivered',
          note: 'Delivered to customer.',
          actor: 'Courier',
          timestamp: daysAgoIso(2),
        },
      ],
    },
    {
      id: 'ord-1005',
      orderNumber: 'ORD-2026-1005',
      businessId,
      createdAt: daysAgoIso(12),
      customerName: 'May Thu Kha',
      phone: '09771122334',
      deliveryAddress: 'No. 71, Kabar Aye Pagoda Road, Bahan, Yangon',
      source: 'Manual',
      items: [
        {
          id: 'item-6',
          productId: 'prod-2',
          productName: 'Mandalay Silk Longyi',
          quantity: 2,
          unitPrice: 32000,
          lineTotal: 64000,
        },
      ],
      subtotal: 64000,
      discount: 0,
      deliveryFee: 2500,
      totalAmount: 66500,
      orderStatus: 'Cancelled',
      paymentMethod: 'CB Pay',
      paymentStatus: 'Refunded',
      notes: 'Customer requested cancellation before dispatch.',
      history: [
        {
          id: 'hist-9',
          status: 'Pending',
          note: 'Manual order created.',
          actor: 'Store Admin',
          timestamp: daysAgoIso(12),
        },
        {
          id: 'hist-10',
          status: 'Cancelled',
          note: 'Cancelled and refunded.',
          actor: 'Store Admin',
          timestamp: daysAgoIso(11),
        },
      ],
    },
  ]
}
