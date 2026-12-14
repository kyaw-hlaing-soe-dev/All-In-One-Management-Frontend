import { useTranslation } from 'react-i18next'
import { Download, X } from 'lucide-react'
import { SearchInput } from '@/shared/components/common/search-input'
import { Button } from '@/shared/components/ui/button'
import { Input } from '@/shared/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/components/ui/select'
import { ORDER_SOURCES, ORDER_STATUSES, PAYMENT_STATUSES } from '../schemas/order.schema'
import type {
  DateFilterPreset,
  OrderFilters,
  OrderSource,
  OrderStatus,
  PaymentStatus,
} from '../types/order.types'

interface OrderFiltersBarProps {
  filters: OrderFilters
  hasActiveFilters: boolean
  onUpdateFilters: (patch: Partial<OrderFilters>) => void
  onClearFilters: () => void
  onExport: (format: 'csv' | 'excel', scope: 'all' | 'filtered') => void
  totalCount: number
  filteredCount: number
}

const DATE_PRESETS: DateFilterPreset[] = ['today', 'week', 'month', 'year', 'all', 'custom']

export function OrderFiltersBar({
  filters,
  hasActiveFilters,
  onUpdateFilters,
  onClearFilters,
  onExport,
  totalCount,
  filteredCount,
}: OrderFiltersBarProps) {
  const { t } = useTranslation('orders')

  return (
    <div className="space-y-3 rounded-ds-lg border border-[var(--color-border-card)] bg-[var(--color-surface)] p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label={t('filters.dateRangeLabel')}
          className="flex flex-wrap items-center gap-1.5"
        >
          {DATE_PRESETS.map((preset) => {
            const active = filters.datePreset === preset
            return (
              <Button
                key={preset}
                type="button"
                size="sm"
                variant={active ? 'default' : 'outline'}
                onClick={() => onUpdateFilters({ datePreset: preset })}
              >
                {t(`dateFilters.${preset}`)}
              </Button>
            )
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={filteredCount === 0}
            onClick={() => onExport('csv', 'filtered')}
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            {t('export.filteredCsv')}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={filteredCount === 0}
            onClick={() => onExport('excel', 'filtered')}
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            {t('export.filteredExcel')}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={totalCount === 0}
            onClick={() => onExport('csv', 'all')}
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            {t('export.allCsv')}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={totalCount === 0}
            onClick={() => onExport('excel', 'all')}
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            {t('export.allExcel')}
          </Button>
        </div>
      </div>

      {filters.datePreset === 'custom' ? (
        <div className="flex flex-wrap items-center gap-3 rounded-ds-md border border-[var(--color-border-card)] bg-[var(--color-surface-subtle)] p-3">
          <label className="flex items-center gap-2 text-xs font-medium text-[var(--color-label)]">
            <span>{t('dateFilters.from')}</span>
            <Input
              type="date"
              value={filters.startDate}
              onChange={(e) => onUpdateFilters({ startDate: e.target.value })}
              className="h-8 w-auto"
            />
          </label>
          <label className="flex items-center gap-2 text-xs font-medium text-[var(--color-label)]">
            <span>{t('dateFilters.to')}</span>
            <Input
              type="date"
              value={filters.endDate}
              onChange={(e) => onUpdateFilters({ endDate: e.target.value })}
              className="h-8 w-auto"
            />
          </label>
        </div>
      ) : null}

      <div className="flex flex-col gap-2.5 md:flex-row md:items-center">
        <SearchInput
          value={filters.search}
          onChange={(e) => onUpdateFilters({ search: e.target.value })}
          placeholder={t('filters.searchPlaceholder')}
          aria-label={t('filters.searchPlaceholder')}
          wrapperClassName="w-full md:max-w-xs"
        />

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 md:flex md:flex-wrap md:items-center">
          <Select
            value={filters.source}
            onValueChange={(value) => onUpdateFilters({ source: value as OrderSource | 'all' })}
          >
            <SelectTrigger className="w-full md:w-40" aria-label={t('filters.source')}>
              <SelectValue placeholder={t('filters.source')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t('filters.allSources')}</SelectItem>
              {ORDER_SOURCES.map((source) => (
                <SelectItem key={source} value={source}>
                  {source === 'Telegram Bot' ? t('sources.telegramBot') : t('sources.manual')}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={filters.orderStatus}
            onValueChange={(value) =>
              onUpdateFilters({ orderStatus: value as OrderStatus | 'all' })
            }
          >
            <SelectTrigger className="w-full md:w-40" aria-label={t('filters.orderStatus')}>
              <SelectValue placeholder={t('filters.orderStatus')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t('filters.allStatuses')}</SelectItem>
              {ORDER_STATUSES.map((status) => (
                <SelectItem key={status} value={status}>
                  {t(`statuses.${status}`)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={filters.paymentStatus}
            onValueChange={(value) =>
              onUpdateFilters({ paymentStatus: value as PaymentStatus | 'all' })
            }
          >
            <SelectTrigger className="w-full md:w-40" aria-label={t('filters.paymentStatus')}>
              <SelectValue placeholder={t('filters.paymentStatus')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t('filters.allPaymentStatuses')}</SelectItem>
              {PAYMENT_STATUSES.map((paymentStatus) => (
                <SelectItem key={paymentStatus} value={paymentStatus}>
                  {t(`paymentStatuses.${paymentStatus}`)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {hasActiveFilters ? (
            <Button type="button" variant="ghost" size="sm" onClick={onClearFilters}>
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              {t('filters.clear')}
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  )
}
