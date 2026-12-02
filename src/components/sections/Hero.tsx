import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, Download, Mail, MapPin } from 'lucide-react'
import { lazy, Suspense, useEffect, useState, type PointerEvent } from 'react'
import portrait from '../../assets/naveen-portrait.webp'
import portraitSmall from '../../assets/naveen-portrait-480.webp'
import { portfolio } from '../../data/portfolio'
import { useCan3D } from '../../hooks/useCan3D'
import { asset } from '../../lib/utils'
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons'

const NeuralBackground = lazy(() => import('../three/NeuralBackground'))

function RotatingTitle({ titles }: { titles: string[] }) {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  const [text, setText] = useState(reduce ? titles[0] : '')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduce) {
      const id = setInterval(() => setI((v) => (v + 1) % titles.length), 2800)
      return () => clearInterval(id)
    }
    const full = titles[i]
    let delay = deleting ? 35 : 70
    if (!deleting && text === full) delay = 1800
    const id = setTimeout(() => {
      if (!deleting && text === full) return setDeleting(true)
      if (deleting && text === '') {
        setDeleting(false)
        setI((v) => (v + 1) % titles.length)
        return
      }
      setText(deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1))
    }, delay)
    return () => clearTimeout(id)
  }, [text, deleting, i, titles, reduce])

  return (
    <span className="inline-flex min-h-[1.3em] items-center">
      <span className="sr-only">{titles.join(', ')}</span>
      <span aria-hidden className="bg-gradient-to-r from-accent via-accent-2 to-accent-3 bg-clip-text text-transparent">
        {reduce ? titles[i] : text}
      </span>
      <span aria-hidden className="caret ml-1 inline-block h-[0.95em] w-[3px] rounded-full bg-accent" />
    </span>
  )
}

function Portrait() {
  const reduce = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 120, damping: 18 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 120, damping: 18 })
  const glareX = useTransform(mx, [-0.5, 0.5], ['20%', '80%'])

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => { mx.set(0); my.set(0) }

  const { person } = portfolio

  return (
    <div className="relative mx-auto w-full max-w-[25rem] [perspective:1200px]" onPointerMove={onMove} onPointerLeave={onLeave}>
      {/* soft glow behind */}
      <div aria-hidden className="absolute -inset-10 rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)] blur-2xl" />
      {/* holographic frame: thin rotating gradient ring */}
      <div aria-hidden className="holo-ring absolute -inset-3 rounded-[2.4rem]" />

      <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }} className="animate-float relative">
        <div className="relative overflow-hidden rounded-[2rem] border border-line-strong" style={{ transform: 'translateZ(0)' }}>
          {/* studio backdrop: the photo's background was removed, so the subject sits on the site's own lighting */}
          <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-bg-2 to-bg" />
          <div aria-hidden className="absolute inset-0 [background:radial-gradient(60%_45%_at_50%_38%,color-mix(in_srgb,var(--accent)_34%,transparent),transparent_70%),radial-gradient(50%_40%_at_80%_85%,color-mix(in_srgb,var(--accent-2)_26%,transparent),transparent_70%)]" />
          <div aria-hidden className="grid-lines absolute inset-0 opacity-50" />
          <img
            src={portrait}
            srcSet={`${portraitSmall} 480w, ${portrait} 720w`}
            sizes="(max-width: 640px) 80vw, 400px"
            width={720}
            height={945}
            alt={`Portrait of ${person.firstName} ${person.lastName}`}
            fetchPriority="high"
            decoding="async"
            className="relative block h-auto w-full pt-6 [filter:drop-shadow(0_20px_40px_rgba(0,0,0,0.45))_saturate(0.95)]"
          />
          {/* rim light + fade into the card footer */}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg via-bg/60 to-transparent" />
          {/* moving glare */}
          <motion.div aria-hidden style={{ left: glareX }} className="pointer-events-none absolute -top-1/4 h-[150%] w-1/3 -translate-x-1/2 rotate-12 bg-white/10 blur-2xl" />
          {/* subtle scanline */}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-1/3 overflow-hidden">
            <div className="scanline h-px w-full bg-gradient-to-r from-transparent via-accent-3/60 to-transparent" />
          </div>
          {/* HUD corners */}
          {['left-3 top-3 border-l border-t', 'right-3 top-3 border-r border-t', 'left-3 bottom-3 border-l border-b', 'right-3 bottom-3 border-r border-b'].map((c) => (
            <span key={c} aria-hidden className={`absolute h-5 w-5 border-accent/70 ${c}`} />
          ))}
          <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-xl border border-line bg-bg/60 px-3.5 py-2.5 backdrop-blur-md">
            <div>
              <p className="text-xs font-semibold text-fg">{person.firstName} {person.lastName}</p>
              <p className="text-[11px] text-muted">{person.headline}</p>
            </div>
            <span className="flex items-center gap-1.5 text-[11px] text-muted">
              <MapPin size={12} className="text-accent" /> {person.location}
            </span>
          </div>
        </div>

        {/* floating capability tags (all from resume) */}
        <div aria-hidden style={{ transform: 'translateZ(40px)' }} className="glass absolute -left-6 top-[18%] hidden rounded-xl px-3 py-2 text-[11px] font-medium text-fg sm:block">
          <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-accent-3" />RAG Pipelines
        </div>
        <div aria-hidden style={{ transform: 'translateZ(60px)' }} className="glass absolute -right-5 top-[42%] hidden rounded-xl px-3 py-2 text-[11px] font-medium text-fg sm:block">
          <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-accent" />LLM Fine-tuning
        </div>
        <div aria-hidden style={{ transform: 'translateZ(30px)' }} className="glass absolute -left-4 bottom-[24%] hidden rounded-xl px-3 py-2 text-[11px] font-medium text-fg sm:block">
          <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-accent-2" />Production MLOps
        </div>
      </motion.div>
    </div>
  )
}

export function Hero({ dark }: { dark: boolean }) {
  const can3D = useCan3D()
  const { person, contact } = portfolio

  return (
    <section id="home" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16 md:pt-32">
      {/* Static background (always present; doubles as the low-power fallback) */}
      <div aria-hidden className="ambient absolute inset-0 -z-20" />
      <div aria-hidden className="grid-lines absolute inset-0 -z-20 opacity-60" />
      {can3D && (
        <motion.div className="absolute inset-0 -z-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }}>
          <Suspense fallback={null}>
            <NeuralBackground dark={dark} />
          </Suspense>
        </motion.div>
      )}
      {/* readability scrim behind the text column */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-bg via-bg/70 to-transparent md:via-bg/40" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-bg to-transparent" />

      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-medium text-muted backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {person.availability || 'GenAI/AI Engineer · Synchrony Financial'}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-6 font-display text-[2.6rem] leading-[1.05] font-semibold tracking-tight text-fg sm:text-6xl lg:text-7xl"
          >
            {person.firstName}
            <br />
            <span className="text-gradient">{person.lastName}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-5 font-display text-xl font-medium sm:text-2xl md:text-3xl"
          >
            <RotatingTitle titles={person.rotatingTitles} />
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {person.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a href={asset(contact.resumeUrl)} download className="btn-primary">
              <Download size={17} /> Download Resume
            </a>
            <a href="#projects" className="btn-ghost">
              View Projects <ArrowRight size={16} />
            </a>
            <a href="#contact" className="btn-ghost">
              <Mail size={16} /> Contact Me
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-8 flex items-center gap-3"
          >
            {contact.linkedin && (
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="LinkedIn profile">
                <LinkedInIcon className="h-[18px] w-[18px]" />
              </a>
            )}
            {contact.github && (
              <a href={contact.github} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="GitHub profile">
                <GitHubIcon className="h-[18px] w-[18px]" />
              </a>
            )}
            <a href={`mailto:${contact.email}`} className="icon-btn" aria-label={`Email ${contact.email}`}>
              <Mail size={18} />
            </a>
            <span className="ml-2 h-px w-10 bg-line-strong" aria-hidden />
            <span className="text-xs text-subtle">Python · LangChain · Vertex AI · SageMaker</span>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.1 }}>
          <Portrait />
        </motion.div>
      </div>
    </section>
  )
}
