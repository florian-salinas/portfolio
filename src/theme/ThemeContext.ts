import { createContext } from 'react'
import type { Theme, ThemeId } from './themes'

export type ThemeContextValue = {
  theme: Theme
  themeId: ThemeId
  setThemeId: (id: ThemeId) => void
}

export const ThemeContext = createContext<ThemeContextValue | null>(null)
