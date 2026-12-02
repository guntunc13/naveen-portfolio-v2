import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { Calendar, ChevronDown, MapPin } from 'lucide-react'
import { useRef, useState } from 'react'
import { portfolio } from '../../data/portfolio'
import type { Experience as Exp } from '../../data/types'
import { asset, cn, initials } from '../../lib/utils'
import { SectionHeading } from '../ui/SectionHeading'

function CompanyMark({ exp }: { exp: Exp }) {
  if (exp.logo) {
    return <img src={asset(exp.logo)} alt={`${exp.company} logo`} className="h-full w-full rounded-xl object-contain p-1.5" loading="lazy" />
  }
  return <span className="font-display text-sm font-bold tracking-tight text-fg">{initials(exp.company)}</span>
}

function ExperienceCard({ exp, index, defaultOpen }: { exp: Exp; index: number; defaultOpen: boolean }) {
  const [open, setOpen] = useState(defaultOpen)
  const current = exp.end.toLowerCase() === 'present'
  const panelId = `exp-panel-${index}`

  return (
    <motion.li
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5 }}
      className="relative pl-14 sm:pl-20"
    >
      {/* timeline node */}
      <div className="absolute left-0 top-1 flex h-11 w-11 items-center justify-center rounded-2xl border border-line-strong bg-surface-strong shadow-[0_0_0_6px_var(--bg)] sm:left-[0.6rem]">
        <CompanyMark exp={exp} />
        {current && <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-bg bg-emerald-400" aria-hidden />}
      </div>

      <article className="glass glow-border rounded-2xl">
        <button
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={panelId}
          className="flex w-full flex-col gap-4 rounded-2xl p-6 text-left sm:flex-row sm:items-start sm:justify-between"
        >
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-lg font-semibold text-fg sm:text-xl">{exp.role}</h3>
              {current && <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-500 dark:text-emerald-300">Current</span>}
            </div>
            <p className="mt-1 font-medium text-accent">{exp.company}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">{exp.summary}</p>
          </div>
          <div className="flex shrink-0 flex-row flex-wrap gap-x-4 gap-y-1 text-xs text-muted sm:flex-col sm:items-end sm:text-right">
            <span className="inline-flex items-center gap-1.5"><Calendar size={13} /> {exp.start} — {exp.end}</span>
            <span className="inline-flex items-center gap-1.5"><MapPin size={13} /> {exp.location}</span>
            <span className="mt-1 hidden items-center gap-1 font-medium text-accent sm:inline-flex">
              {open ? 'Less' : 'Details'}
              <ChevronDown size={14} className={cn('transition-transform', open && 'rotate-180')} />
            </span>
          </div>
        </button>

        <div className="px-6 pb-6">
          <ul className="space-y-2.5">
            {exp.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-sm leading-relaxed text-fg/90">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                {h}
              </li>
            ))}
          </ul>

          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                id={panelId}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <ul className="mt-2.5 space-y-2.5 border-t border-line pt-4">
                  {exp.details.map((d) => (
                    <li key={d} className="flex gap-3 text-sm leading-relaxed text-muted">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-2/70" aria-hidden />
                      {d}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {exp.stack.map((t) => <span key={t} className="chip">{t}</span>)}
          </div>

          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls={panelId}
            className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-accent sm:hidden"
          >
            {open ? 'Show less' : `Show all ${exp.highlights.length + exp.details.length} responsibilities`}
            <ChevronDown size={15} className={cn('transition-transform', open && 'rotate-180')} />
          </button>
        </div>
      </article>
    </motion.li>
  )
}

export function Experience() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <section id="experience" className="relative py-24 md:py-32">
      <div className="container-x">
        <SectionHeading eyebrow="Professional Experience" title={<>10+ years from <span className="text-gradient">SQL to GenAI</span></>}>
          Financial services, healthcare and retail. Select any role to see the full list of responsibilities.
        </SectionHeading>

        <ol ref={ref} className="relative mx-auto max-w-4xl space-y-8">
          <div aria-hidden className="absolute left-[1.35rem] top-2 bottom-2 w-px bg-line sm:left-[1.95rem]" />
          <motion.div
            aria-hidden
            style={{ scaleY }}
            className="absolute left-[1.35rem] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-accent via-accent-2 to-accent-3 sm:left-[1.95rem]"
          />
          {portfolio.experience.map((exp, i) => (
            <ExperienceCard key={exp.company + exp.start} exp={exp} index={i} defaultOpen={false} />
          ))}
        </ol>
      </div>
    </section>
  )
}
