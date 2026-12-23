import { PsychedelicNav } from './Nav'
import { PsychedelicHero } from './sections/Hero'
import { PsychedelicProjects } from './sections/Projects'
import { PsychedelicSkills } from './sections/Skills'
import { PsychedelicAbout } from './sections/About'
import { PsychedelicExperience } from './sections/Experience'
import { PsychedelicContact } from './sections/Contact'
import { PsychedelicFooter } from './Footer'
import { FlyingButterfly } from './effects/SceneDecorations'

export function PsychedelicLayout() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <FlyingButterfly />
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <PsychedelicNav />
        <main>
          <PsychedelicHero />
          <PsychedelicProjects />
          <PsychedelicSkills />
          <PsychedelicAbout />
          <PsychedelicExperience />
          <PsychedelicContact />
        </main>
        <PsychedelicFooter />
      </div>
    </div>
  )
}
