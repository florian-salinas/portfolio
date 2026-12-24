import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowLeft } from 'lucide-react'
import { PsychedelicLanguageSwitcher } from './LanguageSwitcher'
import { BobbingDaisy } from './effects/SceneDecorations'

export function PsychedelicLegalShell({ title, children }: { title: string; children: ReactNode }) {
  const { t } = useTranslation()
  const year = new Date().getFullYear()
  return (
    <div className="min-h-screen bg-background text-ps-ink">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <header className="py-6 flex items-center justify-between">
          <Link to="/" className="ps-pill text-xs inline-flex items-center gap-2">
            <ArrowLeft className="size-3.5" aria-hidden />
            {t('nav.back_to_home')}
          </Link>
          <PsychedelicLanguageSwitcher />
        </header>

        <main className="py-10 md:py-16">
          <div className="ps-card bg-ps-cream p-6 md:p-12">
            <article className="legal-article">
              <h1>{title}</h1>
              {children}
            </article>
          </div>
        </main>

        <footer className="relative z-10 py-10 flex flex-col items-center gap-4">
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
      </div>
    </div>
  )
}
