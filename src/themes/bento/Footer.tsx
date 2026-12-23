import { useTranslation } from 'react-i18next'

export function BentoFooter() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()
  return (
    <footer className="bt-tile bg-white text-bt-muted text-sm flex items-center justify-center">
      {t('footer.year', { year })}
    </footer>
  )
}
