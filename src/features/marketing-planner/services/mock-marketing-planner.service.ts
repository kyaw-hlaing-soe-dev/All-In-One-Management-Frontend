import {
  addMissingMarketingContentGuidance,
  makeSeedMarketingPlans,
} from '../mocks/marketing-plans.mock'
import { marketingPlansSchema } from '../schemas/marketing-planner.schema'
import type { MarketingContent, MarketingPlan } from '../types/marketing-planner.types'

const storagePrefix = 'ordexa:demo:marketing-planner:v1:'
const memoryStorage = new Map<string, MarketingPlan[]>()

function storageKey(businessId: string) {
  return `${storagePrefix}${businessId}`
}

function copyPlans(plans: MarketingPlan[]) {
  return JSON.parse(JSON.stringify(plans)) as MarketingPlan[]
}

function persist(businessId: string, plans: MarketingPlan[]) {
  const safePlans = marketingPlansSchema.parse(plans)
  memoryStorage.set(businessId, copyPlans(safePlans))
  try {
    window.localStorage.setItem(storageKey(businessId), JSON.stringify(safePlans))
  } catch {
    // Keep the demo usable for this session when browser storage is unavailable.
  }
  return copyPlans(safePlans)
}

export function loadMarketingPlans(businessId: string): MarketingPlan[] {
  try {
    const saved = window.localStorage.getItem(storageKey(businessId))
    if (saved === null) {
      return makeSeedMarketingPlans(businessId)
    }
    const plans = marketingPlansSchema
      .parse(JSON.parse(saved))
      .map(addMissingMarketingContentGuidance)
    if (plans.every((plan) => plan.businessId === businessId)) {
      memoryStorage.set(businessId, copyPlans(plans))
      return plans
    }
  } catch {
    // Invalid or unavailable browser storage falls back to the local demo state.
  }

  const plans = memoryStorage.get(businessId) ?? makeSeedMarketingPlans(businessId)
  memoryStorage.set(businessId, copyPlans(plans))
  return copyPlans(plans)
}

export function saveMarketingPlan(businessId: string, plan: MarketingPlan) {
  if (plan.businessId !== businessId) throw new Error('Marketing plan belongs to another business')
  const savedPlan: MarketingPlan = {
    ...plan,
    status: 'draft',
    content: plan.content.map((item) => ({ ...item, status: 'proposed' })),
  }
  const plans = loadMarketingPlans(businessId)
  const index = plans.findIndex((item) => item.id === savedPlan.id)
  if (index < 0) plans.unshift(savedPlan)
  else plans[index] = savedPlan
  return persist(businessId, plans)
}

export function updateMarketingPlan(businessId: string, plan: MarketingPlan) {
  if (plan.businessId !== businessId) throw new Error('Marketing plan belongs to another business')
  const plans = loadMarketingPlans(businessId)
  const index = plans.findIndex((item) => item.id === plan.id)
  if (index < 0) throw new Error('Marketing plan could not be found')
  plans[index] = plan
  return persist(businessId, plans)
}

export function deleteMarketingPlan(businessId: string, planId: string) {
  const plans = loadMarketingPlans(businessId)
  return persist(
    businessId,
    plans.filter((plan) => plan.id !== planId),
  )
}

export function clearMarketingPlans(businessId: string) {
  return persist(businessId, [])
}

export function confirmMarketingSchedule(businessId: string, plan: MarketingPlan) {
  if (plan.businessId !== businessId) throw new Error('Marketing plan belongs to another business')
  const confirmed: MarketingPlan = {
    ...plan,
    status: 'scheduled',
    content: plan.content.map((item) => ({ ...item, status: 'scheduled' })),
  }
  return updateMarketingPlan(businessId, confirmed)
}

export function updateMarketingContent(
  businessId: string,
  planId: string,
  contentId: string,
  update: Partial<MarketingContent>,
) {
  const plans = loadMarketingPlans(businessId)
  const plan = plans.find((item) => item.id === planId)
  if (!plan || plan.status !== 'scheduled') throw new Error('Scheduled content could not be found')
  const contentIndex = plan.content.findIndex((item) => item.id === contentId)
  if (contentIndex < 0) throw new Error('Content item could not be found')
  plan.content[contentIndex] = { ...plan.content[contentIndex], ...update }
  return persist(businessId, plans)
}

export function markMarketingContentPosted(businessId: string, planId: string, contentId: string) {
  return updateMarketingContent(businessId, planId, contentId, { status: 'posted' })
}
