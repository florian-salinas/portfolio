import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'
import { experience } from '@/data/experience'
import { useLocale } from '@/lib/useLocale'
import { SectionHeader } from '../effects/SectionHeader'
import { Castle } from '../effects/MedievalArt'

export function JournalExperience() {
  const { t } = useTranslation()
  const locale = useLocale()

  return (
    <section id="experience" className="jl-card mt-6 relative">
      <SectionHeader
        number="05"
        title={t('journal.career.title')}
        italic={t('journal.career.italic')}
      />

      <div className="absolute top-8 right-8 hidden md:block">
        <Castle className="w-40 jl-art opacity-80" />
      </div>

      <ol className="flex flex-col gap-8 relative">
        {experience.map((exp, i) => (
          <motion.li
            key={exp.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className="grid gap-5 md:grid-cols-6 items-start pb-8 border-b border-jl-rule last:border-b-0"
          >
            <div className="md:col-span-1">
              <div className="jl-serif text-5xl md:text-6xl font-bold text-jl-ink leading-none">
                {exp.year}
              </div>
              <div className="jl-label mt-2">{exp.period}</div>
            </div>

            <div className="md:col-span-4 flex flex-col gap-2">
              <h3 className="jl-serif text-2xl md:text-3xl font-bold text-jl-ink leading-tight">
                {exp.role[locale]}
              </h3>
              <div className="jl-italic text-base">
                {exp.company} · {exp.location}
              </div>
              <p className="text-base text-jl-ink leading-relaxed mt-1">
                {exp.headline[locale]}
              </p>
              <div className="jl-label mt-2">{exp.tech.join(' · ')}</div>
            </div>

            <div className="md:col-span-1 flex md:justify-end">
              <span className="jl-label border border-jl-rule rounded-full px-3 py-1">
                {exp.contract}
              </span>
            </div>
          </motion.li>
        ))}
      </ol>
    </section>
  )
}
