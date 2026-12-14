import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface UiState {
  landingTheme: 'light' | 'dark'
  toggleLandingTheme: () => void
  sidebarCollapsed: boolean
  setSidebarCollapsed: (collapsed: boolean) => void
  toggleSidebar: () => void
}

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      landingTheme: 'dark',
      toggleLandingTheme: () =>
        set((state) => ({ landingTheme: state.landingTheme === 'dark' ? 'light' : 'dark' })),
      sidebarCollapsed: false,
      setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
      toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
    }),
    {
      name: 'all-in-one-appearance',
      partialize: ({ landingTheme }) => ({ landingTheme }),
    },
  ),
)
