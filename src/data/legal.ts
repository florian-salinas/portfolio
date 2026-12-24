import { profile } from './profile'

export const legal = {
  editor: {
    name: profile.name,
    email: profile.email,
    status: 'non-professional' as const,
    registered: false,
  },
  director: profile.name,
  host: {
    name: 'Vercel Inc.',
    address: '440 N Barranca Avenue #4133, Covina, CA 91723, United States',
    website: 'https://vercel.com',
    privacyEmail: 'privacy@vercel.com',
    euRepresentative: {
      note: 'Not publicly published by Vercel. Contact privacyEmail for GDPR Art. 27 rep inquiries.',
    },
  },
  repository: profile.github + '/portfolio',
  lastUpdated: '2026-12-24',
} as const
