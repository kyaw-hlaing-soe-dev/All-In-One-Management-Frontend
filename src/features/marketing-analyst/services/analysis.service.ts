import type {
  AnalysisJob,
  AnalysisReport,
  AnalysisRequest,
  Library,
  ResearchVideo,
} from '../types/analysis.types'
export type Change =
  | { type: 'save'; report: AnalysisReport }
  | { type: 'rename'; id: string; title: string }
  | { type: 'delete'; id: string }
  | { type: 'bookmark'; id: string; video: ResearchVideo; saved: boolean }

// The NestJS adapter will use the shared client for /marketing-analyst/research
// and /reports. A library includes the saved video snapshots for this workspace.
export interface AnalysisService {
  mode: 'demo' | 'live'
  start(businessId: string, request: AnalysisRequest): Promise<AnalysisJob>
  poll(businessId: string, id: string, signal: AbortSignal): Promise<AnalysisJob>
  library(businessId: string): Promise<Library>
  change(businessId: string, change: Change): Promise<Library>
}
