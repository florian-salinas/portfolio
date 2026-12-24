import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

export function BentoFooter() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()
  return (
    <footer className="bt-tile bg-white text-bt-muted text-sm flex flex-col items-center justify-center gap-3 md:flex-row md:justify-between md:px-8">
      <span>{t('footer.year', { year })}</span>
      <span className="flex gap-4 font-medium text-bt-ink">
        <Link to="/mentions-legales" className="hover:text-bt-orange transition-colors">
          {t('footer.legal')}
        </Link>
        <Link to="/confidentialite" className="hover:text-bt-orange transition-colors">
          {t('footer.privacy')}
        </Link>
      </span>
    </footer>
  )
}
