import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  STORAGE_KEY,
  THEMES,
  isThemeId,
  pickRandomTheme,
  type Theme,
  type ThemeId,
} from './themes'

type ThemeContextValue = {
  theme: Theme
  themeId: ThemeId
  setThemeId: (id: ThemeId) => void
}

export const ThemeContext = createContext<ThemeContextValue | null>(null)

/**
 * Reads the active theme the first time the provider mounts.
 * Must match the inline bootstrap script in index.html so React state
 * agrees with document.documentElement.dataset.theme from the first paint.
 */
function initialThemeId(): ThemeId {
  if (typeof document === 'undefined') return THEMES[0].id
  const fromAttr = document.documentElement.dataset.theme
  if (isThemeId(fromAttr)) return fromAttr
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (isThemeId(stored)) return stored
  } catch {
    /* localStorage can be blocked — fall through to random */
  }
  return pickRandomTheme()
}

type ProviderProps = { children: ReactNode }

export function ThemeProvider({ children }: ProviderProps) {
  const [themeId, setThemeIdState] = useState<ThemeId>(initialThemeId)

  const setThemeId = useCallback((id: ThemeId) => {
    setThemeIdState(id)
    document.documentElement.dataset.theme = id
    try {
      localStorage.setItem(STORAGE_KEY, id)
    } catch {
      /* ignore quota or security errors */
    }
  }, [])

  // Keep the DOM attribute in sync whenever React state changes (covers the
  // case where another caller — e.g. the morph button — sets the state).
  useEffect(() => {
    if (document.documentElement.dataset.theme !== themeId) {
      document.documentElement.dataset.theme = themeId
    }
  }, [themeId])

  const value = useMemo<ThemeContextValue>(() => {
    const theme = THEMES.find((t) => t.id === themeId) ?? THEMES[0]
    return { theme, themeId, setThemeId }
  }, [themeId, setThemeId])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
