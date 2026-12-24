import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowLeft } from 'lucide-react'
import { LanguageSwitcher } from './LanguageSwitcher'

export function CyberpunkLegalShell({ title, children }: { title: string; children: ReactNode }) {
  const { t } = useTranslation()
  const year = new Date().getFullYear()
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-cp-yellow/30 bg-cp-black/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 md:px-8 py-4">
          <Link
            to="/"
            className="cp-clip-corner inline-flex items-center gap-2 border border-cp-yellow/60 px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-cp-yellow hover:bg-cp-yellow hover:text-cp-black transition-colors"
          >
            <ArrowLeft className="size-3.5" aria-hidden />
            {t('nav.back_to_home')}
          </Link>
          <LanguageSwitcher />
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 md:px-8 py-16 md:py-24">
        <article className="legal-article">
          <div className="font-mono text-xs uppercase tracking-[0.3em] text-cp-yellow/70 mb-4">
            // {title}
          </div>
          <h1 className="text-cp-yellow">{title}</h1>
          {children}
        </article>
      </main>

      <footer className="border-t border-cp-yellow/30 py-8 mt-16">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 px-4 md:px-8 md:flex-row md:justify-between">
          <div className="font-mono text-xs uppercase tracking-widest text-cp-yellow/70">
            {t('footer.year', { year })}
          </div>
          <div className="flex gap-4 font-mono text-xs uppercase tracking-widest text-cp-yellow/80">
            <Link to="/mentions-legales" className="hover:text-cp-yellow">
              {t('footer.legal')}
            </Link>
            <Link to="/confidentialite" className="hover:text-cp-yellow">
              {t('footer.privacy')}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
