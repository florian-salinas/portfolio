export type SkillGroupKey =
  | 'frontend'
  | 'backend'
  | 'database'
  | 'testing'
  | 'devops'

export type SkillGroup = {
  key: SkillGroupKey
  items: string[]
}

export const skills: SkillGroup[] = [
  {
    key: 'frontend',
    items: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS'],
  },
  {
    key: 'backend',
    items: ['Node.js', 'PHP', 'Laravel', 'CakePHP', 'GraphQL'],
  },
  {
    key: 'database',
    items: ['PostgreSQL', 'MySQL', 'Drizzle ORM', 'Eloquent', 'Firestore'],
  },
  {
    key: 'testing',
    items: ['Playwright', 'PHPUnit', 'Unit tests', 'Integration tests'],
  },
  {
    key: 'devops',
    items: [
      'Docker',
      'GCP',
      'CircleCI',
      'Instana',
      'Bitbucket',
      'JIRA',
      'Postman',
      'PNPM',
      'Cursor',
      'JetBrains',
      'LLM Integration',
      'AI-Assisted Development',
    ],
  },
]
