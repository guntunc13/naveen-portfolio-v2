import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { MessageSquareText, Bot, Binary, Database, BrainCircuit, FileCheck2, Play, RotateCcw, Info } from 'lucide-react'
import { Section } from './ui/Section'

const stages = [
  { id: 'query', label: 'User query', icon: MessageSquareText, detail: 'A question arrives, for example: “Summarize the disclosure changes in this quarter’s regulatory filings.”', sample: '“Summarize the disclosure changes in this quarter’s filings.”' },
  { id: 'agent', label: 'AI agent', icon: Bot, detail: 'An orchestrator (e.g. LangChain) plans the steps: rewrite the query, decide which knowledge source to search and which tools to call.', sample: 'plan → retrieve(filings, quarter) → summarize' },
  { id: 'embed', label: 'Embedding model', icon: Binary, detail: 'The query is converted into a dense vector so it can be compared with document chunks by meaning rather than keywords.', sample: '[0.021, −0.334, 0.517, … ] (768 dims)' },
  { id: 'vector', label: 'Vector database', icon: Database, detail: 'A vector store such as FAISS, Pinecone or Weaviate returns the most similar chunks, optionally combined with keyword search.', sample: 'top-k = 5 chunks, similarity-ranked' },
  { id: 'llm', label: 'LLM', icon: BrainCircuit, detail: 'The LLM receives the question plus the retrieved context through a versioned prompt template, grounding its answer in source documents.', sample: 'prompt v12 + 5 context chunks → model' },
  { id: 'response', label: 'Generated response', icon: FileCheck2, detail: 'A grounded answer is returned with references to the source chunks, and the interaction is logged for monitoring and evaluation.', sample: 'Answer + cited sources + trace log' },
]

export function RagDemo() {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)
  const [running, setRunning] = useState(false)
  const timer = useRef<number | null>(null)

  useEffect(() => () => {
    if (timer.current) window.clearInterval(timer.current)
  }, [])

  const run = () => {
    if (timer.current) window.clearInterval(timer.current)
    setActive(0)
    setRunning(true)
    let step = 0
    timer.current = window.setInterval(() => {
      step += 1
      if (step >= stages.length) {
        if (timer.current) window.clearInterval(timer.current)
        setRunning(false)
        return
      }
      setActive(step)
    }, reduce ? 400 : 1100)
  }

  const current = stages[active]

  return (
    <Section
      id="architecture"
      title="How a RAG system answers a question"
      intro="Step through the retrieval-augmented generation flow I build in production. Select any stage, or run the whole query."
    >
      <div className="glass overflow-hidden rounded-3xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line/70 px-5 py-4 sm:px-7">
          <p className="inline-flex items-center gap-2 text-sm text-muted">
            <Info className="h-4 w-4 text-cyan" aria-hidden="true" />
            Illustrative architecture demonstration, not a live system.
          </p>
          <button
            type="button"
            onClick={run}
            disabled={running}
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan to-electric px-4 py-2 text-sm font-medium text-ink transition-opacity disabled:opacity-60"
          >
            {running ? <RotateCcw className="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
            {running ? 'Running query' : 'Run sample query'}
          </button>
        </div>

        <div className="px-5 py-8 sm:px-7 sm:py-10">
          {/* Pipeline: horizontal on large screens, vertical below */}
          <ol className="relative grid gap-3 lg:grid-cols-6 lg:gap-0" aria-label="RAG pipeline stages">
            {stages.map((s, i) => {
              const Icon = s.icon
              const isActive = i === active
              const done = i < active
              return (
                <li key={s.id} className="relative flex items-center lg:flex-col">
                  {/* connector */}
                  {i < stages.length - 1 && (
                    <>
                      <svg aria-hidden="true" className="absolute left-[calc(50%+40px)] top-[38px] hidden h-2 w-[calc(100%-80px)] lg:block" preserveAspectRatio="none" viewBox="0 0 100 2">
                        <line x1="0" y1="1" x2="100" y2="1" stroke={done ? '#3fe0f0' : '#1c2a52'} strokeWidth="2" vectorEffect="non-scaling-stroke" className={done || isActive ? 'flow-path' : ''} />
                      </svg>
                      <svg aria-hidden="true" className="absolute left-[27px] top-[56px] h-[calc(100%-40px)] w-2 lg:hidden" preserveAspectRatio="none" viewBox="0 0 2 100">
                        <line x1="1" y1="0" x2="1" y2="100" stroke={done ? '#3fe0f0' : '#1c2a52'} strokeWidth="2" vectorEffect="non-scaling-stroke" className={done || isActive ? 'flow-path' : ''} />
                      </svg>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-pressed={isActive}
                    className="group relative z-10 flex w-full items-center gap-4 rounded-xl p-1 text-left lg:flex-col lg:gap-3 lg:text-center"
                  >
                    <motion.span
                      animate={isActive && !reduce ? { scale: [1, 1.08, 1] } : { scale: 1 }}
                      transition={{ duration: 1.6, repeat: isActive && !reduce ? Infinity : 0 }}
                      className={`relative grid h-14 w-14 shrink-0 place-items-center rounded-2xl border transition-colors lg:h-[76px] lg:w-[76px] ${
                        isActive
                          ? 'border-cyan bg-cyan/15 text-cyan shadow-[0_0_30px_-4px_rgba(63,224,240,0.6)]'
                          : done
                            ? 'border-cyan/40 bg-deep text-cyan/80'
                            : 'border-line bg-deep text-muted group-hover:border-electric/60 group-hover:text-text'
                      }`}
                    >
                      <Icon className="h-6 w-6 lg:h-7 lg:w-7" aria-hidden="true" />
                    </motion.span>
                    <span className={`text-sm font-medium lg:text-[13px] ${isActive ? 'text-text' : 'text-muted'}`}>{s.label}</span>
                  </button>
                </li>
              )
            })}
          </ol>

          <motion.div
            key={current.id}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-10 grid gap-5 rounded-2xl border border-line bg-ink/50 p-5 sm:p-6 md:grid-cols-[1.4fr_1fr]"
            aria-live="polite"
          >
            <div>
              <p className="text-sm text-cyan">Stage {active + 1} of {stages.length}</p>
              <h3 className="mt-1 text-xl font-semibold text-text">{current.label}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{current.detail}</p>
            </div>
            <div className="rounded-xl border border-line bg-navy/80 p-4">
              <p className="text-xs text-muted">Example data at this stage</p>
              <p className="mt-2 break-words font-display text-[15px] text-[#b9e9ff]">{current.sample}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  )
}
