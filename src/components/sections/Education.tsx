import { Award, Building2, ExternalLink, GraduationCap, MapPin } from 'lucide-react'
import { portfolio } from '../../data/portfolio'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Education() {
  const { education, certifications, industries } = portfolio
  return (
    <section id="education" className="relative py-24 md:py-32">
      <div className="container-x">
        <SectionHeading eyebrow="Education & Credentials" title={<>Foundations in <span className="text-gradient">computer science</span></>} />

        <div className="grid gap-5 lg:grid-cols-2">
          {education.map((e) => (
            <Reveal key={e.degree}>
              <article className="glass glow-border flex h-full gap-5 rounded-2xl p-6 sm:p-8">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent/25 to-accent-2/25 text-accent">
                  <GraduationCap size={22} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent">Degree</p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-fg">{e.degree}</h3>
                  {e.school && <p className="mt-1 font-medium text-muted">{e.school}</p>}
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-subtle">
                    {e.location && <span className="inline-flex items-center gap-1.5"><MapPin size={14} /> {e.location}</span>}
                    {e.period && <span>{e.period}</span>}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}

          <Reveal delay={0.08}>
            <article className="glass glow-border h-full rounded-2xl p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent-3/25 to-accent/25 text-accent-3">
                  <Building2 size={22} />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent">Domain experience</p>
                  <h3 className="font-display text-xl font-semibold text-fg">Industries served</h3>
                </div>
              </div>
              <ul className="mt-5 space-y-3">
                {industries.map((ind) => (
                  <li key={ind.name} className="flex flex-col rounded-xl border border-line bg-bg-2/50 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-sm font-medium text-fg">{ind.name}</span>
                    <span className="text-xs text-subtle">{ind.where}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>

        {certifications.length > 0 && (
          <div className="mt-10">
            <h3 className="mb-5 flex items-center gap-2 font-display text-xl font-semibold text-fg"><Award size={20} className="text-accent" /> Certifications</h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {certifications.map((c) => (
                <Reveal key={c.name}>
                  <article className="glass glow-border h-full rounded-2xl p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-accent">{c.issuer}</p>
                    <h4 className="mt-1 font-semibold text-fg">{c.name}</h4>
                    <div className="mt-3 flex items-center justify-between text-sm text-subtle">
                      <span>{c.year}</span>
                      {c.url && (
                        <a href={c.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-accent">
                          Verify <ExternalLink size={13} />
                        </a>
                      )}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
