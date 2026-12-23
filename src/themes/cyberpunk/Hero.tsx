import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'
import { ArrowDown, Mail } from 'lucide-react'
import { GlitchText } from '@/themes/cyberpunk/effects/GlitchText'
import { HudTag } from '@/themes/cyberpunk/effects/HudTag'
import { profile } from '@/data/profile'

const BOOT_KEYS = ['l1', 'l2', 'l3', 'l4'] as const

export function Hero() {
  const { t } = useTranslation()
  const [visibleLines, setVisibleLines] = useState(0)

  useEffect(() => {
    if (visibleLines >= BOOT_KEYS.length) return
    const id = window.setTimeout(() => setVisibleLines((n) => n + 1), 350)
    return () => window.clearTimeout(id)
  }, [visibleLines])

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16"
    >
      {/* Angular yellow accent shape */}
      <div
        aria-hidden
        className="absolute -right-32 top-1/3 h-[42rem] w-[42rem] opacity-10 blur-3xl"
        style={{
          background:
            'conic-gradient(from 90deg at 50% 50%, var(--cp-yellow), transparent 60%)',
        }}
      />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 md:px-8">
        {/* HUD bar — coord + system status, flanks the SYSTEM:ONLINE tag below */}
        <div
          aria-hidden
          className="mb-8 flex items-center justify-between gap-4 font-mono text-[0.65rem] uppercase tracking-[0.3em]"
        >
          <span className="text-cp-cyan/70 whitespace-nowrap">
            <span className="text-cp-cyan/40">// </span>
            <span className="hidden sm:inline">N 42°41′ · E 2°53′ · </span>
            PERPIGNAN
          </span>
          <span className="text-cp-magenta/70 whitespace-nowrap flex items-center gap-1.5">
            <span className="inline-block size-1.5 bg-cp-green rounded-full animate-pulse" />
            <span className="hidden sm:inline">CORE/V1 · </span>
            NODE_ACTIVE
          </span>
        </div>

        <div className="flex flex-col gap-6">
          <HudTag>{t('hero.tag')}</HudTag>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="cp-heading cp-flicker text-[clamp(3rem,10vw,9rem)] leading-[0.9] text-cp-yellow"
          >
            <GlitchText>FLORIAN</GlitchText>
            <br />
            <GlitchText>SALINAS</GlitchText>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex items-center gap-4"
          >
            <span className="h-[2px] w-16 bg-cp-yellow" />
            <span className="font-mono text-sm md:text-base uppercase tracking-[0.3em] text-cp-yellow">
              {t('hero.role')}
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="max-w-xl text-lg md:text-xl text-cp-yellow/80 leading-relaxed"
          >
            {t('hero.tagline')}
          </motion.p>

          {/* Boot sequence terminal */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0, duration: 0.4 }}
            className="mt-2 border border-cp-yellow/30 bg-cp-void/60 p-4 font-mono text-[0.78rem] md:text-sm text-cp-green max-w-lg"
          >
            {BOOT_KEYS.slice(0, visibleLines).map((k) => (
              <div key={k}>{t(`hero.boot.${k}`)}</div>
            ))}
            {visibleLines < BOOT_KEYS.length && (
              <span className="inline-block w-2 h-4 bg-cp-green animate-pulse" />
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.5 }}
            className="mt-4 flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              className="cp-clip-corner inline-flex items-center gap-2 bg-cp-yellow px-6 py-3 font-mono text-sm uppercase tracking-widest text-cp-black hover:brightness-110 transition-all"
            >
              <ArrowDown className="size-4" aria-hidden />
              {t('hero.cta_projects')}
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="cp-clip-corner inline-flex items-center gap-2 border border-cp-yellow bg-transparent px-6 py-3 font-mono text-sm uppercase tracking-widest text-cp-yellow hover:bg-cp-yellow hover:text-cp-black transition-all"
            >
              <Mail className="size-4" aria-hidden />
              {t('hero.cta_contact')}
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom edge HUD line */}
      <div
        aria-hidden
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent 0, var(--cp-yellow) 20%, var(--cp-yellow) 80%, transparent 100%)',
          opacity: 0.5,
        }}
      />
    </section>
  )
}
