import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'
import { Mail, MapPin, ArrowUpRight } from 'lucide-react'
import { profile } from '@/data/profile'
import { useLocale } from '@/lib/useLocale'
import { LinkedinIcon, GithubIcon } from '@/components/effects/BrandIcons'
import { SectionHeader } from '../effects/SectionHeader'
import { Axe } from '../effects/MedievalArt'

export function JournalContact() {
  const { t } = useTranslation()
  const locale = useLocale()

  return (
    <section id="contact" className="jl-card mt-6 relative">
      <SectionHeader
        number="06"
        title={t('journal.contact.title')}
        italic={t('journal.contact.italic')}
      />

      <div className="absolute top-8 right-8 hidden md:block">
        <Axe className="h-24 jl-art opacity-70" />
      </div>

      <div className="grid gap-8 md:grid-cols-5">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="md:col-span-3 flex flex-col gap-5"
        >
          <p className="jl-serif text-xl md:text-2xl text-jl-ink leading-snug">
            {t('contact.intro')}
          </p>
          <ul className="flex flex-col gap-2">
            <li>
              <a
                href={`mailto:${profile.email}`}
                className="jl-link inline-flex items-center gap-2 text-lg"
              >
                <Mail className="size-4" aria-hidden /> {profile.email}
              </a>
            </li>
            <li>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="jl-link inline-flex items-center gap-2 text-lg"
              >
                <LinkedinIcon className="size-4" /> LinkedIn ↗
              </a>
            </li>
            <li>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="jl-link inline-flex items-center gap-2 text-lg"
              >
                <GithubIcon className="size-4" /> GitHub ↗
              </a>
            </li>
            <li>
              <a
                href={profile.cv}
                target="_blank"
                rel="noopener noreferrer"
                className="jl-link inline-flex items-center gap-2 text-lg"
              >
                <ArrowUpRight className="size-4" aria-hidden /> {t('journal.hero.cv')} ↗
              </a>
            </li>
            <li className="text-jl-muted inline-flex items-center gap-2 text-lg">
              <MapPin className="size-4" aria-hidden /> {profile.location[locale]}
            </li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="md:col-span-2 flex items-center justify-center"
        >
          {/* Reused stamp as the "signed, sealed" closer */}
          <div className="relative">
            <svg
              viewBox="0 0 200 200"
              width={200}
              height={200}
              className="jl-stamp jl-art"
              aria-hidden
            >
              <defs>
                <path
                  id="jl-contact-stamp"
                  d="M 100,100 m -74,0 a 74,74 0 1,1 148,0 a 74,74 0 1,1 -148,0"
                />
              </defs>
              <circle cx="100" cy="100" r="88" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.35" />
              <text fontFamily="var(--font-mono-active)" fontSize="13" letterSpacing="4" fill="currentColor">
                <textPath href="#jl-contact-stamp" startOffset="0">
                  {`${t('journal.closer')} · ${t('journal.closer')} · `}
                </textPath>
              </text>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="jl-serif font-bold text-2xl leading-none">
                F · S
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
