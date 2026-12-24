import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowLeft } from 'lucide-react'
import { JournalLanguageSwitcher } from './LanguageSwitcher'
import { Fleur } from './effects/MedievalArt'

export function JournalLegalShell({ title, children }: { title: string; children: ReactNode }) {
  const { t } = useTranslation()
  const year = new Date().getFullYear()
  return (
    <div className="min-h-screen bg-jl-paper text-jl-ink">
      <header className="mx-auto max-w-5xl px-4 md:px-8 py-6 flex items-center justify-between border-b border-jl-rule">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm italic underline underline-offset-4 decoration-jl-rule hover:decoration-jl-ink transition-colors"
        >
          <ArrowLeft className="size-4" aria-hidden />
          {t('nav.back_to_home')}
        </Link>
        <JournalLanguageSwitcher />
      </header>

      <main className="mx-auto max-w-5xl px-4 md:px-8 py-16 md:py-24">
        <div className="flex justify-center mb-6">
          <Fleur className="size-8 jl-art opacity-60" />
        </div>
        <article className="legal-article">
          <h1 className="text-center">{title}</h1>
          {children}
        </article>
      </main>

      <footer className="mx-auto max-w-5xl px-4 md:px-8 py-10 border-t border-jl-rule flex flex-col items-center gap-4">
        <Fleur className="size-6 jl-art opacity-60" />
        <div className="jl-label text-center">{t('footer.year', { year })}</div>
        <div className="flex gap-6 text-sm italic underline underline-offset-4 decoration-jl-rule">
          <Link to="/mentions-legales" className="hover:decoration-jl-ink transition-colors">
            {t('footer.legal')}
          </Link>
          <Link to="/confidentialite" className="hover:decoration-jl-ink transition-colors">
            {t('footer.privacy')}
          </Link>
        </div>
      </footer>
    </div>
  )
}
