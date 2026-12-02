import { About } from './sections/About'
import { Architecture } from './sections/Architecture'
import { Contact } from './sections/Contact'
import { Education } from './sections/Education'
import { Experience } from './sections/Experience'
import { Projects } from './sections/Projects'
import { Skills } from './sections/Skills'

/** Everything below the hero, split into its own chunk so first paint stays light. */
export default function BelowFold() {
  return (
    <>
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Architecture />
      <Education />
      <Contact />
    </>
  )
}
