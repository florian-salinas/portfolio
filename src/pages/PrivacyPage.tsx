import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '@/theme/useTheme'
import { PrivacyContent } from './PrivacyContent'

export function PrivacyPage() {
  const { theme } = useTheme()
  const { t } = useTranslation()
  const Shell = theme.LegalShell

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return (
    <Shell title={t('privacy.title')}>
      <PrivacyContent />
    </Shell>
  )
}
