import { motion, useReducedMotion } from 'framer-motion'
import { Bot, Boxes, Cpu, Database, MessageSquareText, Search, ShieldCheck, type LucideIcon } from 'lucide-react'
import { useEffect, useState } from 'react'
import { cn } from '../../lib/utils'
import { SectionHeading } from '../ui/SectionHeading'

interface Stage { id: string; label: string; icon: LucideIcon; what: string; tech: string[] }

// Technologies listed are ones from the resume that fit each stage.
const STAGES: Stage[] = [
  { id: 'query', label: 'User Query', icon: MessageSquareText, what: 'A natural-language question arrives from an app, chat UI or API client.', tech: ['Web / chat client', 'REST'] },
  { id: 'gateway', label: 'API Gateway', icon: ShieldCheck, what: 'Authenticates the caller, applies rate limits and routes the request to the orchestration service.', tech: ['FastAPI', 'OAuth2', 'Cloud Run', 'Cloud IAM'] },
  { id: 'agent', label: 'Agent Orchestration', icon: Bot, what: 'An agent plans the steps: rewrites the query, decides which tools or indexes to call, and manages prompts and memory.', tech: ['LangChain', 'PromptLayer', 'Ray'] },
  { id: 'vector', label: 'Vector Database', icon: Database, what: 'Documents are chunked and embedded ahead of time; the query embedding is matched against this index (often combined with keyword search for hybrid retrieval).', tech: ['FAISS', 'Pinecone', 'Weaviate', 'Google Vector Search'] },
  { id: 'retrieval', label: 'Retrieval', icon: Search, what: 'Top-k passages are re-ranked and filtered, then packed into the context window with their source references.', tech: ['Hybrid search', 'Re-ranking', 'Metadata filters'] },
  { id: 'llm', label: 'LLM', icon: Cpu, what: 'The model generates an answer constrained to the retrieved context. Can be a hosted model or a fine-tuned open model.', tech: ['Gemini', 'LLaMA 2', 'Mistral', 'Vertex AI'] },
  { id: 'response', label: 'Grounded Response', icon: Boxes, what: 'The answer is returned with citations; latency, quality and drift are monitored in production.', tech: ['Citations', 'Prometheus', 'Grafana', 'Evidently AI'] },
]

export function Architecture() {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  // Auto-advance the highlighted stage to show data flowing through the system.
  useEffect(() => {
    if (reduce || paused) return
    const id = setInterval(() => setActive((a) => (a + 1) % STAGES.length), 2200)
    return () => clearInterval(id)
  }, [reduce, paused])

  const stage = STAGES[active]
  const Icon = stage.icon

  return (
    <section id="architecture" className="relative py-24 md:py-32" aria-labelledby="arch-heading">
      <div className="container-x">
        <SectionHeading
          eyebrow="Interactive Architecture"
          title={<span id="arch-heading">How an <span className="text-gradient">enterprise RAG</span> request flows</span>}
        >
          Hover, tap or tab through each component. This is a <strong className="font-semibold text-fg">reference architecture</strong> illustrating the pattern — my implemented RAG work is described in the projects above.
        </SectionHeading>

        <div
          className="glass rounded-3xl p-5 sm:p-8"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="flex items-center justify-between gap-3">
            <span className="chip !text-[11px]">Reference architecture</span>
            <span className="text-xs text-subtle">{paused ? 'Paused — exploring' : reduce ? 'Select a stage' : 'Live data flow'}</span>
          </div>

          <ol className="relative mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-7 lg:gap-0">
            {/* connector track (desktop) */}
            <div aria-hidden className="absolute left-[7%] right-[7%] top-9 hidden h-px bg-line-strong lg:block" />
            {!reduce && (
              <motion.div
                aria-hidden
                className="absolute top-9 hidden h-px bg-gradient-to-r from-accent via-accent-3 to-accent-2 lg:block"
                style={{ left: '7%' }}
                animate={{ width: `${(active / (STAGES.length - 1)) * 86}%` }}
                transition={{ duration: 0.6, ease: 'easeInOut' }}
              />
            )}
            {STAGES.map((s, i) => {
              const SIcon = s.icon
              const on = i === active
              const passed = i < active
              return (
                <li key={s.id} className="relative flex lg:justify-center">
                  <button
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-pressed={on}
                    className={cn(
                      'group flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition-all lg:w-auto lg:flex-col lg:border-0 lg:bg-transparent lg:p-0 lg:text-center',
                      on ? 'border-accent/60 bg-accent/10' : 'border-line bg-surface-strong/40',
                    )}
                  >
                    <span
                      className={cn(
                        'relative z-10 flex h-[4.5rem] w-[4.5rem] shrink-0 items-center justify-center rounded-2xl border transition-all duration-300 max-lg:h-12 max-lg:w-12',
                        on
                          ? 'scale-105 border-accent bg-surface-strong text-accent shadow-[0_0_0_6px_color-mix(in_srgb,var(--accent)_15%,transparent),0_0_40px_-4px_var(--glow)]'
                          : passed
                            ? 'border-accent/40 bg-surface-strong text-accent/80'
                            : 'border-line-strong bg-surface-strong text-muted group-hover:text-fg',
                      )}
                    >
                      <SIcon size={22} />
                      {on && !reduce && <span className="absolute inset-0 animate-ping rounded-2xl border border-accent/40" />}
                    </span>
                    <span className="lg:mt-3 lg:max-w-[7.5rem]">
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-subtle">Step {i + 1}</span>
                      <span className={cn('block text-sm font-semibold leading-tight', on ? 'text-fg' : 'text-muted')}>{s.label}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>

          <motion.div
            key={stage.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-8 grid gap-5 rounded-2xl border border-line bg-bg-2/60 p-5 sm:grid-cols-[auto_1fr] sm:p-6"
            aria-live="polite"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent/25 to-accent-2/25 text-accent">
              <Icon size={22} />
            </span>
            <div>
              <h3 className="font-display text-lg font-semibold text-fg">{stage.label}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{stage.what}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {stage.tech.map((t) => <span key={t} className="chip">{t}</span>)}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
