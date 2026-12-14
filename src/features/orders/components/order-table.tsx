import { useTranslation } from 'react-i18next'
import { Check, Eye, Image as ImageIcon } from 'lucide-react'
import { useLanguage } from '@/app/providers/language-context'
import { MoneyDisplay } from '@/shared/components/common/money-display'
import { Button } from '@/shared/components/ui/button'
import { Card, CardContent } from '@/shared/components/ui/card'
import { formatYangonDateTime } from '@/shared/lib/date'
import type { Order } from '../types/order.types'
import {
  OrderSourceBadge,
  OrderStatusBadge,
  PaymentStatusBadge,
  ScreenshotVerificationBadge,
} from './order-status-badge'

interface OrderTableProps {
  orders: Order[]
  onViewOrder: (order: Order) => void
  onPreviewScreenshot: (order: Order) => void
  onConfirmTelegramOrder: (orderId: string) => void
  confirmingOrderId?: string | null
}

function summarizeProducts(order: Order): string {
  if (order.items.length === 0) return '—'
  const first = order.items[0]
  if (order.items.length === 1) {
    return `${first.productName} ×${first.quantity}`
  }
  return `${first.productName} ×${first.quantity} (+${order.items.length - 1})`
}

export function OrderTable({
  orders,
  onViewOrder,
  onPreviewScreenshot,
  onConfirmTelegramOrder,
  confirmingOrderId,
}: OrderTableProps) {
  const { t } = useTranslation('orders')
  const { lang } = useLanguage()

  return (
    <>
      <div className="hidden overflow-x-auto rounded-ds-lg border border-[var(--color-border-card)] bg-[var(--color-surface)] md:block">
        <table className="w-full border-collapse text-left text-[13px] leading-[1.45]">
          <thead>
            <tr className="border-b border-[var(--color-border-card)] bg-[var(--color-surface-shell)] text-xs font-semibold text-[var(--color-label)]">
              <th className="px-3 py-2.5">{t('table.orderId')}</th>
              <th className="px-3 py-2.5">{t('table.dateTime')}</th>
              <th className="px-3 py-2.5">{t('table.customerName')}</th>
              <th className="px-3 py-2.5">{t('table.phone')}</th>
              <th className="px-3 py-2.5">{t('table.source')}</th>
              <th className="px-3 py-2.5">{t('table.products')}</th>
              <th className="px-3 py-2.5 text-right">{t('table.totalAmount')}</th>
              <th className="px-3 py-2.5">{t('table.orderStatus')}</th>
              <th className="px-3 py-2.5">{t('table.paymentStatus')}</th>
              <th className="px-3 py-2.5">{t('table.screenshot')}</th>
              <th className="px-3 py-2.5 text-right">{t('table.actions')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--color-border-card)]">
            {orders.map((order) => {
              const canConfirmTelegram =
                order.source === 'Telegram Bot' && order.orderStatus === 'Pending'

              return (
                <tr
                  key={order.id}
                  className="transition-colors hover:bg-[var(--color-row-hover)]"
                >
                  <td className="whitespace-nowrap px-3 py-2.5 font-medium text-[var(--color-text-body)]">
                    {order.orderNumber}
                  </td>
                  <td className="whitespace-nowrap px-3 py-2.5 text-[var(--color-muted-text)]">
                    {formatYangonDateTime(order.createdAt, lang)}
                  </td>
                  <td className="px-3 py-2.5">
                    <div className="font-medium text-[var(--color-text-body)]">
                      {order.customerName}
                    </div>
                    {order.telegramUsername ? (
                      <div className="text-xs text-[var(--color-muted-text)]">
                        {order.telegramUsername}
                      </div>
                    ) : null}
                  </td>
                  <td className="whitespace-nowrap px-3 py-2.5 tabular-nums text-[var(--color-text-body)]">
                    {order.phone}
                  </td>
                  <td className="whitespace-nowrap px-3 py-2.5">
                    <OrderSourceBadge source={order.source} />
                  </td>
                  <td className="max-w-52 px-3 py-2.5 text-[var(--color-text-body)]">
                    <span className="line-clamp-2">{summarizeProducts(order)}</span>
                  </td>
                  <td className="whitespace-nowrap px-3 py-2.5 text-right font-medium text-[var(--color-text-body)]">
                    <MoneyDisplay amount={order.totalAmount} />
                  </td>
                  <td className="whitespace-nowrap px-3 py-2.5">
                    <OrderStatusBadge status={order.orderStatus} />
                  </td>
                  <td className="whitespace-nowrap px-3 py-2.5">
                    <PaymentStatusBadge status={order.paymentStatus} />
                  </td>
                  <td className="whitespace-nowrap px-3 py-2.5">
                    {order.paymentScreenshot ? (
                      <button
                        type="button"
                        onClick={() => onPreviewScreenshot(order)}
                        className="inline-flex items-center gap-1.5 rounded-ds-md px-1.5 py-1 text-xs font-medium text-[var(--color-brand)] hover:bg-[var(--color-brand-soft)]"
                        aria-label={`${t('table.viewScreenshot')} ${order.orderNumber}`}
                      >
                        <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                        <ScreenshotVerificationBadge
                          status={order.paymentScreenshot.verificationStatus}
                        />
                      </button>
                    ) : (
                      <span className="text-xs text-[var(--color-muted-text)]">—</span>
                    )}
                  </td>
                  <td className="whitespace-nowrap px-3 py-2.5 text-right">
                    <div className="inline-flex items-center justify-end gap-1">
                      {canConfirmTelegram ? (
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          disabled={confirmingOrderId === order.id}
                          onClick={() => onConfirmTelegramOrder(order.id)}
                          aria-label={`${t('actions.confirmOrder')} ${order.orderNumber}`}
                        >
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          {t('actions.confirmOrder')}
                        </Button>
                      ) : null}
                      <Button
                        type="button"
                        size="icon"
                        variant="ghost"
                        onClick={() => onViewOrder(order)}
                        aria-label={`${t('actions.viewDetails')} ${order.orderNumber}`}
                      >
                        <Eye className="h-4 w-4" aria-hidden="true" />
                      </Button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 md:hidden">
        {orders.map((order) => {
          const canConfirmTelegram =
            order.source === 'Telegram Bot' && order.orderStatus === 'Pending'

          return (
            <Card key={order.id} className="shadow-none">
              <CardContent className="space-y-2.5 p-4 text-[13px]">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-[var(--color-text-body)]">
                      {order.orderNumber}
                    </p>
                    <p className="text-xs text-[var(--color-muted-text)]">
                      {formatYangonDateTime(order.createdAt, lang)}
                    </p>
                  </div>
                  <OrderStatusBadge status={order.orderStatus} />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-medium text-[var(--color-text-body)]">
                      {order.customerName}
                    </p>
                    <p className="text-xs tabular-nums text-[var(--color-muted-text)]">
                      {order.phone}
                    </p>
                  </div>
                  <OrderSourceBadge source={order.source} />
                </div>

                <p className="text-xs text-[var(--color-label)]">{summarizeProducts(order)}</p>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border-card)] pt-2.5">
                  <div className="flex items-center gap-2">
                    <MoneyDisplay
                      amount={order.totalAmount}
                      className="font-semibold text-[var(--color-text-body)]"
                    />
                    <PaymentStatusBadge status={order.paymentStatus} />
                  </div>

                  <div className="flex items-center gap-1.5">
                    {order.paymentScreenshot ? (
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => onPreviewScreenshot(order)}
                        aria-label={`${t('table.viewScreenshot')} ${order.orderNumber}`}
                      >
                        <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                        {t('table.screenshotShort')}
                      </Button>
                    ) : null}
                    {canConfirmTelegram ? (
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        disabled={confirmingOrderId === order.id}
                        onClick={() => onConfirmTelegramOrder(order.id)}
                      >
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        {t('actions.confirmOrder')}
                      </Button>
                    ) : null}
                    <Button
                      type="button"
                      size="icon"
                      variant="ghost"
                      onClick={() => onViewOrder(order)}
                      aria-label={`${t('actions.viewDetails')} ${order.orderNumber}`}
                    >
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </>
  )
}
