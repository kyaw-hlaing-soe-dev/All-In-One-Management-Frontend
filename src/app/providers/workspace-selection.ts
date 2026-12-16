import type { BusinessSummary } from '@/features/auth'

export function getBusinessForOrganization(
  businesses: BusinessSummary[],
  organizationSlug: string | null | undefined,
): BusinessSummary | undefined {
  if (!organizationSlug) return undefined
  return businesses.find((business) => business.slug === organizationSlug)
}
