import { createContext, useContext } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useSearchParams } from 'react-router'
import { useTranslation } from 'react-i18next'
import { service } from '../services/admin.service'
import type { AdminData, Change } from '../types/admin'
const queryKey = ['admin', 'demo', 'v1'] as const
export function useAdminQuery() {
  const client = useQueryClient()
  const query = useQuery({ queryKey, queryFn: service.read, retry: false })
  const mutation = useMutation({
    mutationFn: service.change,
    onSuccess: (data) => client.setQueryData(queryKey, data),
  })
  return { query, mutation }
}
export const AdminContext = createContext<{
  data: AdminData
  save: (c: Change, done?: () => void) => void
  busy: boolean
  dismissError: () => void
  error: string
} | null>(null)
export function useAdmin() {
  const value = useContext(AdminContext)
  if (!value) throw Error('Missing admin context')
  return value
}
export function useCopy() {
  const { t, i18n } = useTranslation('admin')
  return { t, lang: i18n.language === 'my' ? ('my' as const) : ('en' as const) }
}
export function useFilters() {
  const [params, setParams] = useSearchParams()
  const get = (key: string) => params.get(key) ?? ''
  function set(key: string, value: string) {
    const next = new URLSearchParams(params)
    if (key !== 'page') next.delete('page')
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }
  return {
    get,
    set,
    clear: () => setParams({}, { replace: true }),
    q: get('q').trim().toLowerCase(),
  }
}
export const base = '/admin/demo'
