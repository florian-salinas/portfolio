import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'
import { ExternalLink } from 'lucide-react'
import { projects } from '@/data/projects'
import { useLocale } from '@/lib/useLocale'

const TILE_COLORS = [
  'bg-white text-bt-ink',
  'bg-bt-pink text-bt-ink',
] as const

export function BentoProjects() {
  const { t } = useTranslation()
  const locale = useLocale()

  return (
    <section id="projects" className="bt-tile bg-white flex flex-col gap-6">
      <header className="flex items-end justify-between gap-4">
        <h2 className="bt-heading text-3xl md:text-4xl text-bt-ink">
          {t('projects.title_bento')}
        </h2>
        <span className="hidden md:block text-sm text-bt-muted">
          {t('projects.subtitle_bento')}
        </span>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((p, i) => (
          <motion.article
            key={p.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className={`bt-tile border border-bt-ink/5 relative ${TILE_COLORS[i % TILE_COLORS.length]}`}
          >
            {p.wip && (
              <span className="bt-pill bt-pill-dark absolute top-5 right-5 text-xs">
                {t('projects.wip')}
              </span>
            )}
            <h3 className="bt-heading text-2xl md:text-3xl mb-2">{p.name}</h3>
            <p className="text-sm md:text-base text-bt-ink/80 mb-4">
              {p.description[locale]}
            </p>
            <ul className="flex flex-wrap gap-1.5 mb-5">
              {p.stack.map((s) => (
                <li
                  key={s}
                  className="inline-flex rounded-full border border-bt-ink/15 bg-white px-2.5 py-0.5 text-xs text-bt-ink"
                >
                  {s}
                </li>
              ))}
            </ul>
            {p.url && (
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bt-pill bt-pill-dark inline-flex items-center gap-2 text-sm"
              >
                <ExternalLink className="size-3.5" aria-hidden />
                {t('projects.visit')}
              </a>
            )}
          </motion.article>
        ))}
      </div>
    </section>
  )
}
