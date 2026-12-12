export const businessKeys = {
  all: ['businesses'] as const,
  detail: (businessId: string) => ['businesses', businessId] as const,
  settings: (businessId: string) => ['businesses', businessId, 'settings'] as const,
}
