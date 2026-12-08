import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { isApiError } from '@/shared/api/api-error'
import { clearSessionQueries } from '@/shared/api/query-client'
import { authApi } from '../api/auth.api'
import { authKeys } from '../api/auth.keys'
import type { LoginRequest, RegisterRequest } from '../types/auth.types'

export function useSession(enabled = true) {
  return useQuery({
    queryKey: authKeys.session(),
    queryFn: authApi.getSession,
    enabled,
    retry: (failureCount, error) => {
      if (isApiError(error) && error.status === 401) {
        return false
      }
      return failureCount < 1
    },
  })
}

export function useLogin() {
  const client = useQueryClient()

  return useMutation({
    mutationFn: (payload: LoginRequest) => authApi.login(payload),
    onSuccess: (session) => {
      client.setQueryData(authKeys.session(), session)
    },
  })
}

export function useRegister() {
  const client = useQueryClient()

  return useMutation({
    mutationFn: (payload: RegisterRequest) => authApi.register(payload),
    onSuccess: (session) => {
      client.setQueryData(authKeys.session(), session)
    },
  })
}

export function useLogout() {
  return useMutation({
    mutationFn: authApi.logout,
    onSettled: async () => {
      await clearSessionQueries()
    },
  })
}
