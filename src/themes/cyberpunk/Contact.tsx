import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'
import { Mail, MapPin } from 'lucide-react'
import type { ComponentType, SVGProps } from 'react'
import { SectionHeading } from '@/themes/cyberpunk/effects/SectionHeading'
import { LinkedinIcon, GithubIcon } from '@/components/effects/BrandIcons'
import { profile } from '@/data/profile'
import { useLocale } from '@/lib/useLocale'

type Item = {
  key: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
  value: string
  href?: string
}

export function Contact() {
  const { t } = useTranslation()
  const locale = useLocale()

  const items: Item[] = [
    { key: 'email', icon: Mail, value: profile.email, href: `mailto:${profile.email}` },
    { key: 'linkedin', icon: LinkedinIcon, value: 'florian-salinas', href: profile.linkedin },
    { key: 'github', icon: GithubIcon, value: 'florian-salinas', href: profile.github },
    { key: 'location', icon: MapPin, value: profile.location[locale] },
  ]

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-4 md:px-8">
        <SectionHeading
          tag={t('contact.tag')}
          title={t('contact.title')}
          align="center"
          className="items-center"
        />

        <p className="text-center text-lg text-cp-yellow/80 max-w-2xl mx-auto mb-12">
          {t('contact.intro')}
        </p>

        <div className="grid gap-4 md:grid-cols-2">
          {items.map((it, i) => {
            const Icon = it.icon
            const content = (
              <div className="flex items-center gap-4 border border-cp-yellow/40 bg-cp-void/50 p-5 group-hover:border-cp-yellow transition-colors cp-clip-corner">
                <Icon className="size-5 text-cp-yellow shrink-0" aria-hidden />
                <div className="flex-1 min-w-0">
                  <div className="cp-tag mb-0.5">
                    {t(`contact.${it.key}`)}
                  </div>
                  <div className="font-mono text-sm md:text-base text-cp-yellow truncate">
                    {it.value}
                  </div>
                </div>
              </div>
            )
            return (
              <motion.div
                key={it.key}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                {it.href ? (
                  <a
                    href={it.href}
                    target={it.href.startsWith('http') ? '_blank' : undefined}
                    rel={it.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="group block"
                  >
                    {content}
                  </a>
                ) : (
                  <div className="group">{content}</div>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
