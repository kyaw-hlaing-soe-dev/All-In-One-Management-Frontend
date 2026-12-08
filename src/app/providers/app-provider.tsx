import type { ReactNode } from 'react'
import { TooltipProvider } from '@/shared/components/ui/tooltip'
import { ErrorBoundary } from '@/app/errors/error-boundary'
import { QueryProvider } from './query-provider'
import { SessionProvider } from './session-provider'
import { ThemeProvider } from './theme-provider'

export function AppProvider({ children }: { children: ReactNode }) {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <QueryProvider>
          <SessionProvider>
            <TooltipProvider>{children}</TooltipProvider>
          </SessionProvider>
        </QueryProvider>
      </ThemeProvider>
    </ErrorBoundary>
  )
}
