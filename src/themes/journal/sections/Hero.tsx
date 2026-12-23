import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { profile } from '@/data/profile'
import { SectionHeader } from '../effects/SectionHeader'
import { HireStamp } from '../effects/HireStamp'
import { Knight } from '../effects/MedievalArt'

export function JournalHero() {
  const { t } = useTranslation()
  return (
    <section id="top" className="jl-card mt-6 relative">
      {/* Wax-seal stamp top-right corner of the intro box */}
      <div className="absolute top-5 right-5 md:top-7 md:right-7 z-10">
        <HireStamp size={110} />
      </div>

      <SectionHeader
        number="01"
        title={t('journal.hero.title')}
        italic={t('journal.hero.italic')}
      />

      <div className="grid gap-6 md:grid-cols-5 items-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="md:col-span-3 flex flex-col gap-6"
        >
          <p className="jl-serif text-xl md:text-2xl text-jl-ink leading-relaxed">
            {t('journal.hero.p1')}
          </p>
          <p className="text-base md:text-lg text-jl-muted leading-relaxed">
            {t('journal.hero.p2')}
          </p>

          <div className="flex flex-wrap gap-5 text-base">
            <a href="#projects" className="jl-link inline-flex items-center gap-1">
              {t('nav.projects')} <ArrowRight className="size-4" aria-hidden />
            </a>
            <a href="#experience" className="jl-link inline-flex items-center gap-1">
              {t('nav.experience')} <ArrowRight className="size-4" aria-hidden />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="jl-link inline-flex items-center gap-1"
            >
              {t('nav.contact')} <ArrowRight className="size-4" aria-hidden />
            </a>
            <a
              href={profile.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="jl-link"
            >
              {t('journal.hero.cv')} ↗
            </a>
          </div>
        </motion.div>

        <div className="md:col-span-2 flex justify-center items-center">
          <Knight className="w-52 md:w-64 jl-art opacity-85" />
        </div>
      </div>
    </section>
  )
}
