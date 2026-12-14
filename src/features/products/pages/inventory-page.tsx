import { useEffect, useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router'
import { Boxes, PackageCheck, PackageOpen, TriangleAlert } from 'lucide-react'
import { PageHeader } from '@/shared/components/common/page-header'
import { WorkspaceCard } from '@/shared/components/common/workspace-card'
import { Button } from '@/shared/components/ui/button'
import { EmptyState } from '@/shared/components/feedback/empty-state'
import { ProductFilters } from '../components/product-filters'
import { ProductForm, type Update } from '../components/product-form'
import { VariantEditor } from '../components/variant-editor'
import { ProductCard } from '../components/product-card'
import { ProductTable } from '../components/product-table'
import { Purchases, Sales, Suppliers, Returns } from '../components/operations'
import { balances, today } from '../utils/demo-inventory'
import { sample } from '../utils/sample'
import { cn } from '@/shared/lib/utils'

const PANELS = { purchases: Purchases, suppliers: Suppliers, sales: Sales, returns: Returns }
// Keep the public preview across route changes in this tab only.
let preview = sample()

export function InventoryPage({ title, menuButton }: { title: string; menuButton: ReactNode }) {
  const { t } = useTranslation('products')
  const [data, setData] = useState(() => preview)
  const [date, setDate] = useState(today)
  useEffect(() => {
    const timer = setInterval(() => setDate(today()), 30000)
    return () => clearInterval(timer)
  }, [])
  const [notice, setNotice] = useState('')
  const [params, setParams] = useSearchParams()
  function set(key: string, value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
    setNotice('')
  }
  const update: Update = (change) => {
    const draft = structuredClone(preview)
    try {
      change(draft)
    } catch (e) {
      const key = e instanceof Error ? e.message : 'invalid'
      setNotice(key)
      return key
    }
    preview = draft
    setData(draft)
    setNotice('saved')
    return undefined
  }
  const tab = params.get('tab') ?? 'catalog'
  const Panel = Object.hasOwn(PANELS, tab) ? PANELS[tab as keyof typeof PANELS] : null
  const categories = [...new Set(data.products.map((p) => p.category))]
  const location = params.get('location') ?? ''
  const category = params.get('category') ?? ''
  const status = params.get('status')
  const q = params.get('q')?.trim().toLowerCase() ?? ''
  const rows = data.products.map((p) => ({
    ...p,
    ...balances(data, p.sku, data.locations.includes(location) ? location : '', date),
  }))
  const filtered = rows.filter(
    (r) =>
      (!categories.includes(category) || r.category === category) &&
      [
        r.name,
        r.sku,
        r.barcode,
        r.size,
        r.color,
        ...r.lots.flatMap((l) => [l.batch, l.serial]),
      ].some((s) => s.toLowerCase().includes(q)) &&
      (status === 'low'
        ? r.free <= r.reorder
        : status === 'out'
          ? r.free === 0
          : status === 'healthy'
            ? r.free > r.reorder
            : true),
  )
  const cards = params.get('view') === 'cards'
  const metrics = [
    { key: 'hand', icon: Boxes, value: rows.reduce((n, r) => n + r.hand, 0) },
    { key: 'held', icon: PackageOpen, value: rows.reduce((n, r) => n + r.held, 0) },
    { key: 'free', icon: PackageCheck, value: rows.reduce((n, r) => n + r.free, 0) },
    { key: 'alerts', icon: TriangleAlert, value: rows.filter((r) => r.free <= r.reorder).length },
  ]
  return (
    <>
      <PageHeader
        title={title}
        menuButton={menuButton}
        actions={
          <>
            <ProductForm
              action="addLocation"
              fields={[{ key: 'location' }]}
              update={update}
              apply={(d, v) => {
                if (d.locations.some((l) => l.toLowerCase() === v.location.toLowerCase()))
                  throw new Error('duplicate')
                d.locations.push(v.location)
              }}
            />
            <VariantEditor update={update} />
          </>
        }
      />
      <div className="mx-auto flex max-w-6xl flex-col gap-4 p-panel md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="type-secondary">{t('demo')}</p>
          <span role="status" className={notice === 'saved' ? 'text-success' : 'text-danger'}>
            {notice ? t(notice) : ''}
          </span>
        </div>
        <nav className="flex flex-wrap gap-1" aria-label={title}>
          {['catalog', ...Object.keys(PANELS)].map((key) => {
            const active = Panel ? tab === key : key === 'catalog'
            return (
              <Button
                key={key}
                size="sm"
                variant={active ? 'default' : 'ghost'}
                aria-current={active ? 'page' : undefined}
                onClick={() => set('tab', key)}
              >
                {t(key)}
                {key === 'returns' && data.returns.some((r) => r.status === 'pending')
                  ? ' · ' + data.returns.filter((r) => r.status === 'pending').length
                  : ''}
              </Button>
            )
          })}
        </nav>
        {Panel ? (
          <Panel data={data} update={update} />
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {metrics.map(({ key, icon: Icon, value }) => (
                <WorkspaceCard
                  key={key}
                  contentClassName="flex h-full flex-col justify-between gap-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="type-secondary">{t(key)}</span>
                    <Icon
                      aria-hidden
                      className={cn(
                        'size-5 shrink-0',
                        key === 'alerts' && value > 0 && 'text-warning',
                      )}
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <strong className="text-2xl tabular-nums">{value}</strong>
                    {key === 'alerts' && (
                      <Button
                        variant="link"
                        size="sm"
                        onClick={() => {
                          const next = new URLSearchParams(params)
                          next.delete('category')
                          next.delete('q')
                          if (status === 'low') next.delete('status')
                          else next.set('status', 'low')
                          setParams(next)
                        }}
                      >
                        {t(status === 'low' ? 'clear' : 'review')}
                      </Button>
                    )}
                  </div>
                </WorkspaceCard>
              ))}
            </div>
            <WorkspaceCard contentClassName="flex flex-col gap-4">
              <ProductFilters
                params={params}
                set={set}
                categories={categories}
                locations={data.locations}
              />
              {!filtered.length ? (
                <EmptyState
                  title={t('noMatch')}
                  action={
                    <Button variant="outline" onClick={() => setParams({})}>
                      {t('clear')}
                    </Button>
                  }
                />
              ) : (
                <>
                  {!cards && (
                    <div className="hidden lg:block">
                      <ProductTable rows={filtered} update={update} />
                    </div>
                  )}
                  <div
                    className={cn(
                      'grid gap-3 md:grid-cols-2',
                      cards ? 'xl:grid-cols-3' : 'lg:hidden',
                    )}
                  >
                    {filtered.map((row) => (
                      <ProductCard key={row.sku} row={row} update={update} />
                    ))}
                  </div>
                </>
              )}
            </WorkspaceCard>
          </>
        )}
      </div>
    </>
  )
}
