'use client'

import { createContext, useContext, useEffect, useState } from 'react'

type Theme = 'light' | 'dark' | 'auto'
type ResolvedTheme = 'light' | 'dark'

type ThemeContextType = {
  theme: Theme
  resolvedTheme: ResolvedTheme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

// Time-based theme detection
// Light mode: 6 AM - 6 PM (06:00 - 18:00)
// Dark mode: 6 PM - 6 AM (18:00 - 06:00)
function getTimeBasedTheme(): ResolvedTheme {
  const hour = new Date().getHours()
  // Light mode between 6 AM and 6 PM
  return (hour >= 6 && hour < 18) ? 'light' : 'dark'
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('auto')
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>('dark')
  const [mounted, setMounted] = useState(false)

  // Initialize theme from localStorage or default to 'auto'
  useEffect(() => {
    setMounted(true)
    const savedTheme = localStorage.getItem('theme') as Theme
    
    if (savedTheme && ['light', 'dark', 'auto'].includes(savedTheme)) {
      setThemeState(savedTheme)
    } else {
      setThemeState('auto')
    }
  }, [])

  // Resolve the actual theme based on user preference
  useEffect(() => {
    if (!mounted) return

    let actualTheme: ResolvedTheme

    if (theme === 'auto') {
      // Use time-based theme when auto is selected
      actualTheme = getTimeBasedTheme()
    } else {
      actualTheme = theme as ResolvedTheme
    }

    setResolvedTheme(actualTheme)
    localStorage.setItem('theme', theme)
    
    // Apply theme to document
    document.documentElement.classList.remove('light', 'dark')
    document.documentElement.classList.add(actualTheme)
  }, [theme, mounted])

  // Auto-update theme every minute when in 'auto' mode
  useEffect(() => {
    if (theme !== 'auto') return

    const interval = setInterval(() => {
      const newTheme = getTimeBasedTheme()
      if (newTheme !== resolvedTheme) {
        setResolvedTheme(newTheme)
        document.documentElement.classList.remove('light', 'dark')
        document.documentElement.classList.add(newTheme)
      }
    }, 60000) // Check every minute

    return () => clearInterval(interval)
  }, [theme, resolvedTheme])

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme)
  }

  const toggleTheme = () => {
    setThemeState(prev => {
      if (prev === 'dark') return 'light'
      if (prev === 'light') return 'auto'
      return 'dark'
    })
  }

  if (!mounted) {
    return <>{children}</>
  }

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
