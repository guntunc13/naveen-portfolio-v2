import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

type Props = {
  id: string
  title: string
  intro?: string
  children: ReactNode
  className?: string
}

export function Section({ id, title, intro, children, className = '' }: Props) {
  const reduce = useReducedMotion()
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative py-24 sm:py-32 ${className}`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.header
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 max-w-2xl sm:mb-16"
        >
          <div className="mb-5 h-px w-16 bg-gradient-to-r from-cyan to-transparent" aria-hidden="true" />
          <h2 id={`${id}-title`} className="text-3xl font-semibold text-text sm:text-4xl">
            {title}
          </h2>
          {intro && <p className="mt-4 text-lg text-muted">{intro}</p>}
        </motion.header>
        {children}
      </div>
    </section>
  )
}
