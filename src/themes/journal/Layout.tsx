import { StatusBar } from './StatusBar'
import { JournalNav } from './Nav'
import { JournalHero } from './sections/Hero'
import { JournalProjects } from './sections/Projects'
import { JournalSkills } from './sections/Skills'
import { JournalAbout } from './sections/About'
import { JournalExperience } from './sections/Experience'
import { JournalContact } from './sections/Contact'
import { JournalFooter } from './Footer'

export function JournalLayout() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <StatusBar />
        <JournalNav />
        <main>
          <JournalHero />
          <JournalProjects />
          <JournalSkills />
          <JournalAbout />
          <JournalExperience />
          <JournalContact />
        </main>
        <JournalFooter />
      </div>
    </div>
  )
}
