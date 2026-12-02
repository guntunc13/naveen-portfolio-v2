import { MotionConfig } from 'framer-motion'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Skills } from './components/Skills'
import { Experience } from './components/Experience'
import { Projects } from './components/Projects'
import { RagDemo } from './components/RagDemo'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="backdrop relative min-h-screen overflow-x-clip">
        <div aria-hidden="true" className="grid-lines pointer-events-none fixed inset-0" />
        <Navbar />
        <main id="main" className="relative">
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <RagDemo />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
