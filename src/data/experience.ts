import type { Localized } from './profile'

export type Experience = {
  id: string
  period: string
  year: string
  company: string
  location: string
  contract: 'Freelance' | 'CDI' | 'CDD'
  role: Localized
  domain: Localized
  headline: Localized
  tech: string[]
}

export const experience: Experience[] = [
  {
    id: 'freelance-2025',
    period: '09/2025 — 10/2026',
    year: '2025',
    company: 'Freelance',
    location: 'Perpignan',
    contract: 'Freelance',
    role: {
      en: 'Full-Stack Software Engineer',
      fr: 'Ingénieur Logiciel Full-Stack',
    },
    domain: {
      en: 'Independent engagements · SaaS & web products',
      fr: 'Missions indépendantes · SaaS & produits web',
    },
    headline: {
      en: 'Architected a music SaaS from scratch and shipped a high-performance band website end-to-end.',
      fr: 'Architecture d’un SaaS musical from scratch et livraison d’un site vitrine haute performance pour un groupe.',
    },
    tech: ['Payload CMS', 'React', 'PostgreSQL', 'Docker', 'Dokploy'],
  },
  {
    id: 'employee-connections-2023',
    period: '02/2023 — 07/2025',
    year: '2023',
    company: 'Employee Connections',
    location: 'Paris',
    contract: 'CDI',
    role: { en: 'Full-Stack Engineer', fr: 'Ingénieur Full-Stack' },
    domain: {
      en: 'Recruitment & talent acquisition SaaS',
      fr: 'SaaS de recrutement & acquisition de talents',
    },
    headline: {
      en: 'Co-led modernization of a CakePHP 2.3 monolith to 5.0, shipped a live-chat module, and owned a major UI overhaul.',
      fr: 'Co-pilote de la modernisation d’un monolithe CakePHP 2.3 vers 5.0, livraison d’un module de chat en direct et refonte UI majeure.',
    },
    tech: ['PHP', 'CakePHP', 'React', 'TypeScript', 'Docker', 'CircleCI'],
  },
  {
    id: 'numeric-wave-2022',
    period: '07/2022 — 08/2022',
    year: '2022',
    company: 'Numeric Wave',
    location: 'Perpignan',
    contract: 'CDD',
    role: { en: 'Front-End Developer', fr: 'Développeur Front-End' },
    domain: {
      en: 'B2B SaaS for agricultural commerce',
      fr: 'SaaS B2B pour le commerce agricole',
    },
    headline: {
      en: 'Designed and shipped a sales management dashboard tailored to non-technical growers.',
      fr: 'Conception et livraison d’un dashboard de gestion des ventes pour producteurs non-techniques.',
    },
    tech: ['React', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: 'ir-oui-come-2019',
    period: '01/2019 — 01/2022',
    year: '2019',
    company: 'Ir Oui Come',
    location: 'Perpignan',
    contract: 'CDI',
    role: { en: 'Full-Stack Developer', fr: 'Développeur Full-Stack' },
    domain: {
      en: 'Accommodation booking SaaS',
      fr: 'SaaS de réservation d’hébergements',
    },
    headline: {
      en: 'Built an end-to-end booking platform — property discovery, checkout, payments and third-party sync.',
      fr: 'Plateforme de réservation de bout en bout — découverte, paiement et synchronisation d’API tierces.',
    },
    tech: ['PHP', 'JavaScript', 'MySQL', 'Stripe', 'REST APIs'],
  },
]
