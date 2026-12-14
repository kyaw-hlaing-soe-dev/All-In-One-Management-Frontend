import { useTranslation } from 'react-i18next'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createContext, useContext } from 'react'
import { analystApi } from '../api/marketing-analyst.api'
import { analystKeys } from '../api/marketing-analyst.keys'
import type { Change } from '../services/analysis.service'
import type { AnalysisRequest, Library } from '../types/analysis.types'

export function useCopy() {
  const { t, i18n } = useTranslation('analyst')
  return { t, lang: i18n.language === 'my' ? ('my' as const) : ('en' as const) }
}

export function useResearch(businessId: string) {
  const start = useMutation({
    mutationFn: (request: AnalysisRequest) => analystApi.start(businessId, request),
  })
  const id = start.data?.id ?? ''
  const poll = useQuery({
    queryKey: analystKeys.job(businessId, id),
    enabled: Boolean(id) && !start.isPending,
    queryFn: ({ signal }) => analystApi.poll(businessId, id, signal),
    retry: false,
    staleTime: Infinity,
    gcTime: 0,
    refetchInterval: ({ state }) =>
      state.error || state.data?.status === 'COMPLETED' || state.data?.status === 'FAILED'
        ? false
        : 500,
  })
  const job = poll.data ?? start.data
  return { start, job, failed: start.isError || poll.isError || job?.status === 'FAILED' }
}

export function useLibrary(businessId: string) {
  const client = useQueryClient()
  const queryKey = analystKeys.library(businessId)
  const query = useQuery({
    queryKey,
    queryFn: () => analystApi.library(businessId),
    retry: false,
    staleTime: 0,
  })
  const change = useMutation({
    mutationFn: (input: Change) => analystApi.change(businessId, input),
    onSuccess: (library) => client.setQueryData(queryKey, library),
  })
  return { query, change }
}
export const LibraryContext = createContext<{
  library: Library
  change: ReturnType<typeof useLibrary>['change']
} | null>(null)
export function useReports() {
  const context = useContext(LibraryContext)
  if (!context) throw new Error('Missing Analyst library')
  return context
}
