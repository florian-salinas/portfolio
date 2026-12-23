import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'
import { ArrowRight, Mail } from 'lucide-react'
import { useLocale } from '@/lib/useLocale'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'

/**
 * Hero + sibling tiles: the big orange hero fills the left column, and the
 * right column stacks a blue project tile over a dark band-style tile (first
 * two projects featured). Matches the reference bento screenshot shape.
 */
export function BentoHero() {
  const { t } = useTranslation()
  const locale = useLocale()
  const first = projects[0]
  const second = projects[1]

  return (
    <section id="top" className="grid gap-3 md:gap-5 md:grid-cols-3">
      {/* Big orange hero tile */}
      <motion.article
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bt-tile bg-bt-orange text-bt-ink md:col-span-2 min-h-[26rem] flex flex-col justify-between relative"
      >
        <div className="flex flex-col gap-6">
          <h1 className="bt-heading text-5xl sm:text-6xl md:text-7xl">
            {t('hero.headline_bento.l1')}
            <br />
            {t('hero.headline_bento.l2')}
            <br />
            {t('hero.headline_bento.l3')}
          </h1>
          <p className="max-w-md text-base md:text-lg text-bt-ink/85">
            {t('hero.tagline')}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-6">
          <a
            href="#projects"
            className="bt-pill bt-pill-dark inline-flex items-center gap-2 px-5 py-3 text-base"
          >
            {t('hero.cta_projects')}
            <ArrowRight className="size-4" aria-hidden />
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="bt-pill inline-flex items-center gap-2 px-5 py-3 text-base"
          >
            <Mail className="size-4" aria-hidden />
            {t('hero.cta_contact')}
          </a>
        </div>
      </motion.article>

      {/* Right column — two stacked project tiles */}
      <div className="flex flex-col gap-3 md:gap-5">
        {/* Blue project tile */}
        <motion.a
          href={first?.url ?? '#projects'}
          target={first?.url ? '_blank' : undefined}
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bt-tile bg-bt-blue text-white flex-1 min-h-[12rem]"
        >
          <div
            aria-hidden
            className="bt-dots size-24 text-white/60 absolute top-5 right-5 rounded-xl"
          />
          <div className="relative mt-8">
            <h3 className="bt-heading text-2xl md:text-3xl">{first?.name}</h3>
            <p className="mt-2 text-sm md:text-base text-white/85 line-clamp-3">
              {first?.tagline[locale]}
            </p>
          </div>
        </motion.a>

        {/* Dark project tile */}
        <motion.a
          href={second?.url ?? '#projects'}
          target={second?.url ? '_blank' : undefined}
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bt-tile bg-bt-black text-white flex-1 min-h-[12rem]"
        >
          <div aria-hidden className="flex items-end h-16 gap-1 mb-4">
            {[6, 10, 14, 8, 12, 16, 10, 14, 8, 12, 6, 10, 14].map((h, i) => (
              <span
                key={i}
                className="w-1.5 bg-bt-orange rounded-full"
                style={{ height: `${h * 4}px` }}
              />
            ))}
          </div>
          <h3 className="bt-heading text-2xl md:text-3xl">{second?.name}</h3>
          <p className="mt-2 text-sm md:text-base text-white/80 line-clamp-3">
            {second?.tagline[locale]}
          </p>
        </motion.a>
      </div>
    </section>
  )
}
