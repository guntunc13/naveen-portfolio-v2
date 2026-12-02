import { motion, useReducedMotion } from 'framer-motion'
import { ChevronRight, Building2 } from 'lucide-react'
import { projects } from '../data/profile'
import { Section } from './ui/Section'
import { TiltCard } from './ui/TiltCard'

export function Projects() {
  const reduce = useReducedMotion()
  return (
    <Section
      id="projects"
      title="Featured work"
      intro="Systems I’ve built in production roles. Client work is confidential, so each one is described at the architecture level."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p, i) => (
          <motion.div
            key={p.id}
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, delay: (i % 2) * 0.08 }}
          >
            <TiltCard className="glass gradient-border h-full rounded-2xl">
              <article className="relative flex h-full flex-col p-6 sm:p-7">
                <p className="inline-flex items-center gap-1.5 text-sm text-cyan">
                  <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {p.context}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-text sm:text-[1.4rem]">{p.title}</h3>

                <dl className="mt-5 space-y-4 text-[15px]">
                  <div>
                    <dt className="font-medium text-text/90">Business problem</dt>
                    <dd className="mt-1 text-muted">{p.problem}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-text/90">Solution</dt>
                    <dd className="mt-1 text-muted">{p.solution}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-text/90">Architecture</dt>
                    <dd className="mt-2">
                      <ol className="flex flex-wrap items-center gap-y-2 text-[13px]">
                        {p.architecture.map((step, j) => (
                          <li key={step} className="flex items-center">
                            {j > 0 && <ChevronRight className="mx-1 h-3.5 w-3.5 text-cyan/70" aria-hidden="true" />}
                            <span className="rounded-md border border-line bg-ink/60 px-2 py-1 text-text/85">{step}</span>
                          </li>
                        ))}
                      </ol>
                    </dd>
                  </div>
                </dl>

                <div className="mt-auto pt-6">
                  <div className="rounded-xl border border-cyan/20 bg-cyan/[0.06] p-4">
                    <p className="text-sm font-medium text-cyan">Documented outcome</p>
                    <p className="mt-1 text-[15px] text-text/85">{p.outcome}</p>
                  </div>
                  <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technology stack">
                    {p.stack.map((s) => (
                      <li key={s} className="rounded-md border border-violet/25 bg-violet/10 px-2 py-1 text-xs text-[#d2c3ff]">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
