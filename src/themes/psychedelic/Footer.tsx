import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { BobbingDaisy } from './effects/SceneDecorations'

export function PsychedelicFooter() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()
  return (
    <footer className="relative z-10 mt-16 mb-6 flex flex-col items-center gap-4">
      <div className="flex items-center gap-3">
        <BobbingDaisy size={28} />
        <BobbingDaisy size={36} className="translate-y-1" />
        <BobbingDaisy size={28} />
      </div>
      <div className="text-sm font-semibold uppercase tracking-widest text-ps-ink">
        {t('footer.year', { year })}
      </div>
      <div className="flex gap-4 text-sm font-semibold text-ps-ink">
        <Link to="/mentions-legales" className="underline underline-offset-4 hover:text-ps-coral transition-colors">
          {t('footer.legal')}
        </Link>
        <Link to="/confidentialite" className="underline underline-offset-4 hover:text-ps-coral transition-colors">
          {t('footer.privacy')}
        </Link>
      </div>
    </footer>
  )
}
