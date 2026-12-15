export const APP_PATHS = {
  adminDemo: '/admin/demo',
  home: '/',
  login: '/login',
  register: '/register',
  onboarding: '/onboarding',
  demoDashboard: '/app/demo/dashboard',
  demoModule: (module: string) => `/app/demo/${module}`,
  appModule: (businessId: string, module: string) => `/app/${businessId}/${module}`,
} as const
