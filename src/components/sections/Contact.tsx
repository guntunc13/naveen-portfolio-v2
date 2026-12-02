import { AlertCircle, CheckCircle2, Copy, Download, Loader2, Mail, Phone, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { portfolio } from '../../data/portfolio'
import { asset } from '../../lib/utils'
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID?.trim()

type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'sent' } | { kind: 'mailto' } | { kind: 'error'; msg: string }

export function Contact() {
  const { contact, person } = portfolio
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch { /* clipboard blocked */ }
  }

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    if (data.get('company_website')) return // honeypot

    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const message = String(data.get('message') || '').trim()

    if (!FORMSPREE_ID) {
      // No backend configured → hand off to the visitor's email client. No fake success message.
      const subject = encodeURIComponent(`Portfolio inquiry from ${name}`)
      const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`)
      window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`
      setStatus({ kind: 'mailto' })
      return
    }

    setStatus({ kind: 'sending' })
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      })
      if (!res.ok) throw new Error(`Request failed (${res.status})`)
      setStatus({ kind: 'sent' })
      form.reset()
    } catch (err) {
      setStatus({ kind: 'error', msg: err instanceof Error ? err.message : 'Something went wrong' })
    }
  }

  const items = [
    { icon: Mail, label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
    contact.phone && { icon: Phone, label: 'Phone', value: contact.phone, href: contact.phoneHref },
    contact.linkedin && { icon: LinkedInIcon, label: 'LinkedIn', value: 'naveenchowdary-guntu', href: contact.linkedin, external: true },
    contact.github && { icon: GitHubIcon, label: 'GitHub', value: contact.github.replace(/^https?:\/\/(www\.)?github\.com\//, '@'), href: contact.github, external: true },
  ].filter(Boolean) as { icon: React.ComponentType<{ size?: number; className?: string }>; label: string; value: string; href: string; external?: boolean }[]

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div aria-hidden className="ambient absolute inset-0 -z-10" />
      <div className="container-x">
        <SectionHeading eyebrow="Contact" title={<>Let’s build something <span className="text-gradient">intelligent</span></>}>
          Open to conversations about GenAI, LLM and MLOps engineering roles. The fastest way to reach {person.shortName} is email.
        </SectionHeading>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="glass glow-border flex h-full flex-col rounded-3xl p-6 sm:p-8">
              <ul className="space-y-3">
                {items.map(({ icon: Icon, label, value, href, external }) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="group flex items-center gap-4 rounded-2xl border border-line bg-bg-2/50 p-4 transition-colors hover:border-accent/50"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                        <Icon size={18} className="h-[18px] w-[18px]" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs text-subtle">{label}</span>
                        <span className="block truncate text-sm font-medium text-fg group-hover:text-accent">{value}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3 pt-2 lg:mt-auto">
                <a href={asset(contact.resumeUrl)} download className="btn-primary">
                  <Download size={16} /> Download Resume
                </a>
                <button onClick={copyEmail} className="btn-ghost" aria-live="polite">
                  {copied ? <CheckCircle2 size={16} /> : <Copy size={16} />} {copied ? 'Copied' : 'Copy email'}
                </button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <form onSubmit={onSubmit} className="glass glow-border rounded-3xl p-6 sm:p-8" noValidate={false}>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium text-fg">Name</span>
                  <input name="name" required autoComplete="name" className="input" placeholder="Jane Smith" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium text-fg">Email</span>
                  <input name="email" type="email" required autoComplete="email" className="input" placeholder="jane@company.com" />
                </label>
              </div>
              <label className="mt-4 block">
                <span className="mb-1.5 block text-sm font-medium text-fg">Company <span className="text-subtle">(optional)</span></span>
                <input name="company" autoComplete="organization" className="input" placeholder="Company name" />
              </label>
              <label className="mt-4 block">
                <span className="mb-1.5 block text-sm font-medium text-fg">Message</span>
                <textarea name="message" required rows={5} className="input resize-y" placeholder="Tell me about the role or project…" />
              </label>
              {/* honeypot */}
              <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <button type="submit" className="btn-primary" disabled={status.kind === 'sending'}>
                  {status.kind === 'sending' ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                  {FORMSPREE_ID ? 'Send message' : 'Send via email app'}
                </button>
                <p className="text-xs text-subtle">
                  {FORMSPREE_ID ? 'Delivered securely via Formspree.' : 'Opens your email app with the message pre-filled.'}
                </p>
              </div>

              <div aria-live="polite" className="mt-4 text-sm">
                {status.kind === 'sent' && (
                  <p className="flex items-center gap-2 text-emerald-600 dark:text-emerald-300"><CheckCircle2 size={16} /> Message delivered. Thank you — I’ll reply soon.</p>
                )}
                {status.kind === 'mailto' && (
                  <p className="flex items-start gap-2 text-muted"><Mail size={16} className="mt-0.5 shrink-0" /> Your email app should open with the message ready to send. If it didn’t, email <a className="text-accent underline" href={`mailto:${contact.email}`}>{contact.email}</a> directly.</p>
                )}
                {status.kind === 'error' && (
                  <p className="flex items-center gap-2 text-red-500"><AlertCircle size={16} /> Couldn’t send ({status.msg}). Please email {contact.email}.</p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
