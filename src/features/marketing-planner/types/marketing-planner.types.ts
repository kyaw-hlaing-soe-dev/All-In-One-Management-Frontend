export type MarketingGoal =
  'increase-sales' | 'promote-new-product' | 'clear-old-stock' | 'increase-brand-awareness'

export type MarketingPlatform = 'tiktok' | 'facebook' | 'both'
export type ContentPlatform = Exclude<MarketingPlatform, 'both'>
export type MarketingPlanStatus = 'draft' | 'scheduled'
export type MarketingContentStatus = 'proposed' | 'scheduled' | 'posted'
export type LocalizedCopy = Record<'en' | 'my', string>

export interface MarketingProduct {
  id: string
  name: LocalizedCopy
}

export interface MarketingContent {
  id: string
  platform: ContentPlatform
  idea: LocalizedCopy
  contentType: LocalizedCopy
  whyThisPost: LocalizedCopy
  creationSteps: LocalizedCopy[]
  suggestedStructure: LocalizedCopy[]
  practicalTips: LocalizedCopy[]
  caption: LocalizedCopy
  hashtags: string[]
  callToAction: LocalizedCopy
  scheduledAt: string
  status: MarketingContentStatus
}

export interface MarketingPlan {
  id: string
  businessId: string
  generation: number
  name: LocalizedCopy
  status: MarketingPlanStatus
  goal: MarketingGoal
  productId: string
  productName: LocalizedCopy
  platform: MarketingPlatform
  durationDays: 7 | 14 | 30
  strategy: LocalizedCopy
  targetAudience: LocalizedCopy
  recommendedContentTypes: LocalizedCopy[]
  content: MarketingContent[]
  createdAt: string
}

export type MarketingPlanSummary = MarketingPlan

export interface MarketingPlanRequest {
  goal: MarketingGoal
  productId: string
  platform: MarketingPlatform
  durationDays: 7 | 14 | 30
}
