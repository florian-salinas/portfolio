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

const LANG_LABEL: Record<Locale, string> = {
  en: 'EN',
  fr: 'FR',
}

export function LanguageSwitcher() {
  const { i18n, t } = useTranslation()
  const current = useLocale()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={t('nav.language')}
        className="cp-clip-corner inline-flex items-center gap-2 border border-cp-yellow/60 bg-background px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-cp-yellow hover:bg-cp-yellow hover:text-cp-black transition-colors cursor-pointer"
      >
        <Languages className="size-3.5" aria-hidden />
        {LANG_LABEL[current]}
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="border border-cp-yellow/60 bg-background font-mono text-xs uppercase tracking-widest min-w-24"
      >
        {SUPPORTED_LANGUAGES.map((lng) => (
          <DropdownMenuItem
            key={lng}
            onClick={() => void i18n.changeLanguage(lng)}
            className="rounded-none data-[highlighted]:bg-cp-yellow data-[highlighted]:text-cp-black cursor-pointer"
          >
            {LANG_LABEL[lng]}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
