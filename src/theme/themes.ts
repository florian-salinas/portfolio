import type { ComponentType } from 'react'
import type { OrbPalette } from '@/components/morph-orb'
import { CyberpunkLayout } from '@/themes/cyberpunk/Layout'
import { BentoLayout } from '@/themes/bento/Layout'
import { JournalLayout } from '@/themes/journal/Layout'
import { PsychedelicLayout } from '@/themes/psychedelic/Layout'

export type ThemeId = 'cyberpunk' | 'bento' | 'journal' | 'psychedelic'

export type Theme = {
  id: ThemeId
  label: string
  orb: OrbPalette
  Layout: ComponentType
}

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
    id: 'psychedelic',
    label: 'Psychedelic',
    orb: { base: '#f36b3e', mid: '#4fb8ad', rim: '#e04f87', flash: '#ffe9ad' },
    Layout: PsychedelicLayout,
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
