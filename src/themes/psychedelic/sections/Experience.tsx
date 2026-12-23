import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'
import { experience } from '@/data/experience'
import { useLocale } from '@/lib/useLocale'
import { ScrollSpiral } from '../effects/SceneDecorations'

const CONTRACT_BG: Record<string, string> = {
  Freelance: 'bg-ps-pink text-ps-cream',
  CDI: 'bg-ps-purple text-ps-cream',
  CDD: 'bg-ps-coral text-ps-cream',
}

export function PsychedelicExperience() {
  const { t } = useTranslation()
  const locale = useLocale()
  return (
    <section id="experience" className="relative mt-16 md:mt-24">
      <div className="flex items-end justify-between mb-8">
        <h2 className="ps-bubble text-5xl md:text-7xl">
          {t('nav.experience')}
        </h2>
        <ScrollSpiral size={96} spinRatio={0.55} className="hidden md:block" />
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {experience.map((exp, i) => (
          <motion.article
            key={exp.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className="ps-card bg-ps-cream flex flex-col gap-3"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest text-ps-ink/60">
                  {exp.period}
                </div>
                <div className="ps-bubble ps-bubble-coral text-4xl md:text-5xl leading-none mt-1">
                  {exp.year}
                </div>
              </div>
              <span className={`ps-chip ${CONTRACT_BG[exp.contract] ?? ''}`}>
                {exp.contract}
              </span>
            </div>

            <h3 className="text-xl md:text-2xl font-bold text-ps-ink leading-tight">
              {exp.role[locale]}
            </h3>
            <div className="text-sm font-semibold text-ps-ink/70">
              {exp.company} · {exp.location}
            </div>
            <p className="text-sm md:text-base text-ps-ink leading-relaxed">
              {exp.headline[locale]}
            </p>
            <ul className="flex flex-wrap gap-1.5 pt-1">
              {exp.tech.map((tag) => (
                <li key={tag} className="ps-chip bg-ps-yellow text-ps-ink">
                  {tag}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
