import type { z } from 'zod'
import type {
  jobSchema,
  reportSchema,
  requestSchema,
  librarySchema,
} from '../schemas/analysis.schema'
export type AnalysisRequest = z.infer<typeof requestSchema>
export type AnalysisJob = z.infer<typeof jobSchema>
export type AnalysisReport = z.infer<typeof reportSchema>
export type ResearchVideo = AnalysisReport['videos'][number]
export type VideoMetrics = ResearchVideo['metrics']
export type ContentTrend = AnalysisReport['trends'][number]
export type CustomerInsight = AnalysisReport['customers'][number]
export type CompetitorInsight = AnalysisReport['competitors'][number]
export type MarketingRecommendation = AnalysisReport['recommendations'][number]
export type EvidenceReference = MarketingRecommendation['evidence'][number]
export type ResearchLimitations = AnalysisReport['limitations']
export type Library = z.infer<typeof librarySchema>
export type Copy = AnalysisReport['summary']
export type ShopDefaults = { category?: AnalysisRequest['category']; products?: string[] }
export type PlannerReport = Pick<
  AnalysisReport,
  | 'businessId'
  | 'id'
  | 'createdAt'
  | 'request'
  | 'summary'
  | 'recommendations'
  | 'videos'
  | 'limitations'
  | 'source'
>
