import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'
import { useLocale } from '@/lib/useLocale'
import { projects } from '@/data/projects'
import { SectionHeader } from '../effects/SectionHeader'
import { Dragon } from '../effects/MedievalArt'

export function JournalProjects() {
  const { t } = useTranslation()
  const locale = useLocale()

  return (
    <section id="projects" className="jl-card mt-6">
      <SectionHeader
        number="02"
        title={t('journal.work.title')}
        italic={t('journal.work.italic')}
      />

      <div className="flex flex-col gap-10">
        {projects.map((p, i) => (
          <motion.article
            key={p.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="grid gap-6 md:grid-cols-5 items-start pb-10 border-b border-jl-rule last:border-b-0 last:pb-0"
          >
            <div className="md:col-span-1">
              {i === 0 ? (
                <Dragon className="size-24 jl-art opacity-80" />
              ) : (
                <div className="jl-serif text-7xl font-bold text-jl-ink opacity-60 leading-none">
                  †
                </div>
              )}
              <div className="jl-label mt-3">{t('journal.work.entry', { n: i + 1 })}</div>
            </div>

            <div className="md:col-span-3 flex flex-col gap-3">
              <h3 className="jl-serif text-3xl md:text-4xl font-bold text-jl-ink leading-tight">
                {p.name}
                {p.wip && (
                  <span className="ml-3 jl-italic text-base">— {t('projects.wip')}</span>
                )}
              </h3>
              <p className="jl-italic text-base md:text-lg">{p.tagline[locale]}</p>
              <p className="text-base text-jl-ink leading-relaxed">
                {p.description[locale]}
              </p>
              <div className="jl-label mt-2">
                {p.stack.join(' · ')}
              </div>
            </div>

            <div className="md:col-span-1 flex flex-col gap-2 text-sm">
              {p.url && (
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="jl-link"
                >
                  {t('projects.visit')} ↗
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
