import type { Localized } from './profile'

export type Project = {
  id: string
  name: string
  wip: boolean
  stack: string[]
  url?: string
  repo?: string
  tagline: Localized
  description: Localized
}

export const projects: Project[] = [
  {
    id: 'massbeat',
    name: 'MASSBEAT',
    wip: false,
    stack: ['Payload CMS', 'React', 'Tailwind CSS', 'shadcn/ui', 'PostgreSQL', 'Docker', 'Dokploy'],
    url: 'https://massbeat.fr/',
    tagline: {
      en: 'One-page hub for a musical act',
      fr: 'Hub une-page pour un groupe de musique',
    },
    description: {
      en: 'A one-page hub for Massbeat that brings tour dates, merch, photos and booking details together so fans and promoters can act in one scroll.',
      fr: 'Un hub une-page qui regroupe dates de tournée, merch, photos et contacts booking pour que fans et programmateurs puissent agir en un seul scroll.',
    },
  },
  {
    id: 'musicae',
    name: 'MUSICAE',
    wip: true,
    stack: ['Laravel', 'Vite', 'React', 'TypeScript'],
    tagline: {
      en: 'Gamified music theory learning SaaS',
      fr: 'SaaS gamifié d’apprentissage du solfège',
    },
    description: {
      en: 'A gamified SaaS platform based on the French conservatory curriculum that makes learning and practicing music theory (solfège) simple and engaging for students and beginners.',
      fr: 'Une plateforme SaaS gamifiée fondée sur le cursus des conservatoires français qui rend l’apprentissage et la pratique du solfège simples et engageants pour les élèves comme pour les débutants.',
    },
  },
]
