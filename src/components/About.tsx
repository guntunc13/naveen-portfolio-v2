import { motion, useReducedMotion } from 'framer-motion'
import { about } from '../data/profile'
import { Section } from './ui/Section'

export function About() {
  const reduce = useReducedMotion()
  return (
    <Section id="about" title="About me">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <p className="font-display text-2xl leading-snug text-text sm:text-[1.7rem]">{about.lead}</p>
          <div className="mt-6 space-y-5 text-[17px] leading-relaxed text-muted">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
            {about.facts.map((f) => (
              <div key={f.label} className="bg-navy/90 p-5">
                <dt className="text-sm text-muted">{f.label}</dt>
                <dd className="mt-1 font-display text-lg font-medium text-text">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h3 className="mb-5 text-lg font-medium text-text">Where I focus</h3>
          <ul className="space-y-1">
            {about.focus.map((f, i) => (
              <motion.li
                key={f.title}
                initial={reduce ? false : { opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className="group flex gap-4 rounded-xl px-4 py-3.5 transition-colors hover:bg-deep/60"
              >
                <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan shadow-[0_0_12px_2px_rgba(63,224,240,0.5)]" />
                <div>
                  <p className="font-medium text-text">{f.title}</p>
                  <p className="mt-0.5 text-[15px] text-muted">{f.text}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
