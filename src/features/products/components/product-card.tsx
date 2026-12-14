import { useTranslation } from 'react-i18next'
import { Badge } from '@/shared/components/ui/badge'
import { Button } from '@/shared/components/ui/button'
import { WorkspaceCard } from '@/shared/components/common/workspace-card'
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
  DialogDescription,
} from '@/shared/components/ui/dialog'
import type { Product } from '../types/inventory.types'
import type { balances } from '../utils/demo-inventory'
import { VariantEditor } from './variant-editor'
import type { Update } from './product-form'
import { Barcode } from './barcode'

export type Row = Product & ReturnType<typeof balances>
export type ItemProps = { row: Row; update: Update }
export function Identity({ row }: { row: Row }) {
  return (
    <div className="break-words">
      <strong>{row.name}</strong>
      <div className="type-secondary">
        {[row.sku, row.size, row.color].filter(Boolean).join(' · ')}
      </div>
    </div>
  )
}
export function Status({ row }: { row: Row }) {
  const { t } = useTranslation('products')
  return row.free === 0 ? (
    <Badge variant="danger">{t('out')}</Badge>
  ) : row.free <= row.reorder ? (
    <Badge variant="warning">{t('low')}</Badge>
  ) : (
    <Badge variant="success">{t('healthy')}</Badge>
  )
}
export function Details({ row, update }: ItemProps) {
  const { t } = useTranslation('products')
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" aria-label={t('details') + ' ' + row.sku}>
          {t('details')}
        </Button>
      </DialogTrigger>
      <DialogContent className="break-words" closeLabel={t('close')}>
        <DialogTitle>
          {row.name} · {row.sku}
        </DialogTitle>
        <DialogDescription>
          {[row.category, row.size, row.color, row.policy].filter(Boolean).join(' · ')}
        </DialogDescription>
        <Barcode code={row.barcode} />
        <p>
          {t('pack')} · {row.pack} / {t('reorder')} · {row.reorder}
        </p>
        <h3 className="type-card">{t('lots')}</h3>
        {!row.lots.length && <p>{t('none')}</p>}
        {row.lots.map((l) => (
          <div key={l.id} className="border-t border-border-card pt-2">
            <strong>
              {l.location} · {l.batch} {l.serial}
            </strong>
            {l.expiry && (
              <p>
                {t('expiry')} · {l.expiry}{' '}
                {l.expired && <Badge variant="danger">{t('expired')}</Badge>}
              </p>
            )}
            <p className="type-secondary">
              {t('hand')} {l.units} · {t('held')} {l.held} · {t('free')} {l.free}
            </p>
          </div>
        ))}
        <VariantEditor product={row} update={update} />
      </DialogContent>
    </Dialog>
  )
}
export function ProductCard({ row, update }: ItemProps) {
  const { t } = useTranslation('products')
  return (
    <WorkspaceCard contentClassName="flex flex-col gap-3">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <Identity row={row} />
        <Status row={row} />
      </div>
      <dl className="grid grid-cols-3 gap-2">
        {(['hand', 'held', 'free'] as const).map((k) => (
          <div key={k}>
            <dt className="type-secondary">{t(k)}</dt>
            <dd className="type-card">{row[k]}</dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="break-all">{row.category}</span>
        <Details row={row} update={update} />
      </div>
    </WorkspaceCard>
  )
}
