import { useCallback, useEffect, useMemo, useState } from 'react'
import { ThemeContext } from './theme-context'

function getStoredTheme() {
  if (typeof window === 'undefined') return null
  try {
    const stored = window.localStorage.getItem('theme')
    return stored === 'light' || stored === 'dark' ? stored : null
  } catch {
    return null
  }
}

function getPreferredTheme() {
  if (typeof window === 'undefined') return 'dark'
  return getStoredTheme() ?? 'dark'
}

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(getPreferredTheme)
  const [followsSystem, setFollowsSystem] = useState(false)

  const setTheme = useCallback((nextTheme) => {
    setFollowsSystem(false)
    setThemeState(nextTheme)
  }, [])

  const toggleTheme = useCallback(() => {
    setFollowsSystem(false)
    setThemeState((current) => (current === 'dark' ? 'light' : 'dark'))
  }, [])

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    root.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content',
      theme === 'dark' ? '#0D1110' : '#F4F3ED',
    )
    if (!followsSystem) {
      try {
        window.localStorage.setItem('theme', theme)
      } catch {
        // The current theme still applies for this session when storage is blocked.
      }
    }
  }, [theme, followsSystem])

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const syncSystemTheme = () => {
      if (followsSystem && getStoredTheme() === null) {
        setFollowsSystem(true)
        setThemeState(media.matches ? 'dark' : 'light')
      }
    }
    const syncAcrossTabs = (event) => {
      if (event.key !== 'theme' && event.key !== null) return
      const stored = getStoredTheme()
      if (stored) {
        setFollowsSystem(false)
        setThemeState(stored)
      } else {
        setFollowsSystem(true)
        setThemeState(media.matches ? 'dark' : 'light')
      }
    }

    media.addEventListener('change', syncSystemTheme)
    window.addEventListener('storage', syncAcrossTabs)
    return () => {
      media.removeEventListener('change', syncSystemTheme)
      window.removeEventListener('storage', syncAcrossTabs)
    }
  }, [followsSystem])

  const value = useMemo(
    () => ({ theme, isDark: theme === 'dark', toggleTheme, setTheme }),
    [theme, toggleTheme, setTheme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
