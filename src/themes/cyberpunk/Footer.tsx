import { useTranslation } from 'react-i18next'

export function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-cp-yellow/30 bg-cp-void/60 py-10">
      <div className="mx-auto flex max-w-7xl items-center justify-center px-4 md:px-8">
        <div className="font-mono text-xs uppercase tracking-widest text-cp-yellow/70">
          {t('footer.year', { year })}
        </div>
      </div>
    </footer>
  )
}
