import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'
import { profile } from '@/data/profile'
import { useLocale } from '@/lib/useLocale'
import { SectionHeader } from '../effects/SectionHeader'
import { DitherImage } from '../effects/DitherImage'

export function JournalAbout() {
  const { t } = useTranslation()
  const locale = useLocale()
  return (
    <section id="about" className="jl-card mt-6">
      <SectionHeader
        number="04"
        title={t('journal.who.title')}
        italic={t('journal.who.italic')}
      />

      <div className="grid gap-10 md:grid-cols-5 items-start">
        {/* Portrait with dither */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="md:col-span-2"
        >
          <div className="jl-portrait-frame max-w-xs">
            <div className="aspect-[3/4] overflow-hidden rounded bg-jl-paper">
              <DitherImage
                src={profile.photo}
                alt={profile.name}
                width={480}
                threshold={128}
                contrast={1.4}
                className="size-full object-cover"
              />
            </div>
          </div>
          <div className="jl-italic text-sm mt-3 max-w-xs">
            {t('journal.who.caption')}
          </div>
        </motion.div>

        {/* Bio */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="md:col-span-3 flex flex-col gap-5"
        >
          <p className="jl-serif text-xl md:text-2xl text-jl-ink leading-snug">
            {t('about.bio_p1')}
          </p>
          <p className="text-base md:text-lg text-jl-muted leading-relaxed">
            {t('about.bio_p2')}
          </p>

          <div className="mt-4 grid gap-4 border-t border-jl-rule pt-5 text-sm">
            <div className="flex gap-4">
              <span className="jl-label min-w-32">{t('about.location_label')}</span>
              <span className="jl-serif text-jl-ink">{profile.location[locale]}</span>
            </div>
            <div className="flex gap-4">
              <span className="jl-label min-w-32">{t('about.languages_label')}</span>
              <span className="jl-serif text-jl-ink">
                {t('about.languages.french')} · {t('about.languages.english')} · {t('about.languages.spanish')}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
