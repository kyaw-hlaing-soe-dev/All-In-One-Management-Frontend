import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router'
import { LoadingState } from '@/shared/components/feedback/loading-state'
import { useAppSession } from '@/app/providers/session-context'
import { APP_PATHS } from '@/app/router/paths'

export function AuthGuard({ children }: { children: ReactNode }) {
  const { session, isLoading } = useAppSession()
  const location = useLocation()

  if (isLoading) {
    return <LoadingState />
  }

  if (!session) {
    return <Navigate to={APP_PATHS.login} state={{ from: location }} replace />
  }

  return <>{children}</>
}
