import { MotionConfig } from 'framer-motion'
import { lazy, Suspense, useEffect } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/sections/Hero'
import { useTheme } from './hooks/useTheme'

const BelowFold = lazy(() => import('./components/BelowFold'))
const Footer = lazy(() => import('./components/Footer').then((m) => ({ default: m.Footer })))
const Assistant = lazy(() => import('./components/Assistant').then((m) => ({ default: m.Assistant })))

export default function App() {
  const { theme, toggle } = useTheme()

  // When the page is opened with a #section link, jump there once content has loaded.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (!id) return
    const t = setInterval(() => {
      const el = document.getElementById(id)
      if (el) { el.scrollIntoView(); clearInterval(t) }
    }, 100)
    const stop = setTimeout(() => clearInterval(t), 4000)
    return () => { clearInterval(t); clearTimeout(stop) }
  }, [])

  return (
    // reducedMotion="user" makes every framer-motion animation honour the OS setting.
    <MotionConfig reducedMotion="user">
      <Navbar theme={theme} onToggleTheme={toggle} />
      <main id="main">
        <Hero dark={theme === 'dark'} />
        {/* min-height placeholder prevents layout shift while the chunk loads */}
        <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>
          <BelowFold />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
        <Assistant />
      </Suspense>
    </MotionConfig>
  )
}
