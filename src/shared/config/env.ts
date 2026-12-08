export const env = {
  appName: import.meta.env.VITE_APP_NAME || 'All-In-One Business Management',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || '/api/v1',
} as const
