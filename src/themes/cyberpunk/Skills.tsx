import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'
import { HudTag } from '@/themes/cyberpunk/effects/HudTag'
import { GlitchText } from '@/themes/cyberpunk/effects/GlitchText'
import { skills } from '@/data/skills'

export function Skills() {
  const { t } = useTranslation()

  return (
    <section id="skills" className="relative cp-panel-yellow">
      {/* Top hazard stripe */}
      <div aria-hidden className="cp-hazard h-2" />

      <div className="relative mx-auto max-w-7xl px-4 md:px-8 py-24 md:py-32">
        {/* Section heading, inverted colors */}
        <div className="mb-10 flex flex-col gap-3">
          <HudTag>{t('skills.tag')}</HudTag>
          <h2 className="cp-heading text-5xl md:text-7xl text-cp-black">
            <GlitchText>{t('skills.title')}</GlitchText>
          </h2>
          <div className="cp-divider w-24" />
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, i) => (
            <motion.div
              key={group.key}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="cp-clip-corner border-2 border-cp-black bg-cp-yellow p-5 hover:bg-cp-black hover:text-cp-yellow transition-colors group"
            >
              <div className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-cp-black/70 group-hover:text-cp-yellow/70 mb-3">
                // {t(`skills.groups.${group.key}`)}
              </div>
              <ul className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center border border-cp-black/60 bg-cp-yellow px-2.5 py-1 font-mono text-xs text-cp-black group-hover:border-cp-yellow/60 group-hover:bg-cp-black group-hover:text-cp-yellow transition-colors"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom hazard stripe */}
      <div aria-hidden className="cp-hazard h-2" />
    </section>
  )
}
