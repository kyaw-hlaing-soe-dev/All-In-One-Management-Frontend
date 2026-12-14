import { jobSchema, requestSchema, librarySchema } from '../schemas/analysis.schema'
import { mockService } from '../services/mock-analysis.service'
import type { AnalysisService } from '../services/analysis.service'

export function createAnalystApi(service: AnalysisService): AnalysisService {
  const scopedJob = (businessId: string, id?: string) =>
    jobSchema.refine((j) => j.businessId === businessId && (!id || j.id === id))
  const scopedLibrary = (businessId: string) =>
    librarySchema.refine((l) =>
      [...l.reports, ...l.saved].every((x) => x.businessId === businessId),
    )
  return {
    mode: service.mode,
    async start(b, request) {
      return scopedJob(b).parse(await service.start(b, requestSchema.parse(request)))
    },
    async poll(b, id, signal) {
      return scopedJob(b, id).parse(await service.poll(b, id, signal))
    },
    async library(b) {
      return scopedLibrary(b).parse(await service.library(b))
    },
    async change(b, c) {
      return scopedLibrary(b).parse(await service.change(b, c))
    },
  }
}
export const analystApi = createAnalystApi(mockService)
