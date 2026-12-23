import type { Locale } from '@/i18n'

export type Localized<T = string> = Record<Locale, T>

export const profile = {
  name: 'Florian Salinas',
  email: 'florian.salinas.pro@gmail.com',
  linkedin: 'https://www.linkedin.com/in/florian-salinas-75bb51182/',
  github: 'https://github.com/florian-salinas',
  location: { en: 'Perpignan, France', fr: 'Perpignan, France' } satisfies Localized,
  photo: '/photos/florian-headshot.jpg',
  cv: '/docs/Florian_SALINAS_CV_EN.pdf',
} as const
