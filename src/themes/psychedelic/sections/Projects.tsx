import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'
import { ExternalLink } from 'lucide-react'
import { projects } from '@/data/projects'
import { useLocale } from '@/lib/useLocale'
import { PulsingMushroom, ScrollSpiral } from '../effects/SceneDecorations'

const CARD_COLORS = ['bg-ps-pink text-ps-cream', 'bg-ps-coral text-ps-cream'] as const

export function PsychedelicProjects() {
  const { t } = useTranslation()
  const locale = useLocale()
  return (
    <section id="projects" className="relative mt-16 md:mt-24">
      <div className="flex items-end justify-between mb-8">
        <h2 className="ps-bubble ps-bubble-coral text-5xl md:text-7xl">
          {t('nav.projects')}
        </h2>
        <ScrollSpiral size={96} spinRatio={-0.6} className="hidden md:block" />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <motion.article
            key={p.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className={`ps-card ${CARD_COLORS[i % CARD_COLORS.length]} flex flex-col gap-4 relative`}
          >
            {p.wip && (
              <span className="ps-pill ps-pill-purple text-xs absolute top-4 right-4">
                {t('projects.wip')}
              </span>
            )}
            <PulsingMushroom size={64} className="absolute -top-6 -left-4" />

            <h3 className="ps-bubble text-4xl md:text-5xl mt-6">{p.name}</h3>
            <p className="font-semibold text-base md:text-lg">
              {p.description[locale]}
            </p>
            <ul className="flex flex-wrap gap-1.5">
              {p.stack.map((s) => (
                <li key={s} className="ps-chip bg-ps-cream text-ps-ink">
                  {s}
                </li>
              ))}
            </ul>
            {p.url && (
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="ps-pill self-start mt-2"
              >
                {t('projects.visit')} <ExternalLink className="size-3.5" aria-hidden />
              </a>
            )}
          </motion.article>
        ))}
      </div>
    </section>
  )
}
