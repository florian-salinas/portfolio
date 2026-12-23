import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'
import { SectionHeading } from '@/themes/cyberpunk/effects/SectionHeading'
import { LBracketFrame } from '@/themes/cyberpunk/effects/LBracketFrame'
import { profile } from '@/data/profile'
import { useLocale } from '@/lib/useLocale'

export function About() {
  const { t } = useTranslation()
  const locale = useLocale()

  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading tag={t('about.tag')} title={t('about.title')} />

        <div className="grid gap-12 md:grid-cols-5 md:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2"
          >
            <LBracketFrame className="p-4">
              <img
                src={profile.photo}
                alt={profile.name}
                className="aspect-[3/4] w-full object-cover grayscale contrast-125 hover:grayscale-0 transition-all duration-500"
              />
              <div className="mt-3 flex items-center justify-between font-mono text-[0.65rem] uppercase tracking-[0.25em] text-cp-yellow/60">
                <span>// ID.PHOTO</span>
                <span>REC_01</span>
              </div>
            </LBracketFrame>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="md:col-span-3 flex flex-col gap-6"
          >
            <p className="text-lg md:text-xl text-cp-yellow/90 leading-relaxed">
              {t('about.bio_p1')}
            </p>
            <p className="text-base md:text-lg text-cp-yellow/70 leading-relaxed">
              {t('about.bio_p2')}
            </p>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-cp-yellow/20 pt-6">
              <div>
                <div className="cp-tag mb-2">{t('about.location_label')}</div>
                <div className="font-mono text-lg text-cp-yellow">
                  {profile.location[locale]}
                </div>
              </div>
              <div>
                <div className="cp-tag mb-2">{t('about.languages_label')}</div>
                <ul className="font-mono text-sm text-cp-yellow/90 space-y-1">
                  <li>{t('about.languages.french')}</li>
                  <li>{t('about.languages.english')}</li>
                  <li>{t('about.languages.spanish')}</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
