import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'
import { SectionHeading } from '@/themes/cyberpunk/effects/SectionHeading'
import { experience } from '@/data/experience'
import { useLocale } from '@/lib/useLocale'

const CONTRACT_COLOR: Record<string, string> = {
  Freelance: 'text-cp-magenta border-cp-magenta/60',
  CDI: 'text-cp-cyan border-cp-cyan/60',
  CDD: 'text-cp-green border-cp-green/60',
}

export function Experience() {
  const { t } = useTranslation()
  const locale = useLocale()

  return (
    <section id="experience" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading tag={t('experience.tag')} title={t('experience.title')} />

        <div className="grid gap-6 md:grid-cols-2">
          {experience.map((exp, i) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="cp-clip-corner group relative border border-cp-yellow/40 bg-cp-void/70 p-6 hover:border-cp-yellow transition-colors flex flex-col gap-4"
            >
              {/* Top row: year + contract chip */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <div className="font-mono text-[0.65rem] uppercase tracking-[0.3em] text-cp-yellow/60">
                    // JOB.{String(experience.length - i).padStart(2, '0')}
                  </div>
                  <div className="font-mono text-4xl md:text-5xl font-bold leading-none text-cp-yellow">
                    {exp.year}
                  </div>
                  <div className="font-mono text-[0.65rem] uppercase tracking-widest text-cp-yellow/50">
                    {exp.period}
                  </div>
                </div>
                <span
                  className={`cp-clip-corner border px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-widest ${
                    CONTRACT_COLOR[exp.contract] ?? 'text-cp-yellow border-cp-yellow/60'
                  }`}
                >
                  {exp.contract}
                </span>
              </div>

              {/* Role + company */}
              <div>
                <h3 className="cp-heading text-xl md:text-2xl text-cp-yellow leading-tight">
                  {exp.role[locale]}
                </h3>
                <div className="mt-1 flex flex-wrap items-baseline gap-x-3 font-mono text-sm text-cp-yellow/80">
                  <span className="uppercase tracking-widest">{exp.company}</span>
                  <span className="text-cp-yellow/40">· {exp.location}</span>
                </div>
              </div>

              {/* Domain tagline */}
              <div className="font-mono text-xs text-cp-cyan/80 italic">
                {exp.domain[locale]}
              </div>

              {/* Headline */}
              <p className="text-sm md:text-base text-cp-yellow/90 leading-relaxed">
                {exp.headline[locale]}
              </p>

              {/* Tech chips */}
              <ul className="flex flex-wrap gap-1.5 mt-auto pt-2 border-t border-cp-yellow/20">
                {exp.tech.map((tag) => (
                  <li
                    key={tag}
                    className="inline-flex border border-cp-yellow/30 px-2 py-0.5 font-mono text-[0.7rem] text-cp-yellow/80"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
