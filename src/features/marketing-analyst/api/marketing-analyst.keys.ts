const scope = (businessId: string) => ['businesses', businessId, 'marketing-analyst'] as const
export const analystKeys = {
  library: (businessId: string) => [...scope(businessId), 'library'] as const,
  job: (businessId: string, id: string) => [...scope(businessId), 'research', id] as const,
}
