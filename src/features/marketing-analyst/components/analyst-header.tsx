import type { ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router'
import { ArrowLeft, Bookmark, History, House } from 'lucide-react'
import { PageHeader } from '@/shared/components/common/page-header'
import { Button } from '@/shared/components/ui/button'
import { analystApi } from '../api/marketing-analyst.api'
import { useCopy } from '../hooks/use-analyst'

const links = [
  ['home', 'homeLink', 'homeLink', House],
  ['history', 'history', 'historyShort', History],
  ['saved', 'bookmarks', 'savedShort', Bookmark],
] as const
export function AnalystHeader({ menuButton }: { menuButton?: ReactNode }) {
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
      menuButton={menuButton}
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
            <nav
              className="flex min-w-0 flex-1 items-center justify-between gap-1 @3xl:flex-none"
              aria-label={t('name')}
            >
              {links.map(([key, label, short, Icon]) => (
                <Button
                  className="rounded-ds-sm px-1 text-caption text-muted-text aria-[current=page]:bg-brand-soft aria-[current=page]:font-semibold aria-[current=page]:text-brand @md:px-2 @3xl:px-3 @3xl:text-sm"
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
                    <Icon size={16} className="hidden @md:block" />
                    {t(short)}
                  </Link>
                </Button>
              ))}
            </nav>
          )}
          {analystApi.mode === 'demo' && (
            <details className="relative shrink-0">
              <summary className="min-h-control content-center cursor-pointer rounded-ds-sm px-1 py-1 text-caption text-muted-text">
                <span className="hidden @3xl:inline">{t('demo')}</span>
                <span className="@3xl:hidden">{t('label')}</span>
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
