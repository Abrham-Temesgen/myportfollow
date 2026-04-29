'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { useTheme } from './ThemeProvider'
import { Moon, Sun, Clock, ChevronDown, Check } from 'lucide-react'

export default function Navigation() {
  const [isThemeMenuOpen, setIsThemeMenuOpen] = useState(false)
  const themeMenuRef = useRef<HTMLDivElement>(null)

  // Handle case when not in ThemeProvider (during SSR)
  let theme = 'auto'
  let resolvedTheme = 'dark'
  let setTheme = (newTheme: 'light' | 'dark' | 'auto') => {}
  
  try {
    const themeContext = useTheme()
    theme = themeContext.theme
    resolvedTheme = themeContext.resolvedTheme
    setTheme = themeContext.setTheme
  } catch (e) {
    // Not in ThemeProvider context (SSR), use defaults
  }

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (themeMenuRef.current && !themeMenuRef.current.contains(event.target as Node)) {
        setIsThemeMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Theme options with colors and descriptions
  const themeOptions = [
    {
      value: 'dark' as const,
      label: 'Dark Mode',
      icon: Moon,
      description: 'Dark theme for comfortable night viewing',
      bgColor: 'bg-slate-900',
      hoverColor: 'hover:bg-slate-800',
      borderColor: 'border-blue-500',
    },
    {
      value: 'light' as const,
      label: 'Light Mode',
      icon: Sun,
      description: 'Light theme for bright environments',
      bgColor: 'bg-blue-500',
      hoverColor: 'hover:bg-blue-600',
      borderColor: 'border-blue-300',
    },
    {
      value: 'auto' as const,
      label: 'Auto Mode',
      icon: Clock,
      description: 'Switches based on time (6 AM - 6 PM)',
      bgColor: 'bg-gradient-to-r from-slate-900 to-blue-500',
      hoverColor: 'hover:opacity-90',
      borderColor: 'border-blue-400',
    },
  ]

  // Get current theme option
  const currentThemeOption = themeOptions.find(opt => opt.value === theme) || themeOptions[2]
  const CurrentIcon = currentThemeOption.icon

  // Handle theme selection
  const handleThemeSelect = (selectedTheme: 'light' | 'dark' | 'auto') => {
    setTheme(selectedTheme)
    setIsThemeMenuOpen(false)
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-700/50 dark:border-slate-700/50 light:bg-blue-600/90 light:border-blue-400/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link href="/" className="text-3xl font-bold">
            <span className="text-blue-500 dark:text-blue-500 light:text-violet-600">T</span>
            <span className="text-slate-300 dark:text-slate-300 light:text-gray-900">D</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1 bg-white/10 dark:bg-white/10 light:bg-white/40 rounded-full px-2 py-2 border border-white/20 dark:border-white/20 light:border-violet-300 backdrop-blur-sm">
            <Link
              href="/"
              className="px-6 py-2 text-white/80 dark:text-white/80 light:text-gray-800 hover:bg-white/20 dark:hover:bg-white/20 light:hover:bg-white/60 rounded-full transition-colors hover:text-white dark:hover:text-white light:hover:text-gray-900 font-medium"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="px-6 py-2 text-white/80 dark:text-white/80 light:text-gray-800 hover:bg-white/20 dark:hover:bg-white/20 light:hover:bg-white/60 rounded-full transition-colors hover:text-white dark:hover:text-white light:hover:text-gray-900 font-medium"
            >
              About Me
            </Link>
            <Link
              href="/services"
              className="px-6 py-2 text-white/80 dark:text-white/80 light:text-gray-800 hover:bg-white/20 dark:hover:bg-white/20 light:hover:bg-white/60 rounded-full transition-colors hover:text-white dark:hover:text-white light:hover:text-gray-900 font-medium"
            >
              Services
            </Link>
            <Link
              href="/portfolio"
              className="px-6 py-2 text-white/80 dark:text-white/80 light:text-gray-800 hover:bg-white/20 dark:hover:bg-white/20 light:hover:bg-white/60 rounded-full transition-colors hover:text-white dark:hover:text-white light:hover:text-gray-900 font-medium"
            >
              Project
            </Link>
            <Link
              href="/contact"
              className="px-6 py-2 text-white/80 dark:text-white/80 light:text-gray-800 hover:bg-white/20 dark:hover:bg-white/20 light:hover:bg-white/60 rounded-full transition-colors hover:text-white dark:hover:text-white light:hover:text-gray-900 font-medium"
            >
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2 rounded-full bg-white/10 dark:bg-white/10 light:bg-white/40 border border-white/20 dark:border-white/20 light:border-violet-300 text-white dark:text-white light:text-gray-900 hover:bg-white/20 dark:hover:bg-white/20 light:hover:bg-white/60 transition-colors backdrop-blur-sm">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Theme Dropdown Selection */}
          <div className="relative hidden md:block" ref={themeMenuRef}>
            <button 
              onClick={() => setIsThemeMenuOpen(!isThemeMenuOpen)}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 dark:bg-white/10 light:bg-white/40 border border-white/20 dark:border-white/20 light:border-violet-300 text-white dark:text-white light:text-gray-900 hover:bg-white/20 dark:hover:bg-white/20 light:hover:bg-white/60 transition-all backdrop-blur-sm font-medium"
              aria-label="Select theme"
              aria-expanded={isThemeMenuOpen}
            >
              <CurrentIcon className="w-5 h-5" />
              <span className="text-sm font-medium">{currentThemeOption.label}</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${isThemeMenuOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Dropdown Menu */}
            {isThemeMenuOpen && (
              <div className="absolute right-0 mt-2 w-72 bg-slate-800 dark:bg-slate-800 light:bg-white rounded-lg shadow-2xl border border-slate-700 dark:border-slate-700 light:border-gray-200 backdrop-blur-xl overflow-hidden z-50">
                <div className="p-2">
                  <div className="px-3 py-2 text-xs font-semibold text-slate-400 dark:text-slate-400 light:text-gray-600 uppercase tracking-wider">
                    Select Theme
                  </div>
                  
                  {themeOptions.map((option) => {
                    const OptionIcon = option.icon
                    const isSelected = theme === option.value
                    
                    return (
                      <button
                        key={option.value}
                        onClick={() => handleThemeSelect(option.value)}
                        className={`
                          w-full flex items-start gap-3 px-3 py-3 rounded-lg transition-all
                          ${isSelected 
                            ? 'bg-slate-700/50 dark:bg-slate-700/50 light:bg-blue-50' 
                            : 'hover:bg-slate-700/30 dark:hover:bg-slate-700/30 light:hover:bg-gray-50'
                          }
                        `}
                      >
                        {/* Icon with color indicator */}
                        <div className={`
                          p-2 rounded-lg ${option.bgColor} ${option.borderColor} border-2
                          flex items-center justify-center flex-shrink-0
                        `}>
                          <OptionIcon className="w-5 h-5 text-white" />
                        </div>

                        {/* Text content */}
                        <div className="flex-1 text-left">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-white dark:text-white light:text-gray-900">
                              {option.label}
                            </span>
                            {isSelected && (
                              <Check className="w-4 h-4 text-green-400 dark:text-green-400 light:text-green-600" />
                            )}
                          </div>
                          <p className="text-xs text-slate-400 dark:text-slate-400 light:text-gray-600 mt-1">
                            {option.description}
                          </p>
                        </div>
                      </button>
                    )
                  })}
                </div>

                {/* Current Status */}
                <div className="px-4 py-3 bg-slate-900/50 dark:bg-slate-900/50 light:bg-gray-50 border-t border-slate-700 dark:border-slate-700 light:border-gray-200">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400 dark:text-slate-400 light:text-gray-600">
                      Current Theme:
                    </span>
                    <span className="font-semibold text-white dark:text-white light:text-gray-900">
                      {resolvedTheme === 'dark' ? '🌙 Dark' : '☀️ Light'}
                    </span>
                  </div>
                  {theme === 'auto' && (
                    <p className="text-xs text-slate-400 dark:text-slate-400 light:text-gray-600 mt-1">
                      Auto-switching based on time
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
