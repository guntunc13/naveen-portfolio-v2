import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Briefcase, CheckCircle2, FlaskConical, Lightbulb, User, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { portfolio } from '../../data/portfolio'
import type { Project, ProjectKind } from '../../data/types'
import { cn } from '../../lib/utils'
import { GitHubIcon } from '../ui/BrandIcons'
import { FlowDiagram } from '../ui/FlowDiagram'
import { SectionHeading } from '../ui/SectionHeading'

const KIND: Record<ProjectKind, { label: string; icon: typeof Briefcase; cls: string }> = {
  professional: { label: 'Professional work', icon: Briefcase, cls: 'text-accent border-accent/40 bg-accent/10' },
  personal: { label: 'Personal project', icon: User, cls: 'text-emerald-600 dark:text-emerald-300 border-emerald-400/40 bg-emerald-400/10' },
  concept: { label: 'Concept demo', icon: Lightbulb, cls: 'text-accent-2 border-accent-2/40 bg-accent-2/10' },
}

function KindBadge({ kind }: { kind: ProjectKind }) {
  const k = KIND[kind]
  const Icon = k.icon
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold', k.cls)}>
      <Icon size={12} /> {k.label}
    </span>
  )
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      prev?.focus()
    }
  }, [onClose])

  return (
    <motion.div className="fixed inset-0 z-[60] flex items-end justify-center p-0 sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="absolute inset-0 bg-bg/75 backdrop-blur-md" onClick={onClose} aria-hidden />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 28 }}
        className="relative max-h-[92svh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-line-strong bg-surface-strong p-6 shadow-2xl sm:rounded-3xl sm:p-8"
      >
        <button ref={closeRef} onClick={onClose} className="icon-btn absolute right-4 top-4" aria-label="Close project details">
          <X size={18} />
        </button>
        <div className="flex flex-wrap items-center gap-2 pr-12">
          <KindBadge kind={project.kind} />
          <span className="chip">{project.category}</span>
        </div>
        <h3 id="project-title" className="mt-4 font-display text-2xl font-semibold text-fg sm:text-3xl">{project.title}</h3>
        <p className="mt-1 text-sm text-subtle">{project.context}</p>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-accent">Business problem</h4>
            <p className="mt-2 text-sm leading-relaxed text-muted">{project.problem}</p>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-accent">
              {project.kind === 'concept' ? 'Proposed solution' : 'Implemented solution'}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-muted">{project.solution}</p>
          </div>
        </div>

        <h4 className="mt-8 text-xs font-semibold uppercase tracking-wider text-accent">Architecture</h4>
        <div className="mt-3 rounded-2xl border border-line bg-bg-2/60 p-4">
          <FlowDiagram steps={project.flow} />
        </div>

        {project.outcomes.length > 0 && (
          <>
            <h4 className="mt-8 text-xs font-semibold uppercase tracking-wider text-accent">Verified outcomes</h4>
            <ul className="mt-3 space-y-2">
              {project.outcomes.map((o) => (
                <li key={o} className="flex gap-2 text-sm text-fg/90"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-500" /> {o}</li>
              ))}
            </ul>
          </>
        )}

        <h4 className="mt-8 text-xs font-semibold uppercase tracking-wider text-accent">Technology stack</h4>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.stack.map((t) => <span key={t} className="chip">{t}</span>)}
        </div>

        {project.kind === 'professional' && (
          <p className="mt-8 rounded-xl border border-line bg-bg-2/50 p-3 text-xs leading-relaxed text-subtle">
            Summarised from resume responsibilities. Client code, data and internal metrics are confidential and not shown.
          </p>
        )}

        {project.github && (
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-6">
            <GitHubIcon className="h-4 w-4" /> View on GitHub
          </a>
        )}
      </motion.div>
    </motion.div>
  )
}

function ProjectCard({ project, onOpen, index }: { project: Project; onOpen: () => void; index: number }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.06 }}
      whileHover={{ y: -6 }}
      className="glass glow-border group flex h-full flex-col rounded-2xl p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <KindBadge kind={project.kind} />
        <span className="text-right text-[11px] font-medium text-subtle">{project.context}</span>
      </div>
      <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-accent">{project.category}</p>
      <h3 className="mt-1.5 font-display text-xl font-semibold leading-snug text-fg">{project.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">{project.problem}</p>

      <div className="mt-5 rounded-xl border border-line bg-bg-2/50 p-3 transition-colors group-hover:border-accent/40">
        <FlowDiagram steps={project.flow} compact />
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.stack.slice(0, 6).map((t) => <span key={t} className="chip">{t}</span>)}
        {project.stack.length > 6 && <span className="chip">+{project.stack.length - 6}</span>}
      </div>

      <div className="mt-auto flex items-center gap-2 pt-6">
        <button onClick={onOpen} className="btn-ghost !px-4 !py-2.5">
          View Project Details <ArrowUpRight size={15} />
        </button>
        {project.github && (
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label={`${project.title} on GitHub`}>
            <GitHubIcon className="h-4 w-4" />
          </a>
        )}
      </div>
    </motion.article>
  )
}

type Filter = 'all' | ProjectKind
const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'professional', label: 'Professional work' },
  { id: 'personal', label: 'Personal & academic' },
  { id: 'concept', label: 'Concept demos' },
]

export function Projects() {
  const { projects, personalProjects } = portfolio
  const [filter, setFilter] = useState<Filter>('all')
  const [open, setOpen] = useState<Project | null>(null)
  const close = useCallback(() => setOpen(null), [])
  const shown = filter === 'all' ? projects : projects.filter((p) => p.kind === filter)
  const showPersonal = (filter === 'all' || filter === 'personal') && personalProjects.length > 0

  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div aria-hidden className="ambient absolute inset-0 -z-10 opacity-50" />
      <div className="container-x">
        <SectionHeading eyebrow="AI Projects" title={<>Systems I’ve <span className="text-gradient">designed and shipped</span></>}>
          Each card is labelled as professional work, a personal project or a concept demo. Professional work is described at the level of my resume — no confidential client details.
        </SectionHeading>

        <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={cn(
                'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                filter === f.id ? 'border-accent bg-accent/10 text-accent' : 'border-line text-muted hover:text-fg',
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        <motion.div layout className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => <ProjectCard key={p.id} project={p} index={i} onOpen={() => setOpen(p)} />)}
          </AnimatePresence>
        </motion.div>

        {showPersonal && (
          <div className="mt-16">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h3 className="flex items-center gap-2 font-display text-xl font-semibold text-fg">
                  <FlaskConical size={20} className="text-emerald-500" /> Personal & academic deep-learning work
                </h3>
                <p className="mt-1 text-sm text-muted">Listed on my resume. Repositories will be linked here as they are published.</p>
              </div>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {personalProjects.map((p) => (
                <article key={p.title} className="glass glow-border flex flex-col rounded-2xl p-5">
                  <KindBadge kind="personal" />
                  <h4 className="mt-4 font-display font-semibold text-fg">{p.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.text}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">{p.stack.map((t) => <span key={t} className="chip">{t}</span>)}</div>
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                      <GitHubIcon className="h-4 w-4" /> GitHub
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        )}
      </div>

      <AnimatePresence>{open && <ProjectModal project={open} onClose={close} />}</AnimatePresence>
    </section>
  )
}
