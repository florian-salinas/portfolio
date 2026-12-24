import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowLeft } from 'lucide-react'
import { BentoLanguageSwitcher } from './LanguageSwitcher'

export function BentoLegalShell({ title, children }: { title: string; children: ReactNode }) {
  const { t } = useTranslation()
  const year = new Date().getFullYear()
  return (
    <div className="min-h-screen bg-bt-cream text-bt-ink">
      <header className="mx-auto max-w-7xl px-4 md:px-8 py-6 flex items-center justify-between">
        <Link
          to="/"
          className="bt-tile inline-flex items-center gap-2 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-widest text-bt-ink hover:bg-bt-orange hover:text-white transition-colors"
        >
          <ArrowLeft className="size-3.5" aria-hidden />
          {t('nav.back_to_home')}
        </Link>
        <BentoLanguageSwitcher />
      </header>

      <main className="mx-auto max-w-7xl px-4 md:px-8 py-12 md:py-20">
        <div className="bt-tile bg-white p-8 md:p-14">
          <article className="legal-article">
            <h1>{title}</h1>
            {children}
          </article>
        </div>
      </main>

      <footer className="mx-auto max-w-7xl px-4 md:px-8 py-10 flex flex-col items-center gap-3 md:flex-row md:justify-between">
        <div className="text-sm text-bt-muted">{t('footer.year', { year })}</div>
        <div className="flex gap-4 text-sm font-medium text-bt-ink">
          <Link to="/mentions-legales" className="hover:text-bt-orange transition-colors">
            {t('footer.legal')}
          </Link>
          <Link to="/confidentialite" className="hover:text-bt-orange transition-colors">
            {t('footer.privacy')}
          </Link>
        </div>
      </footer>
    </div>
  )
}
