import { useTranslation } from 'react-i18next'
import { profile } from '@/data/profile'
import { JournalLanguageSwitcher } from './LanguageSwitcher'

const SECTIONS = ['projects', 'skills', 'about', 'experience', 'contact'] as const

export function JournalNav() {
  const { t } = useTranslation()
  return (
    <nav className="flex items-baseline justify-between gap-6 py-6">
      <a href="#top" className="jl-serif text-2xl md:text-3xl font-bold tracking-tight text-jl-ink">
        {profile.name}
      </a>
      <div className="hidden md:flex items-center gap-6">
        {SECTIONS.map((s) => (
          <a
            key={s}
            href={`#${s}`}
            className="jl-label hover:text-jl-ink transition-colors"
          >
            {t(`nav.${s}`)}
          </a>
        ))}
      </div>
      <JournalLanguageSwitcher />
    </nav>
  )
}
