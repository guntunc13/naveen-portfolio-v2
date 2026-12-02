import { AnimatePresence, motion } from 'framer-motion'
import { Download, Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { portfolio } from '../data/portfolio'
import { useActiveSection } from '../hooks/useActiveSection'
import { asset, cn } from '../lib/utils'

export const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]
const IDS = NAV.map((n) => n.id)

export function Navbar({ theme, onToggleTheme }: { theme: 'dark' | 'light'; onToggleTheme: () => void }) {
  const active = useActiveSection(IDS)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const { person, contact } = portfolio

  return (
    <header className={cn('fixed inset-x-0 top-0 z-50 transition-all duration-300', scrolled ? 'py-2' : 'py-4')}>
      <nav
        aria-label="Primary"
        className={cn(
          'container-x flex items-center justify-between gap-4 rounded-2xl transition-all duration-300',
          scrolled ? 'glass !max-w-6xl py-2.5' : 'py-2',
        )}
      >
        <a href="#home" className="group flex items-center gap-2.5" aria-label={`${person.firstName} ${person.lastName} — home`}>
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-line-strong bg-surface font-display text-sm font-bold text-fg">
            NC
            <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-accent-3 shadow-[0_0_10px_var(--accent-3)]" />
          </span>
          <span className="hidden font-display text-[15px] font-semibold tracking-tight text-fg sm:block">
            {person.shortName}<span className="text-accent">.ai</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                aria-current={active === n.id ? 'true' : undefined}
                className={cn(
                  'relative rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  active === n.id ? 'text-fg' : 'text-muted hover:text-fg',
                )}
              >
                {active === n.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-lg border border-line bg-surface"
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                  />
                )}
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button onClick={onToggleTheme} className="icon-btn" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <a href={asset(contact.resumeUrl)} download className="btn-primary hidden !py-2.5 sm:inline-flex">
            <Download size={16} /> Resume
          </a>
          <button className="icon-btn lg:hidden" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
            <Menu size={18} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <div className="absolute inset-0 bg-bg/80 backdrop-blur-xl" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 40, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="glass absolute right-3 top-3 bottom-3 flex w-[min(20rem,calc(100%-1.5rem))] flex-col rounded-2xl p-5"
            >
              <div className="flex items-center justify-between">
                <span className="font-display font-semibold">Menu</span>
                <button className="icon-btn" aria-label="Close menu" onClick={() => setOpen(false)}>
                  <X size={18} />
                </button>
              </div>
              <ul className="mt-6 flex flex-col gap-1">
                {NAV.map((n) => (
                  <li key={n.id}>
                    <a
                      href={`#${n.id}`}
                      onClick={() => setOpen(false)}
                      className={cn(
                        'block rounded-xl px-4 py-3 text-base font-medium',
                        active === n.id ? 'bg-surface text-accent' : 'text-muted hover:text-fg',
                      )}
                    >
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
              <a href={asset(contact.resumeUrl)} download className="btn-primary mt-auto">
                <Download size={16} /> Download Resume
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
