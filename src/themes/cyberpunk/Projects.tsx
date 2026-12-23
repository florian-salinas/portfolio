import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'
import { ExternalLink } from 'lucide-react'
import { SectionHeading } from '@/themes/cyberpunk/effects/SectionHeading'
import { projects } from '@/data/projects'
import { useLocale } from '@/lib/useLocale'

export function Projects() {
  const { t } = useTranslation()
  const locale = useLocale()

  return (
    <section id="projects" className="relative py-24 md:py-32 bg-cp-void/40">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading tag={t('projects.tag')} title={t('projects.title')} />

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((p, i) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="cp-clip-corner group relative border border-cp-yellow/40 bg-cp-black p-6 md:p-8 hover:border-cp-yellow transition-colors"
            >
              {p.wip && (
                <div className="absolute top-4 right-4 cp-clip-corner bg-cp-magenta/90 px-2 py-1 font-mono text-[0.65rem] uppercase tracking-widest text-cp-black">
                  ⟨ {t('projects.wip')} ⟩
                </div>
              )}

              <div className="font-mono text-[0.65rem] uppercase tracking-[0.3em] text-cp-yellow/60 mb-2">
                // PROJECT.{String(i + 1).padStart(2, '0')}
              </div>

              <h3 className="cp-heading text-3xl md:text-4xl text-cp-yellow mb-2">
                {p.name}
              </h3>

              <div className="font-mono text-sm text-cp-yellow/70 italic mb-4">
                {p.tagline[locale]}
              </div>

              <p className="text-base text-cp-yellow/90 leading-relaxed mb-6">
                {p.description[locale]}
              </p>

              <div className="mb-6">
                <div className="cp-tag mb-2">{t('projects.stack')}</div>
                <ul className="flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <li
                      key={s}
                      className="inline-flex border border-cp-yellow/30 px-2 py-0.5 font-mono text-[0.7rem] text-cp-yellow/80"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>

              {p.url && (
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cp-clip-corner inline-flex items-center gap-2 border border-cp-yellow bg-transparent px-5 py-2 font-mono text-xs uppercase tracking-widest text-cp-yellow hover:bg-cp-yellow hover:text-cp-black transition-colors"
                >
                  <ExternalLink className="size-3.5" aria-hidden />
                  {t('projects.visit')}
                </a>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
