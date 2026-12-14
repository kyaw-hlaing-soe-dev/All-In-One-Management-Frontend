import { useTranslation } from 'react-i18next'
import { Bot, CheckCircle2, Clock, FileText } from 'lucide-react'
import { Badge } from '@/shared/components/ui/badge'
import type {
  OrderSource,
  OrderStatus,
  PaymentStatus,
  PaymentVerificationStatus,
} from '../types/order.types'

const ORDER_STATUS_VARIANT: Record<
  OrderStatus,
  'neutral' | 'brand' | 'warning' | 'success' | 'danger'
> = {
  Pending: 'neutral',
  Confirmed: 'brand',
  Processing: 'warning',
  Delivered: 'success',
  Cancelled: 'danger',
}

const PAYMENT_STATUS_VARIANT: Record<PaymentStatus, 'warning' | 'success' | 'neutral'> = {
  COD: 'warning',
  Prepaid: 'success',
  Refunded: 'neutral',
}

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  const { t } = useTranslation('orders')
  return <Badge variant={ORDER_STATUS_VARIANT[status]}>{t(`statuses.${status}`)}</Badge>
}

export function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  const { t } = useTranslation('orders')
  return <Badge variant={PAYMENT_STATUS_VARIANT[status]}>{t(`paymentStatuses.${status}`)}</Badge>
}

export function OrderSourceBadge({ source }: { source: OrderSource }) {
  const { t } = useTranslation('orders')
  if (source === 'Telegram Bot') {
    return (
      <Badge variant="info">
        <Bot className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{t('sources.telegramBot')}</span>
      </Badge>
    )
  }

  return (
    <Badge variant="neutral">
      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
      <span>{t('sources.manual')}</span>
    </Badge>
  )
}

export function ScreenshotVerificationBadge({
  status,
}: {
  status: PaymentVerificationStatus
}) {
  const { t } = useTranslation('orders')
  if (status === 'Verified') {
    return (
      <Badge variant="success">
        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{t('verification.verified')}</span>
      </Badge>
    )
  }

  if (status === 'Pending') {
    return (
      <Badge variant="warning">
        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{t('verification.pending')}</span>
      </Badge>
    )
  }

  return <Badge variant="neutral">{t('verification.notRequired')}</Badge>
}
