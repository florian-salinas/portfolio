import { useTranslation } from 'react-i18next'
import { SUPPORTED_LANGUAGES, type Locale } from '@/i18n'

export function useLocale(): Locale {
  const { i18n } = useTranslation()
  const raw = (i18n.resolvedLanguage ?? i18n.language ?? 'en').slice(0, 2)
  return (SUPPORTED_LANGUAGES as readonly string[]).includes(raw)
    ? (raw as Locale)
    : 'en'
}
