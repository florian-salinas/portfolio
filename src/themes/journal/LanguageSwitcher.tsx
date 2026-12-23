import { useTranslation } from 'react-i18next'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { SUPPORTED_LANGUAGES, type Locale } from '@/i18n'
import { useLocale } from '@/lib/useLocale'

const LANG_LABEL: Record<Locale, string> = { en: 'EN', fr: 'FR' }

export function JournalLanguageSwitcher() {
  const { i18n, t } = useTranslation()
  const current = useLocale()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={t('nav.language')}
        className="jl-label hover:text-jl-ink transition-colors cursor-pointer"
      >
        [ {LANG_LABEL[current]} ]
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="rounded-xl border bg-card p-1 min-w-24"
      >
        {SUPPORTED_LANGUAGES.map((lng) => (
          <DropdownMenuItem
            key={lng}
            onClick={() => void i18n.changeLanguage(lng)}
            className="rounded-lg cursor-pointer font-mono text-xs uppercase tracking-widest"
          >
            {LANG_LABEL[lng]}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
