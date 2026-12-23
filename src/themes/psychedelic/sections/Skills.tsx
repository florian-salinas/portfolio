import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'
import { skills } from '@/data/skills'
import { BobbingDaisy } from '../effects/SceneDecorations'

const GROUP_BG = [
  'bg-ps-yellow',
  'bg-ps-coral text-ps-cream',
  'bg-ps-pink text-ps-cream',
  'bg-ps-green',
  'bg-ps-purple text-ps-cream',
] as const

export function PsychedelicSkills() {
  const { t } = useTranslation()
  return (
    <section id="skills" className="relative mt-16 md:mt-24">
      <div className="flex items-center gap-4 mb-8">
        <h2 className="ps-bubble ps-bubble-yellow text-5xl md:text-7xl">
          {t('nav.skills')}
        </h2>
        <BobbingDaisy size={56} />
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {skills.map((group, i) => (
          <motion.div
            key={group.key}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className={`ps-card ${GROUP_BG[i % GROUP_BG.length]}`}
          >
            <h3 className="ps-bubble text-2xl md:text-3xl mb-4">
              {t(`skills.groups.${group.key}`)}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item} className="ps-chip bg-ps-cream text-ps-ink">
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
