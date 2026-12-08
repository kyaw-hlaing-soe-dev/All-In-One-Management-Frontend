import { QueryClient } from '@tanstack/react-query'
import { isApiError } from './api-error'

const NON_RETRYABLE_STATUSES = new Set([400, 401, 403, 404, 409, 422])

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      gcTime: 5 * 60_000,
      refetchOnWindowFocus: false,
      retry: (failureCount, error) => {
        if (isApiError(error) && NON_RETRYABLE_STATUSES.has(error.status)) {
          return false
        }
        return failureCount < 2
      },
    },
    mutations: {
      retry: false,
    },
  },
})

/** Cancel in-flight tenant queries and remove cached business data when switching tenants. */
export async function clearTenantQueries(businessId?: string): Promise<void> {
  if (businessId) {
    await queryClient.cancelQueries({ queryKey: ['businesses', businessId] })
    queryClient.removeQueries({ queryKey: ['businesses', businessId] })
    return
  }

  await queryClient.cancelQueries({ queryKey: ['businesses'] })
  queryClient.removeQueries({ queryKey: ['businesses'] })
}

/** Clear all cached queries upon logout or session revocation. */
export async function clearSessionQueries(): Promise<void> {
  await queryClient.cancelQueries()
  queryClient.clear()
}
