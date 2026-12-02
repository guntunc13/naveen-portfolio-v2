import { motion, useReducedMotion } from 'framer-motion'
import { Sparkles, Bot, BrainCircuit, Code2, Cloud, Workflow, Database, HardDrive } from 'lucide-react'
import { skillGroups } from '../data/profile'
import { Section } from './ui/Section'
import { BrandIcon } from './ui/BrandIcon'

const groupIcon: Record<string, typeof Sparkles> = {
  genai: Sparkles, agentic: Bot, ml: BrainCircuit, lang: Code2, cloud: Cloud, mlops: Workflow, data: HardDrive, db: Database,
}
const wide = new Set(['genai', 'mlops', 'data', 'db'])

export function Skills() {
  const reduce = useReducedMotion()
  return (
    <Section id="skills" title="Technical skills" intro="The tools I use to build, ship and run AI systems, grouped by where they sit in the stack.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((g, i) => {
          const Icon = groupIcon[g.id] ?? Sparkles
          return (
            <motion.article
              key={g.id}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
              className={`glass gradient-border rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1 ${wide.has(g.id) ? 'lg:col-span-2' : ''}`}
            >
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-cyan/25 bg-cyan/10 text-cyan">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-text">{g.title}</h3>
                  <p className="text-sm text-muted">{g.blurb}</p>
                </div>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${g.title} skills`}>
                {g.skills.map((s) => (
                  <li
                    key={s.name}
                    className="inline-flex items-center gap-2 rounded-lg border border-line bg-ink/50 px-2.5 py-1.5 text-[13px] text-text/90 transition-colors hover:border-cyan/40 hover:text-text"
                  >
                    <BrandIcon name={s.icon} className="h-3.5 w-3.5 shrink-0" />
                    {s.name}
                  </li>
                ))}
              </ul>
            </motion.article>
          )
        })}
      </div>
    </Section>
  )
}
