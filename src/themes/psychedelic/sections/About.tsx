import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'
import { profile } from '@/data/profile'
import { useLocale } from '@/lib/useLocale'
import { PalmTree } from '../effects/PsychedelicArt'

export function PsychedelicAbout() {
  const { t } = useTranslation()
  const locale = useLocale()
  return (
    <section id="about" className="relative mt-16 md:mt-24">
      <div className="ps-card bg-ps-cream relative overflow-hidden">
        <div aria-hidden className="absolute -right-10 -top-10 w-40 md:w-56 pointer-events-none opacity-90">
          <PalmTree />
        </div>

        <h2 className="ps-bubble ps-bubble-coral text-5xl md:text-7xl mb-6">
          {t('nav.about')}
        </h2>

        <div className="grid gap-8 md:grid-cols-5 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="md:col-span-2"
          >
            <div className="rounded-[2rem] border-[3px] border-ps-ink overflow-hidden aspect-square shadow-[6px_6px_0_#1a1a1a]">
              <img src={profile.photo} alt={profile.name} className="size-full object-cover" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="md:col-span-3 flex flex-col gap-5"
          >
            <p className="text-xl md:text-2xl font-semibold leading-snug">
              {t('about.bio_p1')}
            </p>
            <p className="text-base md:text-lg leading-relaxed text-ps-ink/80">
              {t('about.bio_p2')}
            </p>
            <div className="grid gap-4 md:grid-cols-2 mt-2">
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest text-ps-ink/60 mb-1">
                  {t('about.location_label')}
                </div>
                <div className="ps-bubble text-2xl ps-bubble-coral">
                  {profile.location[locale]}
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest text-ps-ink/60 mb-1">
                  {t('about.languages_label')}
                </div>
                <div className="font-semibold text-sm leading-relaxed">
                  {t('about.languages.french')}<br />
                  {t('about.languages.english')}<br />
                  {t('about.languages.spanish')}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
