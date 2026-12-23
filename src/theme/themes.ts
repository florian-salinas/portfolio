import type { ComponentType } from 'react'
import type { OrbPalette } from '@/components/morph-orb'
import { CyberpunkLayout } from '@/themes/cyberpunk/Layout'
import { BentoLayout } from '@/themes/bento/Layout'
import { JournalLayout } from '@/themes/journal/Layout'

export type ThemeId = 'cyberpunk' | 'bento' | 'journal' | 'aquarelle'

export type Theme = {
  id: ThemeId
  label: string
  orb: OrbPalette
  Layout: ComponentType
}

/**
 * The cycle order the morph button walks through.
 * journal + aquarelle are placeholders — they render CyberpunkLayout until
 * their own layouts are designed. Each still has its own orb palette so the
 * transition animation shows a distinct colour swap.
 */
export const THEMES: Theme[] = [
  {
    id: 'cyberpunk',
    label: 'Cyberpunk',
    orb: { base: '#ff1f5a', mid: '#ffe600', rim: '#19e3ff', flash: '#fffbd0' },
    Layout: CyberpunkLayout,
  },
  {
    id: 'bento',
    label: 'Bento',
    orb: { base: '#2f5bff', mid: '#ff6a2b', rim: '#ffd3ec', flash: '#ffffff' },
    Layout: BentoLayout,
  },
  {
    id: 'journal',
    label: 'Journal',
    orb: { base: '#1a1a1a', mid: '#8b7355', rim: '#f5e6d3', flash: '#fffaf0' },
    Layout: JournalLayout,
  },
  {
    id: 'aquarelle',
    label: 'Aquarelle',
    orb: { base: '#5b7eb8', mid: '#e8a1a3', rim: '#f0e5c9', flash: '#f5f0e8' },
    Layout: CyberpunkLayout, // TODO: replace with AquarelleLayout
  },
]

export const THEME_IDS = THEMES.map((t) => t.id)
export const STORAGE_KEY = 'theme'

export function pickRandomTheme(): ThemeId {
  return THEMES[Math.floor(Math.random() * THEMES.length)].id
}

export function isThemeId(v: string | null | undefined): v is ThemeId {
  return !!v && (THEME_IDS as string[]).includes(v)
}
