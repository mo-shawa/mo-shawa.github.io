import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'

export type Theme = 'light' | 'dark'

const ThemeContext = createContext<{
  theme: Theme
  toggle: () => void
} | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }) {
  // Match the static markup on the first render. The document script has
  // already set the root class before paint, so don't overwrite it on mount.
  const [theme, setTheme] = useState<Theme>('light')

  function apply(next: Theme) {
    document.documentElement.classList.toggle('dark', next === 'dark')
    setTheme(next)
  }

  useEffect(() => {
    const system = window.matchMedia('(prefers-color-scheme: dark)')
    function sync() {
      let saved: string | null = null
      try {
        saved = localStorage.getItem('theme')
      } catch {
        // Storage can be disabled even when the browser supports dark mode.
      }
      if (saved === 'light' || saved === 'dark') apply(saved)
      else apply(system.matches ? 'dark' : 'light')
    }
    sync()
    system.addEventListener('change', sync)
    return () => system.removeEventListener('change', sync)
  }, [])

  function toggle() {
    const next = theme === 'dark' ? 'light' : 'dark'
    apply(next)
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Keep the choice for this visit.
    }
  }

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('Missing ThemeProvider')
  return context
}
