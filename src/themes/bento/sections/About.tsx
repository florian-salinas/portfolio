import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'
import { profile } from '@/data/profile'
import { useLocale } from '@/lib/useLocale'

export function BentoAbout() {
  const { t } = useTranslation()
  const locale = useLocale()

  return (
    <section
      id="about"
      className="grid gap-3 md:gap-5 md:grid-cols-5 items-stretch"
    >
      {/* Photo tile */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4 }}
        className="bt-tile md:col-span-2 bg-bt-black p-0 overflow-hidden min-h-[22rem]"
      >
        <img
          src={profile.photo}
          alt={profile.name}
          className="size-full object-cover"
        />
      </motion.div>

      {/* Bio tile */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="bt-tile md:col-span-3 bg-white text-bt-ink flex flex-col justify-between"
      >
        <div>
          <div className="text-xs font-semibold uppercase tracking-widest text-bt-muted mb-3">
            {t('about.title')}
          </div>
          <p className="text-xl md:text-2xl leading-snug text-bt-ink font-medium mb-4">
            {t('about.bio_p1')}
          </p>
          <p className="text-base md:text-lg leading-relaxed text-bt-muted">
            {t('about.bio_p2')}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-6 text-sm">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-bt-muted mb-1">
              {t('about.location_label')}
            </div>
            <div className="font-semibold text-bt-ink">
              {profile.location[locale]}
            </div>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-bt-muted mb-1">
              {t('about.languages_label')}
            </div>
            <div className="font-semibold text-bt-ink">
              {t('about.languages.french')} · {t('about.languages.english')} · {t('about.languages.spanish')}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
