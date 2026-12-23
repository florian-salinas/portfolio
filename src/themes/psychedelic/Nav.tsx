import { useTranslation } from 'react-i18next'
import { profile } from '@/data/profile'
import { PsychedelicLanguageSwitcher } from './LanguageSwitcher'

const SECTIONS = ['projects', 'skills', 'about', 'experience', 'contact'] as const

export function PsychedelicNav() {
  const { t } = useTranslation()
  return (
    <nav className="relative z-30 flex items-center justify-between gap-3 py-5">
      <a
        href="#top"
        className="ps-bubble text-2xl md:text-3xl"
        style={{ WebkitTextStroke: '2px #1a1a1a' }}
      >
        {profile.name.split(' ')[0]}
      </a>
      <div className="hidden md:flex items-center gap-2">
        {SECTIONS.map((s) => (
          <a key={s} href={`#${s}`} className="ps-pill text-xs">
            {t(`nav.${s}`)} +
          </a>
        ))}
      </div>
      <PsychedelicLanguageSwitcher />
    </nav>
  )
}
