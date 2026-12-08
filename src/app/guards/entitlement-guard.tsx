import type { ReactNode } from 'react'
import { ForbiddenPage } from '@/app/errors/forbidden-page'

interface EntitlementGuardProps {
  allowed?: boolean
  children: ReactNode
}

export function EntitlementGuard({ allowed = true, children }: EntitlementGuardProps) {
  if (!allowed) {
    return <ForbiddenPage />
  }

  return <>{children}</>
}
