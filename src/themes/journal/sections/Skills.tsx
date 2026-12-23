import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'
import { skills } from '@/data/skills'
import { SectionHeader } from '../effects/SectionHeader'
import { CrossedSwords } from '../effects/MedievalArt'

export function JournalSkills() {
  const { t } = useTranslation()

  return (
    <section id="skills" className="jl-card mt-6 relative">
      <SectionHeader
        number="03"
        title={t('journal.stack.title')}
        italic={t('journal.stack.italic')}
      />

      <div className="absolute top-8 right-8 hidden md:block">
        <CrossedSwords className="size-20 jl-art opacity-70" />
      </div>

      <div className="flex flex-col gap-8 max-w-4xl">
        {skills.map((group, i) => (
          <motion.div
            key={group.key}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="grid gap-3 md:grid-cols-4"
          >
            <div className="jl-label md:col-span-1 pt-1">
              {t(`skills.groups.${group.key}`)}
            </div>
            <p className="md:col-span-3 jl-serif text-lg md:text-xl text-jl-ink leading-snug">
              {group.items.map((item, idx) => (
                <span key={item}>
                  {item}
                  {idx < group.items.length - 1 && (
                    <span className="mx-2 text-jl-muted">·</span>
                  )}
                </span>
              ))}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
