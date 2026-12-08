import type { ReactNode } from 'react'
import { useParams } from 'react-router'
import { ForbiddenPage } from '@/app/errors/forbidden-page'
import { useAppSession } from '@/app/providers/session-context'
import { appConfig } from '@/shared/config/app.config'

interface PermissionGuardProps {
  permission: string
  children: ReactNode
}

export function PermissionGuard({ permission, children }: PermissionGuardProps) {
  const { businessId } = useParams()
  const { session } = useAppSession()

  if (businessId === appConfig.demoBusinessId) {
    return <>{children}</>
  }

  const permissions = businessId ? (session?.capabilities[businessId] ?? []) : []
  if (!permissions.includes(permission)) {
    return <ForbiddenPage />
  }

  return <>{children}</>
}
