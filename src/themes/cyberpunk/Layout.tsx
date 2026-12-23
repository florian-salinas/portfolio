import { Nav } from './Nav'
import { Footer } from './Footer'
import { Scanlines, VignetteGrid } from './effects/Scanlines'
import { Hero } from './Hero'
import { Projects } from './Projects'
import { Skills } from './Skills'
import { About } from './About'
import { Experience } from './Experience'
import { Contact } from './Contact'

export function CyberpunkLayout() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <VignetteGrid />
      <Nav />
      <main className="relative z-10">
        <Hero />
        <Projects />
        <Skills />
        <About />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <Scanlines />
    </div>
  )
}
