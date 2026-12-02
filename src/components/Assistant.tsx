import { AnimatePresence, motion } from 'framer-motion'
import { Bot, Send, Sparkles, X } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { answer, SUGGESTIONS, type Reply } from '../lib/assistant'
import { cn } from '../lib/utils'

interface Msg { role: 'user' | 'bot'; reply: Reply }

export function Assistant() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: 'bot', reply: { text: "Hi — I'm a local assistant that answers only from this portfolio's verified content. What would you like to know?" } },
  ])
  const listRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [msgs, typing])

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 150)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const ask = (q: string) => {
    const question = q.trim()
    if (!question || typing) return
    setMsgs((m) => [...m, { role: 'user', reply: { text: question } }])
    setInput('')
    setTyping(true)
    // Small delay so the reply feels conversational; answer is computed locally.
    setTimeout(() => {
      setMsgs((m) => [...m, { role: 'bot', reply: answer(question) }])
      setTyping(false)
    }, 420)
  }

  const onSubmit = (e: FormEvent) => { e.preventDefault(); ask(input) }
  const userCount = msgs.filter((m) => m.role === 'user').length

  return (
    <>
      <motion.button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="assistant-panel"
        title="Ask My Portfolio"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className={cn(
          'fixed bottom-4 right-4 z-40 inline-flex h-12 min-w-12 items-center justify-center gap-2 rounded-full px-3.5 sm:px-4 text-sm font-semibold text-white shadow-2xl transition-transform hover:-translate-y-0.5 sm:bottom-6 sm:right-6',
          'bg-gradient-to-br from-accent to-accent-2 shadow-[0_12px_40px_-8px_var(--glow)]',
        )}
      >
        {open ? <X size={18} /> : <Sparkles size={18} />}
        <span className="sr-only sm:not-sr-only">{open ? 'Close' : 'Ask My Portfolio'}</span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.section
            id="assistant-panel"
            role="dialog"
            aria-label="Ask My Portfolio assistant"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-3 bottom-20 z-40 flex max-h-[min(36rem,calc(100svh-7rem))] flex-col overflow-hidden rounded-3xl border border-line-strong bg-surface-strong shadow-2xl sm:inset-x-auto sm:right-6 sm:bottom-24 sm:w-[24rem]"
          >
            <header className="flex items-center gap-3 border-b border-line px-5 py-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent-2 text-white"><Bot size={18} /></span>
              <div>
                <h2 className="text-sm font-semibold text-fg">Ask My Portfolio</h2>
                <p className="text-[11px] text-subtle">Local knowledge base · no data leaves your browser</p>
              </div>
            </header>

            <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
              {msgs.map((m, i) => (
                <div key={i} className={cn('flex', m.role === 'user' ? 'justify-end' : 'justify-start')}>
                  <div
                    className={cn(
                      'max-w-[88%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed',
                      m.role === 'user' ? 'rounded-br-md bg-accent text-white' : 'rounded-bl-md border border-line bg-bg-2/70 text-fg',
                    )}
                  >
                    {m.reply.text}
                    {m.reply.links && m.reply.links.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {m.reply.links.map((l) => (
                          <a
                            key={l.label}
                            href={l.href}
                            onClick={() => l.href.startsWith('#') && setOpen(false)}
                            {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                            className="rounded-full border border-accent/40 px-2.5 py-1 text-[11px] font-medium text-accent hover:bg-accent/10"
                          >
                            {l.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex gap-1 px-2 py-2" aria-label="Assistant is typing">
                  {[0, 1, 2].map((d) => (
                    <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-accent" style={{ animationDelay: `${d * 0.12}s` }} />
                  ))}
                </div>
              )}
              {userCount === 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {SUGGESTIONS.map((s) => (
                    <button key={s} onClick={() => ask(s)} className="rounded-full border border-line px-3 py-1.5 text-left text-[12px] text-muted transition-colors hover:border-accent hover:text-accent">
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-line p-3">
              <label htmlFor="assistant-input" className="sr-only">Ask a question</label>
              <input
                id="assistant-input"
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="e.g. Does he know Kubernetes?"
                className="input !py-2.5"
                autoComplete="off"
                maxLength={300}
              />
              <button type="submit" className="btn-primary !h-10 !w-10 !p-0" aria-label="Send question" disabled={!input.trim() || typing}>
                <Send size={16} />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  )
}
