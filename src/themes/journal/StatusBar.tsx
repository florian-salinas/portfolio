import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocale } from '@/lib/useLocale'
import { profile } from '@/data/profile'

export function StatusBar() {
  const { t } = useTranslation()
  const locale = useLocale()
  const [time, setTime] = useState(formatTime(locale))

  useEffect(() => {
    const id = setInterval(() => setTime(formatTime(locale)), 60_000)
    return () => clearInterval(id)
  }, [locale])

  useEffect(() => {
    setTime(formatTime(locale))
  }, [locale])

  return (
    <div className="jl-status-bar flex flex-wrap items-center gap-x-6 gap-y-1">
      <span className="flex items-center gap-2">
        <span className="jl-pulse inline-block size-1.5 rounded-full bg-jl-ink" />
        {t('journal.status.online')}
      </span>
      <span>{t('journal.status.coord')} · {profile.location[locale].toUpperCase()}</span>
      <span>{time}</span>
      <span className="hidden md:inline">{t('journal.status.role')}</span>
      <span className="ml-auto hidden md:inline">{t('journal.status.scroll')}</span>
    </div>
  )
}

function formatTime(locale: string): string {
  try {
    return new Intl.DateTimeFormat(locale === 'fr' ? 'fr-FR' : 'en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date())
  } catch {
    return ''
  }
}
