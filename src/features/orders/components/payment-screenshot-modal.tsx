import { useTranslation } from 'react-i18next'
import { CheckCircle2 } from 'lucide-react'
import { Button } from '@/shared/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/shared/components/ui/dialog'
import type { Order } from '../types/order.types'
import { ScreenshotVerificationBadge } from './order-status-badge'

interface PaymentScreenshotModalProps {
  order: Order | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onVerifyPayment: (orderId: string) => void
  isVerifying?: boolean
}

export function PaymentScreenshotModal({
  order,
  open,
  onOpenChange,
  onVerifyPayment,
  isVerifying = false,
}: PaymentScreenshotModalProps) {
  const { t } = useTranslation('orders')
  const screenshot = order?.paymentScreenshot

  if (!order || !screenshot) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {t('screenshot.title')} — {order.orderNumber}
          </DialogTitle>
          <DialogDescription>
            {screenshot.method}
            {screenshot.referenceNo ? ` · ${screenshot.referenceNo}` : ''}
          </DialogDescription>
        </DialogHeader>

        <div className="flex items-center justify-between rounded-ds-md border border-[var(--color-border-card)] bg-[var(--color-surface-subtle)] px-3 py-2 text-xs">
          <span className="text-[var(--color-label)]">{t('screenshot.statusLabel')}</span>
          <ScreenshotVerificationBadge status={screenshot.verificationStatus} />
        </div>

        <div className="overflow-hidden rounded-ds-base border border-[var(--color-border-card)] bg-[var(--color-surface-shell)] p-2">
          <img
            src={screenshot.url}
            alt={`${order.orderNumber} ${screenshot.method} payment screenshot`}
            className="mx-auto max-h-[60vh] w-auto rounded-ds-md object-contain"
          />
        </div>

        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            {t('actions.close')}
          </Button>
          {screenshot.verificationStatus !== 'Verified' ? (
            <Button
              type="button"
              disabled={isVerifying}
              onClick={() => onVerifyPayment(order.id)}
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              {t('actions.verifyPayment')}
            </Button>
          ) : null}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
