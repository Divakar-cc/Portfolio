import { create } from 'zustand'

const getInitial = () => {
  try {
    const stored = localStorage.getItem('theme')
    if (stored === 'light' || stored === 'dark') return stored
  } catch {}
  return window.matchMedia('(prefers-color-scheme: light)').matches
    ? 'light'
    : 'dark'
}

export const useThemeStore = create((set) => ({
  theme: getInitial(),
  setTheme: (theme) => {
    set({ theme })
    try {
      localStorage.setItem('theme', theme)
    } catch {}
    document.documentElement.setAttribute('data-theme', theme)
  },
  toggleTheme: () =>
    set((state) => {
      const next = state.theme === 'dark' ? 'light' : 'dark'
      try {
        localStorage.setItem('theme', next)
      } catch {}
      document.documentElement.setAttribute('data-theme', next)
      return { theme: next }
    }),
}))
