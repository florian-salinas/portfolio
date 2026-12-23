import { useTranslation } from 'react-i18next'
import { profile } from '@/data/profile'
import { BentoLanguageSwitcher } from './LanguageSwitcher'

const SECTIONS = ['projects', 'skills', 'about', 'experience', 'contact'] as const

export function BentoNav() {
  const { t } = useTranslation()
  return (
    <nav className="bt-tile bg-white flex items-center justify-between gap-6 px-6 md:px-8 py-4">
      <a
        href="#top"
        className="text-xl md:text-2xl font-extrabold tracking-tight text-bt-ink"
      >
        {profile.name.split(' ')[0]}
      </a>
      <div className="hidden md:flex items-center gap-7">
        {SECTIONS.map((s) => (
          <a
            key={s}
            href={`#${s}`}
            className="text-sm font-semibold text-bt-ink/80 hover:text-bt-ink underline-offset-4 hover:underline transition-colors"
          >
            {t(`nav.${s}`)}
          </a>
        ))}
      </div>
      <BentoLanguageSwitcher />
    </nav>
  )
}
