import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'
import { skills } from '@/data/skills'

export function BentoSkills() {
  const { t } = useTranslation()

  return (
    <section id="skills" className="grid gap-3 md:gap-5 md:grid-cols-3">
      {skills.map((group, i) => (
        <motion.div
          key={group.key}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, delay: i * 0.06 }}
          className={`bt-tile ${
            i === 0
              ? 'bg-bt-black text-white md:col-span-1'
              : i === 1
              ? 'bg-white text-bt-ink md:col-span-2'
              : 'bg-bt-pink text-bt-ink'
          }`}
        >
          <div className="text-xs font-semibold uppercase tracking-widest opacity-60 mb-3">
            {t(`skills.groups.${group.key}`)}
          </div>
          <ul className="flex flex-wrap gap-2">
            {group.items.map((item) => (
              <li
                key={item}
                className={`bt-pill text-sm ${
                  i === 0 ? '!bg-white !text-bt-ink' : ''
                }`}
              >
                {item}
              </li>
            ))}
          </ul>
        </motion.div>
      ))}
    </section>
  )
}
