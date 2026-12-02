import { Brain, Cloud, Network, Sparkles, Workflow, Layers } from 'lucide-react'
import { portfolio } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const FOCUS_ICONS = [Brain, Sparkles, Layers, Network, Cloud, Workflow]

export function About() {
  const { about } = portfolio
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="container-x">
        <SectionHeading eyebrow="About" title={<>Turning business problems into <span className="text-gradient">reliable AI systems</span></>} />

        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <Reveal className="space-y-5 text-base leading-relaxed text-muted sm:text-[17px]">
            {about.paragraphs.map((p, i) => (
              <p key={i} className={i === 0 ? 'text-fg' : undefined}>{p}</p>
            ))}
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="grid grid-cols-2 gap-4">
              {about.stats.map((s) => (
                <div key={s.label} className="glass glow-border rounded-2xl p-5 sm:p-6" title={`Source: ${s.source}`}>
                  <dt className="text-sm text-muted">{s.label}</dt>
                  <dd className="mt-2 font-display text-4xl font-semibold tracking-tight text-fg sm:text-5xl">{s.value}</dd>
                  <dd className="mt-2 text-xs leading-snug text-subtle">{s.source}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {about.focusAreas.map((f, i) => {
            const Icon = FOCUS_ICONS[i % FOCUS_ICONS.length]
            return (
              <Reveal key={f.title} delay={i * 0.05}>
                <article className="glass glow-border group h-full rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-bg-2 text-accent transition-colors group-hover:text-accent-3">
                    <Icon size={19} />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-fg">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{f.text}</p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
