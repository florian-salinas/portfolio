import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '@/theme/useTheme'
import { LegalContent } from './LegalContent'

export function LegalPage() {
  const { theme } = useTheme()
  const { t } = useTranslation()
  const Shell = theme.LegalShell

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return (
    <Shell title={t('legal.title')}>
      <LegalContent />
    </Shell>
  )
}
