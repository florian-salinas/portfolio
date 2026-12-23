import { useTranslation } from 'react-i18next'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Languages } from 'lucide-react'
import { SUPPORTED_LANGUAGES, type Locale } from '@/i18n'
import { useLocale } from '@/lib/useLocale'

const LANG_LABEL: Record<Locale, string> = { en: 'EN', fr: 'FR' }

export function BentoLanguageSwitcher() {
  const { i18n, t } = useTranslation()
  const current = useLocale()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={t('nav.language')}
        className="bt-pill inline-flex items-center gap-2 hover:bg-bt-black hover:text-white transition-colors cursor-pointer"
      >
        <Languages className="size-3.5" aria-hidden />
        {LANG_LABEL[current]}
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="rounded-xl border bg-card p-1 min-w-24"
      >
        {SUPPORTED_LANGUAGES.map((lng) => (
          <DropdownMenuItem
            key={lng}
            onClick={() => void i18n.changeLanguage(lng)}
            className="rounded-lg cursor-pointer font-medium"
          >
            {LANG_LABEL[lng]}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
