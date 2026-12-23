import { useTranslation } from 'react-i18next'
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
    </footer>
  )
}
