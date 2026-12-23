import { BentoNav } from './Nav'
import { BentoHero } from './sections/Hero'
import { BentoProjects } from './sections/Projects'
import { BentoSkills } from './sections/Skills'
import { BentoAbout } from './sections/About'
import { BentoExperience } from './sections/Experience'
import { BentoContact } from './sections/Contact'
import { BentoFooter } from './Footer'

export function BentoLayout() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-7xl p-3 md:p-5 flex flex-col gap-3 md:gap-5">
        <BentoNav />
        <BentoHero />
        <BentoProjects />
        <BentoSkills />
        <BentoAbout />
        <BentoExperience />
        <BentoContact />
        <BentoFooter />
      </div>
    </div>
  )
}
