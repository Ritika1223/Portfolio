import { createContext, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext({ dark: true, setDark: () => {} })

export function ThemeProvider({ children }) {
  // Sync with index.html script: read theme from DOM so no flash
  const [dark, setDark] = useState(() => {
    if (typeof window === 'undefined') return true
    const root = document.documentElement
    const dataTheme = root.getAttribute('data-theme')
    if (dataTheme === 'dark') return true
    if (dataTheme === 'light') return false
    return root.classList.contains('dark')
  })

  useEffect(() => {
    const root = document.documentElement
    if (dark) {
      root.classList.add('dark')
      root.setAttribute('data-theme', 'dark')
      localStorage.setItem('theme', 'dark')
    } else {
      root.classList.remove('dark')
      root.setAttribute('data-theme', 'light')
      localStorage.setItem('theme', 'light')
    }
  }, [dark])

  return (
    <ThemeContext.Provider value={{ dark, setDark }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}
