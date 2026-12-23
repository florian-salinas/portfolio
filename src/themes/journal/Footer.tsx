import { useTranslation } from 'react-i18next'
import { Fleur } from './effects/MedievalArt'

export function JournalFooter() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()
  return (
    <footer className="mt-24 border-t border-jl-rule pt-10 pb-6 flex flex-col items-center gap-4">
      <Fleur className="size-6 jl-art opacity-60" />
      <div className="jl-label text-center">{t('footer.year', { year })}</div>
    </footer>
  )
}
