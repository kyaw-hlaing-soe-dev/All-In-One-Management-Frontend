import { useTranslation } from 'react-i18next'
import { Badge } from '@/shared/components/ui/badge'
import { Button } from '@/shared/components/ui/button'
import { EmptyState } from '@/shared/components/feedback/empty-state'
import { WorkspaceCard } from '@/shared/components/common/workspace-card'
import { ProductForm, type Update } from './product-form'
import type { Inventory } from '../types/inventory.types'
import {
  addSupplier,
  authorize,
  fulfill,
  order,
  receive,
  reserve,
  resolveReturn,
  returnable,
  today,
} from '../utils/demo-inventory'

type Props = { data: Inventory; update: Update }
const ROW =
  'flex flex-wrap items-center justify-between gap-3 border-t border-border-card py-4 break-all'
const UNITS = { key: 'units', min: 1 }

export function Suppliers({ data, update }: Props) {
  const { t } = useTranslation('products')
  return (
    <WorkspaceCard>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="type-section">{t('suppliers')}</h2>
        <ProductForm
          action="addSupplier"
          primary
          update={update}
          fields={[{ key: 'supplier' }, { key: 'lead', min: 0 }, { key: 'moq', min: 1 }]}
          apply={(d, v) =>
            addSupplier(d, { name: v.supplier, lead: Number(v.lead), moq: Number(v.moq) })
          }
        />
      </div>
      {data.suppliers.map((s) => (
        <div key={s.name} className={ROW}>
          <strong>{s.name}</strong>
          <p>
            {t('lead')} · {s.lead} / {t('moq')} · {s.moq}
          </p>
        </div>
      ))}
    </WorkspaceCard>
  )
}

function StockForm({ data, update, purchasing }: Props & { purchasing: boolean }) {
  const { t } = useTranslation('products')
  return (
    <ProductForm
      primary
      action={purchasing ? 'newPO' : 'newSale'}
      update={update}
      fields={[
        ...(purchasing
          ? [
              {
                key: 'supplier',
                options: data.suppliers.map((s) => s.name),
                labels: data.suppliers.map((s) => s.name + ' · MOQ ' + s.moq),
              },
            ]
          : []),
        {
          key: 'sku',
          options: data.products.map((p) => p.sku),
          labels: data.products.map(
            (p) => p.sku + ' · ' + p.name + ' × ' + p.pack + '/' + t('box'),
          ),
        },
        { key: 'location', options: data.locations },
        { key: 'quantity', min: 1 },
        { key: 'uom', options: ['unit', 'box'], labels: [t('unit'), t('box')] },
      ]}
      apply={(d, v) => {
        const units =
          Number(v.quantity) * (v.uom === 'box' ? d.products.find((p) => p.sku === v.sku)!.pack : 1)
        if (purchasing) order(d, { supplier: v.supplier, sku: v.sku, location: v.location, units })
        else reserve(d, v.sku, v.location, units, today())
      }}
    />
  )
}

export function Purchases({ data, update }: Props) {
  const { t } = useTranslation('products')
  return (
    <WorkspaceCard>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="type-section">{t('purchases')}</h2>
        <StockForm purchasing data={data} update={update} />
      </div>
      {!data.purchases.length && <EmptyState title={t('noPO')} />}
      {data.purchases
        .map((p, id) => {
          const remaining = p.units - p.received
          return (
            <div key={id} className={ROW}>
              <div>
                <strong>
                  PO-{id + 1} · {p.supplier}
                </strong>
                <p>
                  {p.sku} · {p.location}
                </p>
                <p>
                  {t('received')} {p.received} / {p.units}
                </p>
              </div>
              <Badge>
                {t(
                  p.cancelled
                    ? 'cancelled'
                    : !remaining
                      ? 'received'
                      : p.received
                        ? 'partial'
                        : 'ordered',
                )}
              </Badge>
              {!p.cancelled && remaining > 0 && (
                <div className="flex flex-wrap gap-2">
                  <ProductForm
                    action="receive"
                    update={update}
                    fields={[
                      { ...UNITS, initial: String(remaining) },
                      { key: 'batch' },
                      { key: 'serial', optional: true },
                      { key: 'expiry', optional: true },
                    ]}
                    apply={(d, v) =>
                      receive(d, id, {
                        units: Number(v.units),
                        batch: v.batch,
                        serial: v.serial,
                        expiry: v.expiry,
                      })
                    }
                  >
                    <p>
                      PO-{id + 1} · {p.sku} · {p.location}
                    </p>
                  </ProductForm>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() =>
                      update((d) => {
                        d.purchases[id].cancelled = true
                      })
                    }
                  >
                    {t('cancel')}
                  </Button>
                </div>
              )}
            </div>
          )
        })
        .reverse()}
    </WorkspaceCard>
  )
}

export function Sales({ data, update }: Props) {
  const { t } = useTranslation('products')
  return (
    <WorkspaceCard>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="type-section">{t('sales')}</h2>
        <StockForm purchasing={false} data={data} update={update} />
      </div>
      {data.sales
        .map((s, id) => (
          <section
            key={id}
            className="flex flex-col gap-3 border-t border-border-card py-4 break-all"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="type-card">
                SO-{id + 1} · {s.sku} · {s.location}
              </h3>
              <Badge>{t(s.status)}</Badge>
            </div>
            <p className="type-secondary">{t('pickList')}</p>
            {s.picks.map((p) => {
              const lot = data.lots[p.lot]
              const left = returnable(data, id, p)
              return (
                <div key={p.lot} className="flex flex-wrap items-center justify-between gap-2">
                  <span>
                    {lot.batch} {lot.serial} {lot.expiry} × {p.units}
                  </span>
                  {s.status === 'sold' && left > 0 && (
                    <ProductForm
                      action="rma"
                      update={update}
                      fields={[{ ...UNITS, initial: String(left) }, { key: 'reason' }]}
                      apply={(d, v) => authorize(d, id, p.lot, Number(v.units), v.reason)}
                    >
                      <p>
                        SO-{id + 1} · {s.sku} · {lot.batch} {lot.serial}
                      </p>
                    </ProductForm>
                  )}
                </div>
              )
            })}
            {(s.status === 'reserved' || s.status === 'packed') && (
              <div className="flex flex-wrap gap-2">
                <Button
                  size="sm"
                  onClick={() =>
                    update((d) =>
                      fulfill(d, id, s.status === 'reserved' ? 'pack' : 'sell', today()),
                    )
                  }
                >
                  {t(s.status === 'reserved' ? 'packSale' : 'sell')}
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => update((d) => fulfill(d, id, 'cancel', today()))}
                >
                  {t('cancel')}
                </Button>
              </div>
            )}
          </section>
        ))
        .reverse()}
    </WorkspaceCard>
  )
}

export function Returns({ data, update }: Props) {
  const { t } = useTranslation('products')
  return (
    <WorkspaceCard>
      <h2 className="type-section mb-4">{t('returns')}</h2>
      {!data.returns.length && <EmptyState title={t('noReturns')} description={t('returnHint')} />}
      {data.returns
        .map((r, id) => {
          const lot = data.lots[r.lot]
          return (
            <div className={ROW} key={id}>
              <div>
                <strong>
                  RMA-{id + 1} · SO-{r.sale + 1} · {lot.sku} × {r.units}
                </strong>
                <p>
                  {lot.location} · {lot.batch} {lot.serial}
                </p>
                <p className="type-secondary">{r.reason}</p>
              </div>
              <Badge>{t(r.status)}</Badge>
              {r.status === 'pending' && (
                <div className="flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    onClick={() => update((d) => resolveReturn(d, id, true, today()))}
                  >
                    {t('restock')}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => update((d) => resolveReturn(d, id, false, today()))}
                  >
                    {t('writeOff')}
                  </Button>
                </div>
              )}
            </div>
          )
        })
        .reverse()}
    </WorkspaceCard>
  )
}
