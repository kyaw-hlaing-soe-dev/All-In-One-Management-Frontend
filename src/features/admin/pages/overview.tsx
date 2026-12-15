import { since, totals } from '../services/metrics'
import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import { base, useAdmin, useCopy, useFilters } from '../hooks/use-admin'
import { Metrics, Period } from '../components/controls'
import { service } from '../services/admin.service'
import { day } from '../mocks/data'
import { Activity } from './activity'
import { Directory } from './directory'
import type { AdminOverview } from '../types/admin'
export function Overview() {
  const { data } = useAdmin()
  const { t } = useCopy()
  const { get } = useFilters()
  const start = since(get('period'))
  const shops = data.shops.filter((s) => day(s.joined) >= start)
  const stats: AdminOverview = {
    businesses: shops.length,
    users: data.users.filter((u) => u.active && day(u.last) >= start).length,
    requests: totals(service.usage(data).filter((r) => r.day >= start)).requests,
    suspended: data.shops.filter((s) => !s.active).length,
  }
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="type-subsection">
          {t('summary')}
          <span className="block type-secondary">
            {t('businesses')} · {data.shops.length} · {t('users')} · {data.users.length}
          </span>
        </h2>
        <Period />
      </div>
      <Metrics
        items={[
          ['joinedShops', stats.businesses],
          ['activeUsers', stats.users],
          ['requests', stats.requests],
          ['suspended', stats.suspended],
        ]}
      />
      {(['businesses', 'activity-logs'] as const).map((k) => (
        <section key={k} className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="type-subsection">
              {t(k === 'businesses' ? 'recent' : 'activity-logs')}
            </h2>
            <Link
              to={base + '/' + k}
              className="inline-flex shrink-0 items-center gap-1 text-sm font-medium hover:underline"
            >
              {t('viewAll')}
              <ArrowUpRight size={15} />
            </Link>
          </div>
          {k === 'businesses' ? <Directory recent /> : <Activity recent />}
        </section>
      ))}
    </div>
  )
}
