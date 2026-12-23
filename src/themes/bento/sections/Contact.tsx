import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'
import { Mail, MapPin, ArrowUpRight } from 'lucide-react'
import { profile } from '@/data/profile'
import { LinkedinIcon, GithubIcon } from '@/components/effects/BrandIcons'
import { useLocale } from '@/lib/useLocale'

export function BentoContact() {
  const { t } = useTranslation()
  const locale = useLocale()

  return (
    <section
      id="contact"
      className="grid gap-3 md:gap-5 md:grid-cols-5 items-stretch"
    >
      {/* Main CTA tile */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4 }}
        className="bt-tile md:col-span-3 bg-bt-pink text-bt-ink flex flex-col justify-between min-h-[18rem]"
      >
        <div>
          <h2 className="bt-heading text-4xl md:text-5xl mb-4">
            {t('contact.title_bento')}
          </h2>
          <p className="text-base md:text-lg text-bt-ink/80 max-w-md">
            {t('contact.intro')}
          </p>
        </div>
        <a
          href={`mailto:${profile.email}`}
          className="bt-pill bt-pill-dark inline-flex items-center gap-2 text-base self-start px-5 py-3"
        >
          {t('contact.cta_bento')}
          <ArrowUpRight className="size-4" aria-hidden />
        </a>
      </motion.div>

      {/* Compact contact links */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="md:col-span-2 flex flex-col gap-3 md:gap-5"
      >
        <a
          href={`mailto:${profile.email}`}
          className="bt-tile bg-white text-bt-ink flex items-center gap-3 flex-1 min-h-[6rem] hover:bg-bt-cream"
        >
          <Mail className="size-5" aria-hidden />
          <span className="font-semibold truncate">{profile.email}</span>
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="bt-tile bg-bt-blue text-white flex items-center gap-3 flex-1 min-h-[6rem]"
        >
          <LinkedinIcon className="size-5" />
          <span className="font-semibold">LinkedIn</span>
        </a>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="bt-tile bg-bt-black text-white flex items-center gap-3 flex-1 min-h-[6rem]"
        >
          <GithubIcon className="size-5" />
          <span className="font-semibold">GitHub</span>
        </a>
        <div className="bt-tile bg-bt-cream text-bt-ink flex items-center gap-3 flex-1 min-h-[6rem]">
          <MapPin className="size-5" aria-hidden />
          <span className="font-semibold">{profile.location[locale]}</span>
        </div>
      </motion.div>
    </section>
  )
}
