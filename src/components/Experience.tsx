import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronDown, MapPin } from 'lucide-react'
import { experience } from '../data/profile'
import { Section } from './ui/Section'

export function Experience() {
  const reduce = useReducedMotion()
  const [open, setOpen] = useState<number | null>(0)

  return (
    <Section id="experience" title="Professional experience" intro="Ten-plus years moving from data warehousing to production machine learning and Generative AI.">
      <ol className="relative ml-2 border-l border-line sm:ml-4">
        {experience.map((r, i) => {
          const isOpen = open === i
          const panelId = `role-${i}`
          return (
            <motion.li
              key={r.company}
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5 }}
              className="relative pb-8 pl-8 last:pb-0 sm:pl-12"
            >
              <span
                aria-hidden="true"
                className={`absolute -left-[7px] top-7 h-3.5 w-3.5 rounded-full border-2 ${
                  i === 0 ? 'border-cyan bg-cyan shadow-[0_0_16px_3px_rgba(63,224,240,0.55)]' : 'border-electric bg-ink'
                }`}
              />
              <div className={`glass gradient-border rounded-2xl ${isOpen ? 'is-active' : ''}`}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-start justify-between gap-4 rounded-2xl p-6 text-left"
                >
                  <div className="min-w-0">
                    <p className="text-sm text-cyan">{r.period}</p>
                    <h3 className="mt-1 text-xl font-semibold text-text sm:text-2xl">{r.role}</h3>
                    <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-muted">
                      <span className="font-medium text-text/90">{r.company}</span>
                      {r.location && (
                        <span className="inline-flex items-center gap-1 text-sm">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          {r.location}
                        </span>
                      )}
                    </p>
                    <p className="mt-3 max-w-2xl text-[15px] text-muted">{r.summary}</p>
                  </div>
                  <span className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line text-muted">
                    <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${isOpen ? 'rotate-180 text-cyan' : ''}`} aria-hidden="true" />
                    <span className="sr-only">{isOpen ? 'Hide details' : 'Show details'}</span>
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-line/70 px-6 pb-6 pt-5">
                        <ul className="space-y-2.5">
                          {r.highlights.map((h) => (
                            <li key={h.slice(0, 32)} className="flex gap-3 text-[15px] leading-relaxed text-text/85">
                              <span aria-hidden="true" className="mt-[9px] h-1 w-3 shrink-0 rounded-full bg-gradient-to-r from-cyan to-electric" />
                              {h}
                            </li>
                          ))}
                        </ul>
                        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
                          {r.stack.map((s) => (
                            <li key={s} className="rounded-md border border-electric/25 bg-electric/10 px-2 py-1 text-xs text-[#b9caff]">
                              {s}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.li>
          )
        })}
      </ol>
    </Section>
  )
}
