import type { ReactNode } from 'react'
import { ForbiddenPage } from '@/app/errors/forbidden-page'

interface AdminGuardProps {
  isAdmin?: boolean
  children: ReactNode
}

export function AdminGuard({ isAdmin = false, children }: AdminGuardProps) {
  if (!isAdmin) {
    return <ForbiddenPage />
  }

  return <>{children}</>
}
