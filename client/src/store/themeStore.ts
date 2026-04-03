import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type Theme = 'dark' | 'light'

interface ThemeStore {
  theme: Theme
  toggleTheme: () => void
  setTheme: (theme: Theme) => void
}

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set) => ({
      theme: 'dark',
      toggleTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: 'theme-store',
    }
  )
)

export const themeConfig = {
  dark: {
    bg: '#0a0a0a',
    bgSecondary: '#1a1a1a',
    bgTertiary: '#2a2a2a',
    bgLight: '#303030',
    text: '#ffffff',
    textSecondary: '#d1d5db',
    textTertiary: '#9ca3af',
    border: '#404040',
    borderLight: '#525252',
    primary: '#3b82f6',
    primaryLight: '#60a5fa',
    secondary: '#a855f7',
    accent: '#ec4899',
    success: '#10b981',
    warning: '#f59e0b',
    gradient: 'from-blue-600 via-purple-600 to-pink-600',
  },
  light: {
    bg: '#ffffff',
    bgSecondary: '#f9fafb',
    bgTertiary: '#f3f4f6',
    bgLight: '#e5e7eb',
    text: '#000000',
    textSecondary: '#374151',
    textTertiary: '#6b7280',
    border: '#e5e7eb',
    borderLight: '#d1d5db',
    primary: '#2563eb',
    primaryLight: '#3b82f6',
    secondary: '#9333ea',
    accent: '#db2777',
    success: '#059669',
    warning: '#d97706',
    gradient: 'from-blue-500 via-purple-500 to-pink-500',
  },
}
