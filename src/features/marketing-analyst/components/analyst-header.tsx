import { Link, useSearchParams } from 'react-router'
import { ArrowLeft, Bookmark, History, House, Plus } from 'lucide-react'
import { PageHeader } from '@/shared/components/common/page-header'
import { Button } from '@/shared/components/ui/button'
import { analystApi } from '../api/marketing-analyst.api'
import { useCopy } from '../hooks/use-analyst'

const links = [
  ['home', 'homeLink', 'homeLink', House],
  ['history', 'history', 'historyShort', History],
  ['saved', 'bookmarks', 'savedShort', Bookmark],
] as const
export function AnalystHeader() {
  const { t } = useCopy()
  const [params] = useSearchParams()
  const requested = params.get('view')
  const focused = requested === 'new' && !params.has('report')
  const view = params.has('report')
    ? 'history'
    : requested === 'saved' || requested === 'history'
      ? requested
      : 'home'
  return (
    <PageHeader
      className="analyst-heading border-b pb-3"
      title={t(focused ? 'start' : 'name')}
      actions={
        <>
          {focused ? (
            <Button variant="ghost" asChild>
              <Link to="?view=home">
                <ArrowLeft size={16} />
                {t('back')}
              </Link>
            </Button>
          ) : (
            <nav className="flex flex-wrap items-center gap-1" aria-label={t('name')}>
              {links.map(([key, label, short, Icon]) => (
                <Button
                  className="analyst-nav-link text-muted-text aria-[current=page]:text-brand"
                  asChild
                  variant="ghost"
                  key={key}
                >
                  <Link
                    aria-label={t(label)}
                    title={t(label)}
                    aria-current={view === key ? 'page' : undefined}
                    to={'?view=' + key}
                  >
                    <Icon size={16} />
                    {t(short)}
                  </Link>
                </Button>
              ))}
              {!params.has('report') && view !== 'home' && (
                <Button asChild>
                  <Link to="?view=new">
                    <Plus size={16} />
                    {t('start')}
                  </Link>
                </Button>
              )}
            </nav>
          )}
          {analystApi.mode === 'demo' && (
            <details className="analyst-demo relative">
              <summary className="cursor-pointer rounded-ds-sm bg-warning/5 px-2 py-1 text-caption text-warning">
                {t('demo')}
              </summary>
              <p className="absolute right-0 z-10 mt-2 w-60 max-w-[90vw] rounded-ds-md border bg-surface p-3 shadow-panel">
                {t('demoNote')} {t('local')}
              </p>
            </details>
          )}
        </>
      }
    />
  )
}
