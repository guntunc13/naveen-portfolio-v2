import { useState, type FormEvent } from 'react'
import { Mail, Phone, Download, FileText, Send, CheckCircle2, AlertCircle } from 'lucide-react'
import { profile } from '../data/profile'
import { Section } from './ui/Section'
import { GitHubIcon, LinkedInIcon } from './ui/SocialIcons'

type Status = 'idle' | 'sending' | 'sent' | 'error'

function ContactForm({ endpoint }: { endpoint: string }) {
  const [status, setStatus] = useState<Status>('idle')
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch(endpoint, { method: 'POST', body: new FormData(e.currentTarget), headers: { Accept: 'application/json' } })
      if (!res.ok) throw new Error()
      setStatus('sent')
      e.currentTarget.reset()
    } catch {
      setStatus('error')
    }
  }
  const field = 'mt-1.5 w-full rounded-lg border border-line bg-ink/60 px-3.5 py-2.5 text-text placeholder:text-muted/60 focus:border-cyan/60 focus:outline-none'
  return (
    <form onSubmit={onSubmit} className="glass rounded-2xl p-6 sm:p-7">
      <h3 className="text-lg font-semibold text-text">Send a message</h3>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="text-sm text-muted">Name<input required name="name" autoComplete="name" className={field} /></label>
        <label className="text-sm text-muted">Email<input required type="email" name="email" autoComplete="email" className={field} /></label>
      </div>
      <label className="mt-4 block text-sm text-muted">Message<textarea required name="message" rows={5} className={field} /></label>
      <div className="mt-5 flex flex-wrap items-center gap-4">
        <button disabled={status === 'sending'} className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan to-electric px-5 py-2.5 font-medium text-ink disabled:opacity-60">
          <Send className="h-4 w-4" aria-hidden="true" /> {status === 'sending' ? 'Sending' : 'Send message'}
        </button>
        <p role="status" className="text-sm">
          {status === 'sent' && <span className="inline-flex items-center gap-1.5 text-cyan"><CheckCircle2 className="h-4 w-4" /> Message sent.</span>}
          {status === 'error' && <span className="inline-flex items-center gap-1.5 text-[#ff9aa2]"><AlertCircle className="h-4 w-4" /> Message not sent. Email {profile.email} instead.</span>}
        </p>
      </div>
    </form>
  )
}

export function Contact() {
  const items = [
    { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: <Mail className="h-5 w-5" /> },
    { label: 'Phone', value: profile.phoneDisplay, href: profile.phoneHref, icon: <Phone className="h-5 w-5" /> },
    { label: 'LinkedIn', value: 'naveenchowdary-guntu', href: profile.linkedin, icon: <LinkedInIcon />, external: true },
    ...(profile.github
      ? [{ label: 'GitHub', value: profile.github.replace(/^https?:\/\/(www\.)?github\.com\//, ''), href: profile.github, icon: <GitHubIcon />, external: true }]
      : []),
  ]
  return (
    <Section id="contact" title="Let’s talk" intro="For roles, collaborations or questions about my work, email is the fastest way to reach me.">
      <div className={`grid gap-6 ${profile.formEndpoint ? 'lg:grid-cols-2' : ''}`}>
        <div className="space-y-4">
          <ul className={`grid gap-3 ${profile.formEndpoint ? '' : items.length === 3 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2'}`}>
            {items.map((it) => (
              <li key={it.label}>
                <a
                  href={it.href}
                  {...(it.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="glass gradient-border flex items-center gap-4 rounded-2xl p-5 transition-transform hover:-translate-y-0.5"
                >
                  <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-cyan/25 bg-cyan/10 text-cyan">
                    {it.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-muted">{it.label}</span>
                    <span className="block truncate font-medium text-text">{it.value}</span>
                  </span>
                  {it.external && <span className="sr-only">(opens in a new tab)</span>}
                </a>
              </li>
            ))}
          </ul>
          <div className="glass flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5">
            <div className="flex items-center gap-4">
              <span aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-xl border border-violet/30 bg-violet/10 text-[#c4b1ff]">
                <FileText className="h-5 w-5" />
              </span>
              <div>
                <p className="font-medium text-text">Resume</p>
                <p className="text-sm text-muted">PDF or Word format</p>
              </div>
            </div>
            <div className="flex gap-2">
              <a href={profile.resumePdf} download className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan to-electric px-4 py-2 text-sm font-medium text-ink">
                <Download className="h-4 w-4" aria-hidden="true" /> PDF
              </a>
              <a href={profile.resumeDocx} download className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2 text-sm text-text hover:border-cyan/50">
                <Download className="h-4 w-4" aria-hidden="true" /> Word
              </a>
            </div>
          </div>
        </div>
        {profile.formEndpoint && <ContactForm endpoint={profile.formEndpoint} />}
      </div>
    </Section>
  )
}
