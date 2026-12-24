import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

export function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-cp-yellow/30 bg-cp-void/60 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 px-4 md:px-8 md:flex-row md:justify-between">
        <div className="font-mono text-xs uppercase tracking-widest text-cp-yellow/70">
          {t('footer.year', { year })}
        </div>
        <div className="flex gap-4 font-mono text-xs uppercase tracking-widest text-cp-yellow/80">
          <Link to="/mentions-legales" className="hover:text-cp-yellow transition-colors">
            {t('footer.legal')}
          </Link>
          <Link to="/confidentialite" className="hover:text-cp-yellow transition-colors">
            {t('footer.privacy')}
          </Link>
        </div>
      </div>
    </footer>
  )
}
