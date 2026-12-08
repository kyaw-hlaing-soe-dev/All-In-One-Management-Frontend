import { Component, type ErrorInfo, type ReactNode } from 'react'
import { ErrorState } from '@/shared/components/feedback/error-state'

interface ErrorBoundaryState {
  hasError: boolean
}

export class ErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Unhandled application error:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="flex min-h-dvh items-center justify-center bg-[var(--color-surface-subtle)] p-6">
          <ErrorState
            className="w-full max-w-md"
            onRetry={() => {
              this.setState({ hasError: false })
            }}
          />
        </main>
      )
    }

    return this.props.children
  }
}
