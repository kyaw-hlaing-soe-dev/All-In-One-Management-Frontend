import type { AnalysisService } from './analysis.service'
import type { AnalysisRequest, Library } from '../types/analysis.types'
import { makeReport } from '../mocks/analysis.mock'
import { librarySchema, titleSchema } from '../schemas/analysis.schema'

const jobs = new Map<string, { businessId: string; request: AnalysisRequest; started: number }>()
const key = (businessId: string) => 'ordexa:demo:analyst:v1:' + businessId
function read(businessId: string): Library {
  const raw = localStorage.getItem(key(businessId))
  const library = raw === null ? { reports: [], saved: [] } : librarySchema.parse(JSON.parse(raw))
  if ([...library.reports, ...library.saved].some((row) => row.businessId !== businessId))
    throw new Error('Invalid workspace')
  return library
}
export const mockService: AnalysisService = {
  mode: 'demo',
  async start(businessId, request) {
    const id = crypto.randomUUID()
    // Bound abandoned demo jobs if the owner navigates away while polling.
    for (const [jobId, job] of jobs) {
      if (Date.now() - job.started > 300_000) jobs.delete(jobId)
    }
    jobs.set(id, { businessId, request, started: Date.now() })
    return { id, businessId, status: 'PENDING', step: 0 }
  },
  async poll(businessId, id, signal) {
    signal.throwIfAborted()
    const job = jobs.get(id)
    if (!job || job.businessId !== businessId) return { id, businessId, status: 'FAILED', step: 0 }
    const elapsed = Date.now() - job.started
    const step = Math.min(4, Math.max(0, Math.floor(elapsed / 500)))
    if (elapsed < 2500)
      return { id, businessId, status: step < 2 ? 'RESEARCHING' : 'ANALYZING', step }
    jobs.delete(id)
    return {
      id,
      businessId,
      status: 'COMPLETED',
      step,
      report: makeReport(businessId, id, job.request, new Date(job.started).toISOString()),
    }
  },
  async library(businessId) {
    return read(businessId)
  },
  async change(businessId, change) {
    const lib = read(businessId)
    switch (change.type) {
      case 'save':
        if (change.report.businessId !== businessId || change.report.source !== 'demo')
          throw new Error('Invalid demo report')
        if (!lib.reports.some((r) => r.id === change.report.id)) lib.reports.unshift(change.report)
        break
      case 'delete':
        lib.reports = lib.reports.filter((r) => r.id !== change.id)
        break
      case 'rename': {
        const report = lib.reports.find((r) => r.id === change.id)
        if (!report) throw new Error('Missing report')
        report.title = titleSchema.parse(change.title)
        break
      }
      case 'bookmark':
        lib.saved = lib.saved.filter(
          (s) => s.reportId !== change.id || s.video.id !== change.video.id,
        )
        if (change.saved)
          lib.saved.unshift({ reportId: change.id, businessId, video: change.video })
    }
    localStorage.setItem(key(businessId), JSON.stringify(librarySchema.parse(lib)))
    return lib
  },
}
