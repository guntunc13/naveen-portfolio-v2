import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { Brain, Cloud, Code2, Database, Layers, Network, Server, Sparkles, Workflow, type LucideIcon } from 'lucide-react'
import { useState, type PointerEvent } from 'react'
import { portfolio } from '../../data/portfolio'
import type { SkillIcon } from '../../data/types'
import { cn } from '../../lib/utils'
import { SectionHeading } from '../ui/SectionHeading'
import { TechLogo } from '../ui/TechBadge'

const ICONS: Record<SkillIcon, LucideIcon> = {
  code: Code2, brain: Brain, sparkles: Sparkles, network: Network, cloud: Cloud,
  workflow: Workflow, layers: Layers, database: Database, server: Server,
}

function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rx = useSpring(useTransform(y, [-0.5, 0.5], [5, -5]), { stiffness: 200, damping: 20 })
  const ry = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), { stiffness: 200, damping: 20 })
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left) / r.width - 0.5)
    y.set((e.clientY - r.top) / r.height - 0.5)
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return (
    <motion.div
      onPointerMove={onMove}
      onPointerLeave={() => { x.set(0); y.set(0) }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className={cn('glass glow-border group relative overflow-hidden rounded-2xl', className)}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 [background:radial-gradient(260px_circle_at_var(--mx)_var(--my),color-mix(in_srgb,var(--accent)_14%,transparent),transparent_70%)]" />
      {children}
    </motion.div>
  )
}

export function Skills() {
  const { skills } = portfolio
  const [filter, setFilter] = useState<string>('All')
  const shown = filter === 'All' ? skills : skills.filter((s) => s.category === filter)

  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div aria-hidden className="ambient absolute inset-0 -z-10 opacity-60" />
      <div className="container-x">
        <SectionHeading eyebrow="Technical Skills" title={<>A full-stack <span className="text-gradient">AI engineering</span> toolkit</>}>
          Every technology below is taken from my resume — grouped by where it fits in the lifecycle, from data to deployed model.
        </SectionHeading>

        <div className="-mx-5 mb-10 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0" role="tablist" aria-label="Filter skills by category">
          <div className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
            {['All', ...skills.map((s) => s.category)].map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={filter === c}
                onClick={() => setFilter(c)}
                className={cn(
                  'whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors',
                  filter === c ? 'border-accent bg-accent/10 text-accent' : 'border-line text-muted hover:border-line-strong hover:text-fg',
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {shown.map((group, gi) => {
            const Icon = ICONS[group.icon]
            return (
              <motion.div
                key={group.category}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: (gi % 3) * 0.06 }}
              >
                <TiltCard className="h-full p-6">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent-2/20 text-accent">
                      <Icon size={19} />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-semibold text-fg">{group.category}</h3>
                      <p className="text-xs text-subtle">{group.items.length} technologies</p>
                    </div>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface-strong/60 px-2.5 py-1.5 text-[13px] font-medium text-fg transition-colors hover:border-accent/60"
                      >
                        <TechLogo name={item} className="h-4 w-4" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </TiltCard>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
