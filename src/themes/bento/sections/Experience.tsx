import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'
import { experience } from '@/data/experience'
import { useLocale } from '@/lib/useLocale'

const CONTRACT_STYLE: Record<string, string> = {
  Freelance: 'bg-bt-pink text-bt-ink',
  CDI: 'bg-bt-blue text-white',
  CDD: 'bg-bt-orange text-bt-ink',
}

export function BentoExperience() {
  const { t } = useTranslation()
  const locale = useLocale()

  return (
    <section id="experience" className="bt-tile bg-white flex flex-col gap-6">
      <h2 className="bt-heading text-3xl md:text-4xl text-bt-ink">
        {t('experience.title')}
      </h2>

      <div className="grid gap-3 md:grid-cols-2">
        {experience.map((exp, i) => (
          <motion.article
            key={exp.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className="rounded-2xl border border-bt-ink/10 bg-bt-cream p-5 flex flex-col gap-3"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest text-bt-muted">
                  {exp.period}
                </div>
                <div className="bt-heading text-4xl text-bt-ink mt-1">
                  {exp.year}
                </div>
              </div>
              <span
                className={`bt-pill text-xs ${CONTRACT_STYLE[exp.contract] ?? ''}`}
              >
                {exp.contract}
              </span>
            </div>

            <div>
              <h3 className="font-semibold text-lg text-bt-ink leading-tight">
                {exp.role[locale]}
              </h3>
              <div className="text-sm text-bt-muted">
                {exp.company} · {exp.location}
              </div>
            </div>

            <p className="text-sm text-bt-ink/85 leading-relaxed">
              {exp.headline[locale]}
            </p>

            <ul className="flex flex-wrap gap-1.5 pt-1">
              {exp.tech.map((tag) => (
                <li
                  key={tag}
                  className="inline-flex rounded-full border border-bt-ink/15 bg-white px-2.5 py-0.5 text-xs text-bt-ink"
                >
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
