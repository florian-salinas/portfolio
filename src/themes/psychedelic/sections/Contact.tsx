import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'
import { Mail, MapPin } from 'lucide-react'
import { profile } from '@/data/profile'
import { useLocale } from '@/lib/useLocale'
import { LinkedinIcon, GithubIcon } from '@/components/effects/BrandIcons'
import { ScrollSun } from '../effects/SceneDecorations'

export function PsychedelicContact() {
  const { t } = useTranslation()
  const locale = useLocale()
  return (
    <section id="contact" className="relative mt-16 md:mt-24">
      <div className="ps-card bg-ps-teal-deep text-ps-cream relative overflow-hidden">
        <ScrollSun
          size={160}
          className="absolute -top-16 -right-10 pointer-events-none"
          spinRatio={-0.45}
        />

        <h2 className="ps-bubble text-5xl md:text-7xl mb-6">
          {t('nav.contact')}
        </h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4 }}
          className="text-lg md:text-xl font-semibold max-w-2xl mb-8 drop-shadow-[2px_2px_0_#1a1a1a]"
        >
          {t('contact.intro')}
        </motion.p>

        <div className="grid gap-3 md:grid-cols-2 max-w-2xl">
          <a
            href={`mailto:${profile.email}`}
            className="ps-pill ps-pill-coral justify-start text-base normal-case"
          >
            <Mail className="size-4" aria-hidden /> {profile.email}
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="ps-pill ps-pill-pink justify-start text-base normal-case"
          >
            <LinkedinIcon className="size-4" /> LinkedIn
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="ps-pill justify-start text-base normal-case"
          >
            <GithubIcon className="size-4" /> GitHub
          </a>
          <span className="ps-pill ps-pill-purple justify-start text-base normal-case">
            <MapPin className="size-4" aria-hidden /> {profile.location[locale]}
          </span>
        </div>
      </div>
    </section>
  )
}
