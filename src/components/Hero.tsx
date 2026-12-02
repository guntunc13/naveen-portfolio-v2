import { Suspense, lazy, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Download, Mail, ArrowDown } from 'lucide-react'
import { profile } from '../data/profile'
import { useCanRender3D } from '../hooks/useMedia'
import { NetworkFallback } from './NetworkFallback'
import { GitHubIcon, LinkedInIcon } from './ui/SocialIcons'

const NeuralNetwork = lazy(() => import('./NeuralNetwork'))

function RotatingTitle() {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  useEffect(() => {
    if (reduce) return
    const id = setInterval(() => setI((v) => (v + 1) % profile.titles.length), 2600)
    return () => clearInterval(id)
  }, [reduce])

  return (
    <p className="font-display text-xl text-muted sm:text-2xl">
      {/* Full title for assistive tech and search engines */}
      <span className="sr-only">{profile.titles.join(' | ')}</span>
      <span aria-hidden="true" className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-3">
        {profile.titles.map((t, idx) => (
          <span key={t} className="flex items-center gap-3">
            {idx > 0 && <span className="hidden h-4 w-px bg-line sm:block" />}
            <span className="relative">
              <span className={idx === i ? 'text-text transition-colors duration-500' : 'transition-colors duration-500'}>{t}</span>
              <AnimatePresence>
                {idx === i && (
                  <motion.span
                    layoutId="title-underline"
                    className="absolute -bottom-1.5 left-0 right-0 h-[2px] rounded-full bg-gradient-to-r from-cyan to-electric"
                    transition={{ type: 'spring', stiffness: 260, damping: 30 }}
                  />
                )}
              </AnimatePresence>
            </span>
          </span>
        ))}
      </span>
    </p>
  )
}

export function Hero() {
  const reduce = useReducedMotion()
  const can3D = useCanRender3D()
  const { scrollY } = useScroll()
  const portraitY = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 70])
  const sceneOpacity = useTransform(scrollY, [0, 600], [1, 0.25])

  const item = (d: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay: d, ease: [0.22, 1, 0.36, 1] as const },
        }

  return (
    <section id="top" aria-label="Introduction" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-20">
      <motion.div className="absolute inset-0 -z-10" style={{ opacity: sceneOpacity }}>
        {can3D ? (
          <Suspense fallback={<NetworkFallback />}>
            <NeuralNetwork />
          </Suspense>
        ) : (
          <NetworkFallback />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/10" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      </motion.div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 pb-12 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-6 lg:pb-0">
        <div className="relative z-10">
          <motion.p {...item(0.05)} className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-deep/60 px-3 py-1 text-sm text-muted backdrop-blur">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan/60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
            </span>
            GenAI/AI Engineer at Synchrony Financial
          </motion.p>

          <motion.h1 {...item(0.15)} className="text-[2.6rem] font-semibold leading-[1.02] text-text sm:text-6xl lg:text-7xl">
            Naveen Chowdary
            <span className="block bg-gradient-to-r from-text via-[#b9d3ff] to-cyan bg-clip-text text-transparent">Guntu</span>
          </motion.h1>

          <motion.div {...item(0.3)} className="mt-6">
            <RotatingTitle />
          </motion.div>

          <motion.p {...item(0.42)} className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            {profile.tagline}
          </motion.p>

          <motion.div {...item(0.55)} className="mt-9 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan to-electric px-5 py-3 font-medium text-ink shadow-[0_8px_30px_-8px_rgba(63,224,240,0.55)] transition-transform hover:-translate-y-0.5"
            >
              View my work
            </a>
            <a
              href={profile.resumePdf}
              download
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-deep/70 px-5 py-3 font-medium text-text backdrop-blur transition-colors hover:border-cyan/60"
            >
              <Download className="h-4 w-4" aria-hidden="true" /> Download resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl px-4 py-3 font-medium text-text transition-colors hover:text-cyan"
            >
              <Mail className="h-4 w-4" aria-hidden="true" /> Contact me
            </a>
          </motion.div>

          <motion.div {...item(0.68)} className="mt-8 flex items-center gap-2">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile (opens in a new tab)"
              className="grid h-11 w-11 place-items-center rounded-xl border border-line text-muted transition-colors hover:border-cyan/50 hover:text-cyan"
            >
              <LinkedInIcon />
            </a>
            {profile.github && (
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
                className="grid h-11 w-11 place-items-center rounded-xl border border-line text-muted transition-colors hover:border-cyan/50 hover:text-cyan"
              >
                <GitHubIcon />
              </a>
            )}
            <span className="ml-3 text-sm text-muted">{profile.location}</span>
          </motion.div>
        </div>

        {/* Portrait */}
        <motion.div
          style={{ y: portraitY }}
          initial={reduce ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[440px]"
        >
          <div aria-hidden="true" className="absolute left-1/2 top-[38%] -z-10 aspect-square w-[95%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(59,108,255,0.45)_0%,rgba(63,224,240,0.16)_40%,transparent_70%)] blur-2xl" />
          <div aria-hidden="true" className="absolute left-1/2 top-[36%] -z-10 aspect-square w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan/20" />
          <div aria-hidden="true" className="absolute left-1/2 top-[36%] -z-10 aspect-square w-[98%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet/10" />
          <picture>
            <source srcSet={profile.portraitWebp} type="image/webp" />
            <img
              src={profile.portraitPng}
              alt="Portrait of Naveen Chowdary Guntu"
              width={820}
              height={1123}
              fetchPriority="high"
              decoding="async"
              className="portrait-mask relative h-auto w-full select-none drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)]"
              draggable={false}
            />
          </picture>
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-muted transition-colors hover:text-cyan sm:block"
      >
        <ArrowDown className="h-5 w-5 motion-safe:animate-bounce" />
      </a>
    </section>
  )
}
