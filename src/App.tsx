import { Nav } from '@/components/layout/Nav'
import { Footer } from '@/components/layout/Footer'
import { Scanlines, VignetteGrid } from '@/components/effects/Scanlines'
import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { Experience } from '@/components/sections/Experience'
import { Skills } from '@/components/sections/Skills'
import { Projects } from '@/components/sections/Projects'
import { Contact } from '@/components/sections/Contact'

function App() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <VignetteGrid />
      <Nav />
      <main className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <Scanlines />
    </div>
  )
}

export default App
