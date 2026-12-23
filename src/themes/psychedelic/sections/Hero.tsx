import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { profile } from '@/data/profile'
import { Mountain, PalmTree, Tentacle } from '../effects/PsychedelicArt'
import {
  CloudStrip,
  LeafTop,
  ScrollSun,
  WaveHorizon,
} from '../effects/SceneDecorations'

export function PsychedelicHero() {
  const { t } = useTranslation()
  return (
    <section
      id="top"
      className="relative overflow-hidden rounded-[2.5rem] border-[3px] border-ps-ink mt-4"
      style={{ background: 'var(--ps-teal)' }}
    >
      {/* Sky scene */}
      <LeafTop />
      <CloudStrip />

      {/* Spinning sun on mountain */}
      <ScrollSun
        size={200}
        className="absolute left-[12%] top-1/2 -translate-y-6 z-10 pointer-events-none"
        spinRatio={0.35}
      />

      {/* Content */}
      <div className="relative z-20 px-6 md:px-12 pt-24 pb-56 md:pt-28 md:pb-72 flex flex-col items-center text-center gap-6 min-h-[70vh]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-3"
        >
          <span className="text-sm md:text-base font-semibold uppercase tracking-widest text-ps-cream drop-shadow-[2px_2px_0_#1a1a1a]">
            {t('psychedelic.hero.eyebrow')}
          </span>
          <h1 className="ps-bubble ps-bubble-yellow text-6xl sm:text-7xl md:text-[8rem] leading-none">
            {profile.name.split(' ')[0]}
          </h1>
          <h1 className="ps-bubble text-6xl sm:text-7xl md:text-[8rem] leading-none">
            {profile.name.split(' ')[1]}
          </h1>
          <p className="mt-4 max-w-xl text-lg md:text-xl font-semibold text-ps-cream drop-shadow-[2px_2px_0_#1a1a1a]">
            {t('psychedelic.hero.tagline')}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-3 mt-4"
        >
          <a href="#projects" className="ps-pill ps-pill-coral">
            {t('psychedelic.hero.cta_work')} <ArrowUpRight className="size-4" aria-hidden />
          </a>
          <a href={`mailto:${profile.email}`} className="ps-pill ps-pill-pink">
            {t('psychedelic.hero.cta_contact')}
          </a>
        </motion.div>
      </div>

      {/* Ocean + horizon decorations */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-56 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent 0%, var(--ps-teal-deep) 35%, var(--ps-purple) 100%)' }}
      />
      <WaveHorizon />

      {/* Mountain on left */}
      <div aria-hidden className="absolute left-0 bottom-20 w-80 md:w-[28rem] pointer-events-none z-10">
        <Mountain />
      </div>

      {/* Palm tree bottom-right */}
      <div aria-hidden className="absolute right-6 bottom-12 w-28 md:w-40 pointer-events-none z-10">
        <PalmTree />
      </div>

      {/* Tentacle emerging from ocean */}
      <div
        aria-hidden
        className="absolute left-[40%] bottom-8 w-14 md:w-20 pointer-events-none z-10 ps-wiggle"
      >
        <Tentacle />
      </div>
    </section>
  )
}
