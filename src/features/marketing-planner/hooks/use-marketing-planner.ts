import { useCallback, useState } from 'react'
import {
  clearMarketingPlans,
  confirmMarketingSchedule,
  deleteMarketingPlan,
  loadMarketingPlans,
  markMarketingContentPosted,
  saveMarketingPlan,
  updateMarketingContent,
  updateMarketingPlan,
} from '../services/mock-marketing-planner.service'
import type { MarketingContent, MarketingPlan } from '../types/marketing-planner.types'

export function useMarketingPlanner(businessId: string) {
  const [snapshot, setSnapshot] = useState(() => ({
    businessId,
    plans: loadMarketingPlans(businessId),
  }))
  const currentSnapshot =
    snapshot.businessId === businessId
      ? snapshot
      : { businessId, plans: loadMarketingPlans(businessId) }

  const saveDraft = useCallback(
    (plan: MarketingPlan) => {
      const next = saveMarketingPlan(businessId, plan)
      setSnapshot({ businessId, plans: next })
      return next.find((item) => item.id === plan.id) ?? plan
    },
    [businessId],
  )

  const updatePlan = useCallback(
    (plan: MarketingPlan) => {
      const next = updateMarketingPlan(businessId, plan)
      setSnapshot({ businessId, plans: next })
      return next.find((item) => item.id === plan.id) ?? plan
    },
    [businessId],
  )

  const deletePlan = useCallback(
    (planId: string) => {
      const next = deleteMarketingPlan(businessId, planId)
      setSnapshot({ businessId, plans: next })
      return next
    },
    [businessId],
  )

  const clearPlans = useCallback(() => {
    const next = clearMarketingPlans(businessId)
    setSnapshot({ businessId, plans: next })
    return next
  }, [businessId])

  const confirmSchedule = useCallback(
    (plan: MarketingPlan) => {
      const next = confirmMarketingSchedule(businessId, plan)
      setSnapshot({ businessId, plans: next })
      return next.find((item) => item.id === plan.id) ?? plan
    },
    [businessId],
  )

  const updateContent = useCallback(
    (planId: string, contentId: string, update: Partial<MarketingContent>) => {
      const next = updateMarketingContent(businessId, planId, contentId, update)
      setSnapshot({ businessId, plans: next })
      return next
    },
    [businessId],
  )

  const markPosted = useCallback(
    (planId: string, contentId: string) => {
      const next = markMarketingContentPosted(businessId, planId, contentId)
      setSnapshot({ businessId, plans: next })
      return next
    },
    [businessId],
  )

  return {
    plans: currentSnapshot.plans,
    saveDraft,
    updatePlan,
    deletePlan,
    clearPlans,
    confirmSchedule,
    updateContent,
    markPosted,
  }
}
