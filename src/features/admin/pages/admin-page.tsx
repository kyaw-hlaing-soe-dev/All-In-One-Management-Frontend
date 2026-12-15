import { seed } from '../mocks/data'
import { useEffect } from 'react'
import { useParams } from 'react-router'
import { LoadingState } from '@/shared/components/feedback/loading-state'
import { ErrorState } from '@/shared/components/feedback/error-state'
import { AdminContext, useAdmin, useAdminQuery, useCopy } from '../hooks/use-admin'
import { Overview } from './overview'
import { Detail, Directory } from './directory'
import { Administrators, Reset, Settings } from './management'
import { Usage } from './usage'
import { Activity } from './activity'
function Content() {
  const resetId = useAdmin().data.logs.find((l) => l.action === 'reset')?.id
  const { section, id } = useParams()
  switch (section) {
    case 'businesses':
    case 'users':
      return id ? <Detail users={section === 'users'} /> : <Directory users={section === 'users'} />
    case 'administrators':
      return <Administrators />
    case 'ai-usage':
      return <Usage />
    case 'ai-limits':
      return <Usage limits />
    case 'activity-logs':
      return <Activity />
    case 'settings':
      return <Settings key={resetId} />
    default:
      return <Overview />
  }
}
export function AdminPage() {
  const { query, mutation } = useAdminQuery()
  const { t } = useCopy()
  const { reset, isSuccess, submittedAt } = mutation
  useEffect(() => {
    if (isSuccess) {
      const timer = setTimeout(reset, 2300)
      return () => clearTimeout(timer)
    }
  }, [isSuccess, submittedAt, reset])
  if (query.isPending) return <LoadingState label={t('loading')} />
  const error = mutation.isError
    ? t(
        ['self', 'required', 'stale'].includes(mutation.error.message)
          ? mutation.error.message
          : 'write',
      )
    : ''
  return (
    <AdminContext.Provider
      value={{
        data: query.data ?? seed(),
        busy: mutation.isPending,
        dismissError: () => {
          if (mutation.isError) reset()
        },
        error,
        save: (command, done) => mutation.mutate(command, { onSuccess: () => done?.() }),
      }}
    >
      {query.data ? (
        <Content />
      ) : (
        <div className="space-y-4">
          <ErrorState
            title={t('unavailable')}
            description={t('storage')}
            retryLabel={t('retry')}
            onRetry={() => void query.refetch()}
          />
          <Reset />
        </div>
      )}
      {error && mutation.variables?.type === 'settings' && (
        <p role="alert" className="text-danger">
          {error}
        </p>
      )}
      {isSuccess && (
        <div
          role="status"
          className="fixed right-4 bottom-4 z-50 rounded-ds-md border bg-surface px-4 py-3 shadow-panel"
        >
          {t('saved')}
        </div>
      )}
    </AdminContext.Provider>
  )
}
